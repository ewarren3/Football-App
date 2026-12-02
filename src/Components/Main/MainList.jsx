import { getRivalry, teamLogo } from "../../Data/rivalryData.js";

// This component renders a list of games and allows the user to select a game to view its details.
// It takes in two props: `games`, an array of Parse game objects, and `onSelectGame`, which handles
// the selection of a game.
const GameList = ({ games, onSelectGame }) => {
  return (
    <ul className="game-list">
      {games.map((game) => {
        const opponent = game.get("opponent");
        const siteType = game.get("siteType");
        const teamId = getRivalry(opponent)?.espnTeamId;
        const dateText = game.get("date")?.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        });

        return (
          <li key={game.id} className="game-card">
            {teamId ? (
              <img className="game-logo" src={teamLogo(teamId)} alt="" />
            ) : (
              <div className="game-logo game-logo-fallback">{opponent?.[0]}</div>
            )}

            <div className="game-info">
              <span className="game-opponent">{opponent}</span>
              <span className="game-meta">
                <span className="game-date">{dateText}</span>
                {siteType && (
                  <span className={`site-badge site-${siteType.toLowerCase()}`}>
                    {siteType}
                  </span>
                )}
              </span>
            </div>

            <button className="game-details-btn" onClick={() => onSelectGame(game)}>
              Details
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default GameList;
