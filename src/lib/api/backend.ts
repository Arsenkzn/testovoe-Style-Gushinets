import { CLIENT, CLIENT_VERSION } from '../../shared/constants';
import { ApiClientError } from '../../shared/errors';
import type { ImproveResponse, PromptLibraryItem, RateLimits } from '../../shared/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';
const BACKEND_MODE = import.meta.env.VITE_BACKEND_MODE ?? 'fastapi';

function normalizeLimits(payload: Record<string, unknown>): RateLimits {
  return {
    perMinuteRemaining: Number(payload.per_minute_remaining ?? 0),
    perDayRemaining: Number(payload.per_day_remaining ?? 0),
    perMinuteTotal: Number(payload.per_minute_total ?? 0),
    perDayTotal: Number(payload.per_day_total ?? 0),
  };
}

async function parseResponseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') ?? '';

  if (contentType.includes('application/json')) {
    return response.json();
  }

  return response.text();
}

function extractErrorMessage(payload: unknown, fallback: string): string {
  if (typeof payload === 'string' && payload.trim()) {
    return payload;
  }

  if (payload && typeof payload === 'object') {
    const maybeMessage =
      ('detail' in payload && typeof payload.detail === 'string' && payload.detail) ||
      ('message' in payload && typeof payload.message === 'string' && payload.message);

    if (maybeMessage) {
      return maybeMessage;
    }
  }

  return fallback;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  if (BACKEND_MODE !== 'fastapi') {
    throw new ApiClientError('Unsupported backend mode configuration.', 'generic');
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    });
  } catch {
    throw new ApiClientError('Connection failed. Check your internet and try again.', 'network');
  }

  const payload = await parseResponseBody(response);

  if (!response.ok) {
    const fallback =
      response.status === 403
        ? 'Your login is invalid.'
        : response.status === 422
          ? 'Please review your prompt and try again.'
          : response.status === 429
            ? 'Rate limit exceeded. You have used all available requests.'
            : 'Something went wrong while talking to the backend.';

    const message = extractErrorMessage(payload, fallback);

    if (response.status === 403) {
      throw new ApiClientError(message, 'auth', response.status);
    }

    if (response.status === 422) {
      throw new ApiClientError(message, 'validation', response.status);
    }

    if (response.status === 429) {
      throw new ApiClientError(message, 'rate_limit', response.status);
    }

    throw new ApiClientError(message, 'generic', response.status);
  }

  return payload as T;
}

export async function fetchLimits(installationId: string): Promise<RateLimits> {
  const payload = await requestJson<Record<string, unknown>>(
    `/v1/limits?installation_id=${encodeURIComponent(installationId)}`,
    { method: 'GET' },
  );

  return normalizeLimits(payload);
}

export async function improvePrompt(input: {
  text: string;
  installationId: string;
}): Promise<ImproveResponse> {
  const payload = await requestJson<Record<string, unknown>>('/v1/improve', {
    method: 'POST',
    body: JSON.stringify({
      text: input.text,
      installation_id: input.installationId,
      client: CLIENT,
      client_version: CLIENT_VERSION,
      client_ts: Math.floor(Date.now() / 1000),
    }),
  });

  return {
    requestId: String(payload.request_id ?? ''),
    improvedText: String(payload.improved_text ?? ''),
    rateLimit: normalizeLimits((payload.rate_limit as Record<string, unknown> | undefined) ?? {}),
  };
}

export async function syncPrompt(input: {
  installationId: string;
  item: PromptLibraryItem;
}): Promise<{ promptId?: string }> {
  const payload = await requestJson<Record<string, unknown>>('/v1/prompts', {
    method: 'POST',
    body: JSON.stringify({
      installation_id: input.installationId,
      client: CLIENT,
      client_version: CLIENT_VERSION,
      original_text: input.item.originalText,
      improved_text: input.item.improvedText,
      meta: {
        source: input.item.source,
      },
    }),
  });

  return {
    promptId: typeof payload.prompt_id === 'string' ? payload.prompt_id : undefined,
  };
}
