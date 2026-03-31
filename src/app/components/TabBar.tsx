import type { AppTab } from '../../shared/types';
import { BookIcon, SparklesIcon } from './Icons';

type TabBarProps = {
  activeTab: AppTab;
  libraryCount: number;
  onChange: (tab: AppTab) => void;
};

export function TabBar({ activeTab, libraryCount, onChange }: TabBarProps) {
  return (
    <div className="tab-bar" role="tablist" aria-label="PromptTune sections">
      <button
        type="button"
        className={`tab-bar__tab ${activeTab === 'improve' ? 'is-active' : ''}`}
        onClick={() => onChange('improve')}
        role="tab"
        aria-selected={activeTab === 'improve'}
      >
        <SparklesIcon className="tab-bar__icon" />
        <span>Improve</span>
      </button>

      <button
        type="button"
        className={`tab-bar__tab ${activeTab === 'library' ? 'is-active' : ''}`}
        onClick={() => onChange('library')}
        role="tab"
        aria-selected={activeTab === 'library'}
      >
        <BookIcon className="tab-bar__icon" />
        <span>Library</span>
        <span className="tab-bar__count">{libraryCount}</span>
      </button>
    </div>
  );
}
