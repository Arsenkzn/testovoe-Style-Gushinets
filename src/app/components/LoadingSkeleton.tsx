export function LoadingSkeleton() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-card__line skeleton-card__line--long" />
      <div className="skeleton-card__line skeleton-card__line--medium" />
      <div className="skeleton-card__line skeleton-card__line--short" />
    </div>
  );
}
