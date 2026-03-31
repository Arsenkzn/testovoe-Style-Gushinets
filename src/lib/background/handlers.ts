import type { BackgroundMessage, BackgroundResponse } from '../../shared/contracts';
import { toErrorShape } from '../../shared/errors';
import type { SurfaceMode } from '../../shared/types';
import { fetchLimits, improvePrompt, syncPrompt } from '../api/backend';
import { browser } from '../browser';
import { markPromptSynced } from '../storage/library';
import { getInstallationId } from '../storage/installation';
import { setSurfaceMode } from '../storage/settings';

async function ensureSidePanelBehavior(enabled: boolean): Promise<void> {
  if (!chrome.sidePanel?.setPanelBehavior) {
    return;
  }

  await chrome.sidePanel.setPanelBehavior({
    openPanelOnActionClick: enabled,
  });
}

export async function configureSurfaceMode(mode: SurfaceMode): Promise<void> {
  await browser.action.setPopup({
    popup: mode === 'popup' ? 'popup.html' : '',
  });

  await ensureSidePanelBehavior(mode === 'sidepanel');
}

async function switchSurfaceMode(input: {
  mode: SurfaceMode;
  openSidePanel?: boolean;
  windowId?: number;
}): Promise<{ mode: SurfaceMode }> {
  await setSurfaceMode(input.mode);
  await configureSurfaceMode(input.mode);

  if (input.mode === 'sidepanel' && input.openSidePanel && input.windowId && chrome.sidePanel?.open) {
    await chrome.sidePanel.open({
      windowId: input.windowId,
    });
  }

  return { mode: input.mode };
}

export async function handleBackgroundMessage(message: BackgroundMessage): Promise<BackgroundResponse> {
  try {
    switch (message.type) {
      case 'GET_LIMITS': {
        const installationId = await getInstallationId();
        const limits = await fetchLimits(installationId);
        return { ok: true, data: limits };
      }

      case 'IMPROVE_TEXT': {
        const installationId = await getInstallationId();
        const response = await improvePrompt({
          text: message.payload.text,
          installationId,
        });
        return { ok: true, data: response };
      }

      case 'SET_SURFACE_MODE': {
        const data = await switchSurfaceMode(message.payload);
        return { ok: true, data };
      }

      case 'SYNC_PROMPT': {
        const installationId = await getInstallationId();
        const data = await syncPrompt({
          installationId,
          item: message.payload.item,
        });

        await markPromptSynced(message.payload.item.id);
        return { ok: true, data };
      }

      default:
        return {
          ok: false,
          error: {
            code: 'generic',
            message: 'Unsupported background message.',
          },
        };
    }
  } catch (error) {
    return {
      ok: false,
      error: toErrorShape(error),
    };
  }
}
