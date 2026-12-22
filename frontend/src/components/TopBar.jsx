import { ArrowLeft, ChartNoAxesColumn, History, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import ApiKeySettings from './ApiKeySettings';
import ExamplesMenu from './ExamplesMenu';
import AccountMenu from './AccountMenu';
import './workspace.css';

export default function TopBar({ onVisualise }) {
  const { state, update } = useApp();
  const { user, setHistoryOpen } = useAuth();
  const dark = state.theme === 'dark';
  const editing = state.view === 'editor';

  return (
    <header className="workspace-nav">
      <div className="workspace-brand" aria-label="AlgoLens">
        <ChartNoAxesColumn size={24} strokeWidth={3} />
        <span>AlgoLens</span>
      </div>
      {editing && <ExamplesMenu onVisualise={onVisualise} />}
      {(!editing || state.executionTrace.length > 0) && (
        <button className="workspace-link" onClick={() => update({ view: editing ? 'visualizer' : 'editor' })}
          aria-label={editing ? 'Last trace' : 'Back to editor'} title={editing ? 'View the last execution' : 'Back to editor'}>
          {editing ? <History size={16} /> : <ArrowLeft size={16} />}
          <span>{editing ? 'Last trace' : 'Editor'}</span>
        </button>
      )}
      {user && <button className="workspace-link dashboard-link" onClick={() => setHistoryOpen(true)}>Dashboard</button>}
      <div className="workspace-actions">
        <ApiKeySettings />
        <button id="theme-toggle" className="workspace-link" title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => update({ theme: dark ? 'light' : 'dark' })}>
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <AccountMenu />
      </div>
    </header>
  );
}
