import { CopyIcon, SparklesIcon } from './Icons';
import { LoadingSkeleton } from './LoadingSkeleton';

type PromptComposerProps = {
  originalText: string;
  improvedText: string;
  isImproving: boolean;
  isSaving: boolean;
  onOriginalChange: (value: string) => void;
  onImprove: () => void;
  onCopy: () => void;
  onSave: () => void;
};

export function PromptComposer({
  originalText,
  improvedText,
  isImproving,
  isSaving,
  onOriginalChange,
  onImprove,
  onCopy,
  onSave,
}: PromptComposerProps) {
  const canImprove = originalText.trim().length > 0 && !isImproving;
  const hasImprovedText = improvedText.trim().length > 0;

  return (
    <section className="panel-grid">
      <div className="glass-card bento-card">
        <label className="field-label" htmlFor="original-prompt">
          Original Prompt
        </label>
        <textarea
          id="original-prompt"
          className="prompt-textarea"
          placeholder="Type or paste your prompt here..."
          value={originalText}
          onChange={(event) => onOriginalChange(event.target.value)}
          rows={5}
        />
      </div>

      <div className="glass-card bento-card bento-card--compact">
        <button type="button" className="primary-button" onClick={onImprove} disabled={!canImprove}>
          <SparklesIcon className={`button-icon ${isImproving ? 'is-spinning' : ''}`} />
          <span>{isImproving ? 'Improving...' : 'Improve'}</span>
        </button>
      </div>

      <div className="glass-card bento-card">
        <div className="panel-heading">
          <label className="field-label" htmlFor="improved-prompt">
            Improved Prompt
          </label>
          {hasImprovedText && !isImproving ? <span className="field-hint">Ready to copy or save</span> : null}
        </div>

        {isImproving ? (
          <LoadingSkeleton />
        ) : (
          <textarea
            id="improved-prompt"
            className="prompt-textarea prompt-textarea--readonly"
            placeholder="Improved prompt will appear here..."
            value={improvedText}
            rows={5}
            readOnly
          />
        )}
      </div>

      <div className="action-row">
        <button type="button" className="secondary-button" onClick={onCopy} disabled={!hasImprovedText || isImproving}>
          <CopyIcon className="button-icon" />
          <span>Copy</span>
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={onSave}
          disabled={!hasImprovedText || isImproving || isSaving}
        >
          <span>{isSaving ? 'Saving...' : 'Save to Library'}</span>
        </button>
      </div>
    </section>
  );
}
