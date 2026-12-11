import './Header.css';

export default function Header({ currentLevel, onNextLevel }) {
    return (
        <header className="app-header">
            <div className="app-brand">
                <div className="brand-copy">
                    <span className="brand-name">Co_de_Block</span>
                    <span className="brand-tagline">Besser als Scratch</span>
                </div>
            </div>
            <div className="level-controls">
                <span>Level {currentLevel}</span>
                <button className="next-level-button" type="button" onClick={onNextLevel}>
                    Next Level
                </button>
            </div>
            <div className="transport-controls" role="group" aria-label="Steuerung">
                <button className="transport-button" type="button" aria-label="Stop" title="Stop" disabled>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="6" y="6" width="12" height="12" rx="1" />
                    </svg>
                </button>
                <button className="transport-button transport-button-start" type="button" aria-label="Start" title="Start" disabled>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5.8a1 1 0 0 1 1.5-.86l9.1 5.2a1 1 0 0 1 0 1.72l-9.1 5.2A1 1 0 0 1 8 16.2z" />
                    </svg>
                </button>
                <button className="transport-button" type="button" aria-label="Pause" title="Pause" disabled>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="7" y="6" width="3.5" height="12" rx="1" />
                        <rect x="13.5" y="6" width="3.5" height="12" rx="1" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
