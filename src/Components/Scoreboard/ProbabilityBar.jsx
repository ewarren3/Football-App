import "./Scoreboard.css";

function ProbabilityBar({ title, ndPct, oppLabel, footnote }) {
    const oppPct = 100 - ndPct;

    return (
        <div className="pb">
            <div className="pb-title">{title}</div>
            <div className="pb-labels">
                <span>Notre Dame {ndPct}%</span>
                <span>{oppPct}% {oppLabel}</span>
            </div>
            <div
                className="pb-track"
                role="img"
                aria-label={`Notre Dame ${ndPct} percent, ${oppLabel} ${oppPct} percent`}
            >
                <div className="pb-fill-nd" style={{ width: `${ndPct}%` }} />
                <div className="pb-fill-opp" style={{ width: `${oppPct}%` }} />
            </div>
            {footnote && <div className="pb-foot">{footnote}</div>}
        </div>
    );
}

export default ProbabilityBar;