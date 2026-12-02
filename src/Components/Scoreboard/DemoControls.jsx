import { demoActions } from "../../Services/ScoreService.js";
import "./Scoreboard.css";

const PLAY_BUTTONS = [
  { action: "ndTouchdown", label: "ND touchdown (+7)" },
  { action: "ndFieldGoal", label: "ND field goal (+3)" },
  { action: "oppTouchdown", label: "Opp touchdown (+7)" },
  { action: "oppFieldGoal", label: "Opp field goal (+3)" },
  { action: "nextPlay", label: "Next play" },
  { action: "tickClock", label: "Run clock (-1:00)" },
  { action: "switchPossession", label: "Switch possession" },
  { action: "ndTimeout", label: "ND timeout" },
  { action: "oppTimeout", label: "Opp timeout" },
  { action: "nextQuarter", label: "Next quarter" },
];

function DemoControls({ score, setScore }) {
  const run = (action) => setScore((current) => demoActions[action](current));

  return (
    <div className="demo-controls">
      <h3>Demo controls</h3>
      <div className="demo-buttons">
        <button onClick={() => run("kickoff")} disabled={score.state !== "pre"}>
          Kickoff
        </button>

        {PLAY_BUTTONS.map(({ action, label }) => (
          <button
            key={action}
            onClick={() => run(action)}
            disabled={score.state !== "in"}
          >
            {label}
          </button>
        ))}

        <button onClick={() => run("finalScore")} disabled={score.state !== "in"}>
          Final
        </button>
        <button onClick={() => run("reset")}>Reset</button>
      </div>
    </div>
  );
}

export default DemoControls;