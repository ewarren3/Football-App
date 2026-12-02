import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getAllGames } from "../../Services/GameModel.js";
import { getRivalry, teamLogo, NOTRE_DAME_ESPN_ID } from "../../Data/rivalryData.js";
import "./RivalryPage.css";

export default function RivalryPage() {
  const { gameId } = useParams();
  const [searchParams] = useSearchParams();
  const demoSuffix = searchParams.get("demo") === "true" ? "?demo=true" : "";

  const [opponent, setOpponent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const games = await getAllGames();
        const game = games.find((g) => String(g.id) === gameId);
        const name = game?.get ? game.get("opponent") : game?.opponent;
        if (!cancelled) setOpponent(name || null);
      } catch (err) {
        console.error("Could not load game", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [gameId]);

  const backLink = (
    <Link className="rivalry-back" to={`/games/${gameId}${demoSuffix}`}>
      ← Back to game
    </Link>
  );

  if (loading) return <div className="rivalry-page"><p>Loading…</p></div>;

  const data = opponent ? getRivalry(opponent) : null;

  if (!data) {
    return (
      <div className="rivalry-page">
        {backLink}
        <h1>History coming soon</h1>
        <p>We don't have rivalry information for {opponent || "this opponent"} yet.</p>
      </div>
    );
  }

  return (
    <div className="rivalry-page">
      {backLink}

      <header className="rivalry-hero">
        <div className="rivalry-logos">
          <img src={teamLogo(NOTRE_DAME_ESPN_ID)} alt="Notre Dame" />
          <span className="rivalry-vs">vs</span>
          <img src={teamLogo(data.espnTeamId)} alt={opponent} />
        </div>
        <h1>Notre Dame vs. {opponent}</h1>
        <p className="rivalry-nickname">{data.nickname}</p>
        <p className="rivalry-hook">{data.hook}</p>
      </header>

      <section className="rivalry-card">
        <h2>The story</h2>
        {data.overview.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="rivalry-stats">
        {data.stats.map((s) => (
          <div className="rivalry-stat" key={s.label}>
            <span className="rivalry-stat-label">{s.label}</span>
            <span className="rivalry-stat-value">{s.value}</span>
          </div>
        ))}
      </section>

      {data.trophy && (
        <section className="rivalry-card rivalry-trophy">
          <h2>🏆 {data.trophy.name}</h2>
          <p>{data.trophy.blurb}</p>
        </section>
      )}

      <section className="rivalry-card">
        <h2>Defining moments</h2>
        <ol className="rivalry-timeline">
          {data.moments.map((m) => (
            <li key={m.year + m.title}>
              <span className="rivalry-year">{m.year}</span>
              <div>
                <h3>{m.title}</h3>
                <p>{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rivalry-card">
        <h2>Did you know?</h2>
        <ul className="rivalry-facts">
          {data.facts.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </section>

      <p className="rivalry-note">
        Series records are entering the 2026 season. Wins vacated by the NCAA can make totals
        differ slightly between sources.
      </p>
    </div>
  );
}
