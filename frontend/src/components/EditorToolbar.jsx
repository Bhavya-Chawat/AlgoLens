import { Eye, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_LABELS, LEETCODE_LANG } from '../constants/placeholders';

export default function EditorToolbar({ onExecute }) {
  const { state, update } = useApp();

  function switchLanguage(language) {
    const drafts = { ...state.codeByLanguage, [state.language]: state.code };
    const starter = state.editorMode === 'leetcode'
      ? state.leetcodeProblem?.snippets?.find(s => s.langSlug === LEETCODE_LANG[language])
      : null;
    update({ language, code: starter?.code ?? drafts[language] ?? '', codeByLanguage: drafts, entryChoice: 'auto' });
  }

  return (
    <div className="editor-tools">
      <select id="language-selector" aria-label="Language" value={state.language}
        disabled={state.isRunning} onChange={e => switchLanguage(e.target.value)}>
        {Object.entries(LANGUAGE_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
      {state.editorMode === 'custom' && (
        <button disabled={state.isRunning} onClick={() => onExecute(false)} title="Run and show console output">
          <Play size={14} />Run
        </button>
      )}
      <button id="debug-visually-btn" disabled={state.isRunning} onClick={() => onExecute(true)}>
        <Eye size={16} />{state.isRunning ? 'Running...' : 'Visualise'}
      </button>
    </div>
  );
}
