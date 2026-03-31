import { DEFAULT_REVIEW_URL } from '../../shared/constants';
import type { SurfaceMode } from '../../shared/types';
import { PanelIcon, StarIcon } from './Icons';

type RateCardProps = {
  surface: SurfaceMode;
  onSwitchSurface: () => void;
};

export function RateCard({ surface, onSwitchSurface }: RateCardProps) {
  const switchLabel = surface === 'popup' ? 'Open in sidebar' : 'Make popup default';

  return (
    <div className="glass-card rate-card">
      <div>
        <div className="rate-card__title">Rate us</div>
        <p className="rate-card__text">
          Review-ready polish matters here too: quick feedback, smooth surfaces, and a shareable extension feel.
        </p>
      </div>

      <div className="rate-card__stars" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <StarIcon key={index} className="rate-card__star" />
        ))}
      </div>

      <div className="rate-card__actions">
        <a className="secondary-button secondary-button--link" href={DEFAULT_REVIEW_URL} target="_blank" rel="noreferrer">
          Leave a rating
        </a>
        <button type="button" className="secondary-button" onClick={onSwitchSurface}>
          <PanelIcon className="button-icon" />
          <span>{switchLabel}</span>
        </button>
      </div>
    </div>
  );
}
