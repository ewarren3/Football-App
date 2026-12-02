import "./Scoreboard.css";
import ProbabilityBar from "./ProbabilityBar.jsx";

function TimeoutDots({ remaining }) {
  return (
    <div className="sb-dots" aria-label={`${remaining} timeouts remaining`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={`sb-dot ${i < remaining ? "" : "used"}`} />
      ))}
    </div>
  );
}

function Team({ team, side, hasBall, isLive, showScore, isWinner }) {
  return (
    <div className={`sb-team sb-team-${side}`}>
      <div className="sb-team-top">
        {team.logo && (
          <img
            className="sb-logo"
            src={team.logo}
            alt={`${team.name} logo`}
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        )}
        <span className={`sb-score ${isWinner ? "winner" : ""}`}>
          {showScore ? team.score : "–"}
        </span>
      </div>

      <div className="sb-name">
        {team.rank && <span className="sb-rank">{team.rank}</span>}
        {team.name}
      </div>

      {team.record && <div className="sb-record">({team.record})</div>}

      {isLive && (
        <div className="sb-extras">
          <TimeoutDots remaining={team.timeouts} />
          {hasBall && <span title="Has the ball">🏈</span>}
        </div>
      )}
    </div>
  );
}

function getResultText(score) {
  if (score.state !== "post") return null;
  const { nd, opp } = score;
  if (nd.score > opp.score) return `Notre Dame wins ${nd.score}–${opp.score}`;
  if (nd.score < opp.score) return `Notre Dame loses ${nd.score}–${opp.score}`;
  return `Tie ${nd.score}–${opp.score}`;
}

function Scoreboard({ score }) {
  const isLive = score.state === "in";
  const showScore = score.state !== "pre";
  const ndWon = score.state === "post" && score.nd.score > score.opp.score;
  const oppWon = score.state === "post" && score.opp.score > score.nd.score;
  const resultText = getResultText(score);

  return (
    <div className="scoreboard">
      <Team
        team={score.nd}
        side="left"
        hasBall={score.possession === "nd"}
        isLive={isLive}
        showScore={showScore}
        isWinner={ndWon}
      />

      <div className="sb-center">
        <div className={`sb-status ${isLive ? "live" : ""}`}>
          {score.statusText}
        </div>
        {isLive && score.downDistance && (
          <div className="sb-down">{score.downDistance}</div>
        )}
        {resultText && <div className="sb-result">{resultText}</div>}
      </div>

      <Team
        team={score.opp}
        side="right"
        hasBall={score.possession === "opp"}
        isLive={isLive}
        showScore={showScore}
        isWinner={oppWon}
      />

      {score.state !== "post" && score.winProbability != null && (
    <div className="sb-bar-row">
        <ProbabilityBar
            title="Win probability"
            ndPct={score.winProbability}
            oppLabel={score.opp.name}
        />
    </div>
)}
    </div>
  );
}

export default Scoreboard;