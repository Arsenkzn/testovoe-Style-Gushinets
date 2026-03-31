import { APP_NAME } from '../../shared/constants';
import { formatUsageBadge, getRateLimitTone } from '../../shared/limits';
import type { RateLimits, SurfaceMode } from '../../shared/types';
import { BookIcon, PanelIcon, SparklesIcon } from './Icons';

type HeaderProps = {
  limits: RateLimits | null;
  surface: SurfaceMode;
};

export function Header({ limits, surface }: HeaderProps) {
  const tone = getRateLimitTone(limits);

  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand__icon">
          <SparklesIcon />
        </div>
        <div>
          <div className="brand__title">{APP_NAME}</div>
          <div className="brand__subtitle">
            {surface === 'popup' ? 'Prompt companion popup' : 'Pinned workspace side panel'}
          </div>
        </div>
      </div>

      <div className="header-meta">
        <div className={`usage-badge usage-badge--${tone}`}>
          <BookIcon className="usage-badge__icon" />
          <span>{formatUsageBadge(limits)}</span>
        </div>
        <div className="surface-pill">
          <PanelIcon className="surface-pill__icon" />
          <span>{surface === 'popup' ? 'Popup' : 'Sidebar'}</span>
        </div>
      </div>
    </header>
  );
}
