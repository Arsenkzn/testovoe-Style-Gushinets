import type { ChangeEvent } from 'react';

import { formatRelativeTime } from '../../lib/utils/date';
import { formatBytes, truncateText } from '../../lib/utils/format';
import type { LibraryPayload, PromptLibraryItem } from '../../shared/types';
import { CopyIcon, SearchIcon, TrashIcon } from './Icons';

type LibraryPanelProps = {
  library: LibraryPayload;
  searchValue: string;
  items: PromptLibraryItem[];
  onSearchChange: (value: string) => void;
  onCopy: (item: PromptLibraryItem) => void;
  onDelete: (item: PromptLibraryItem) => void;
};

export function LibraryPanel({
  library,
  searchValue,
  items,
  onSearchChange,
  onCopy,
  onDelete,
}: LibraryPanelProps) {
  const hasItems = items.length > 0;

  return (
    <section className="panel-grid">
      <div className="glass-card bento-card bento-card--compact">
        <label className="search-field">
          <SearchIcon className="search-field__icon" />
          <input
            type="search"
            placeholder="Search prompts..."
            value={searchValue}
            onChange={(event: ChangeEvent<HTMLInputElement>) => onSearchChange(event.target.value)}
          />
        </label>
      </div>

      <div className="glass-card bento-card library-card">
        {hasItems ? (
          <div className="library-list">
            {items.map((item) => (
              <article key={item.id} className="library-item">
                <div className="library-item__meta">
                  <span className={`library-item__source library-item__source--${item.source}`}>{item.source}</span>
                  <span>{formatRelativeTime(item.updatedAt)}</span>
                </div>

                <div className="library-item__block">
                  <span className="library-item__label">Original</span>
                  <p>{truncateText(item.originalText, 112)}</p>
                </div>

                <div className="library-item__block">
                  <span className="library-item__label">Improved</span>
                  <p>{truncateText(item.improvedText, 132)}</p>
                </div>

                <div className="library-item__actions">
                  <button type="button" className="ghost-icon-button" onClick={() => onCopy(item)} aria-label="Copy improved prompt">
                    <CopyIcon />
                  </button>
                  <button type="button" className="ghost-icon-button" onClick={() => onDelete(item)} aria-label="Delete prompt">
                    <TrashIcon />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>{searchValue ? 'No prompts match this search' : 'Your library is still empty'}</h3>
            <p>
              {searchValue
                ? 'Try a different keyword or clear the search field.'
                : 'Saved prompt pairs will appear here so you can reuse them quickly.'}
            </p>
          </div>
        )}
      </div>

      <div className="library-footer">
        <span>{library.stats.count} prompts</span>
        <span>{formatBytes(library.stats.sizeBytes)} used</span>
      </div>
    </section>
  );
}
