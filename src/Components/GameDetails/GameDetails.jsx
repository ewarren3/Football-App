import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { getAllGames } from "../../Services/GameModel.js";
import { fetchLiveScore, createDemoScore } from "../../Services/ScoreService.js";
import { getCurrentUser } from "../../Services/AuthService.js";
import GameChat from "../GameChat/GameChat.jsx";
import Scoreboard from "../Scoreboard/Scoreboard.jsx";
import DemoControls from "../Scoreboard/DemoControls.jsx";
import PredictionPanel from "../Scoreboard/PredictionPanel.jsx";
import { Link } from "react-router-dom";
import { getRivalry, teamLogo, NOTRE_DAME_ESPN_ID } from "../../Data/rivalryData.js";
import "../Rivalry/RivalryPage.css";
import "./GameDetails.css";

function GameDetails() {
    const navigate = useNavigate();
    const { gameId } = useParams();
    const [searchParams] = useSearchParams();

    // Demo mode: add ?demo=true to the URL, or set VITE_DEMO_MODE=true in .env
    const demoMode =
        searchParams.get("demo") === "true" ||
        import.meta.env.VITE_DEMO_MODE === "true";

    const [game, setGame] = useState(null);
    const [location, setLocation] = useState(null);
    const [score, setScore] = useState(null);
    const [currentTime, setCurrentTime] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getAllGames()
            .then(async (games) => {
                const selectedGame = games.find(
                    (g) => String(g.id) === gameId
                );
                setGame(selectedGame || null);

                // Initialize the scoreboard for the selected game
                if (demoMode && selectedGame) {
                    setScore(createDemoScore(selectedGame.get("opponent")));
                } else {
                    setScore(null);
                }

                // Load the full Location object (stadium, city, state)
                const loc = selectedGame?.get("location");
                console.log("location pointer:", loc);
                if (loc) {
                    await loc.fetch();
                    console.log("location attributes:", loc.attributes);
                    setLocation(loc);
                }

                setIsLoading(false);
            })
            .catch((error) => {
                console.error("Failed to load game details:", error);
                setError("Unable to load game details.");
                setIsLoading(false);
            });
    }, [gameId, demoMode]);

    // Update the current time to determine whether kickoff has passed
    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentTime(Date.now());
        }, 30000);

        return () => clearInterval(intervalId);
    }, []);


    useEffect(() => {
        // Check for changes to the game's chat phase
        const checkGamePhase = () => {
            getAllGames()
                .then((games) => {
                    const updatedGame = games.find(
                        (g) => String(g.id) === gameId
                    );

                    if (updatedGame) {
                        setGame(updatedGame);
                    }
                })
                .catch((error) => {
                    console.error("Failed to check game phase:", error.message);
                });
        };

        // Check every five seconds
        const intervalId = setInterval(checkGamePhase, 5000);

        // Stop checking when leaving the game details page
        return () => {
            clearInterval(intervalId);
        };
    }, [gameId]);


    // Primitive values so these effects don't restart every time the poll above replaces `game`
    //const opponent = game?.get("opponent");
    const gameTime = game?.get("date")?.getTime();

    const kickedOff = score
    ? score.state !== "pre"
    : gameTime
    ? currentTime === null || currentTime >= gameTime
    : false;

    // OLD DEMO MODE: start a simulated game
    //useEffect(() => {
    //    if (!demoMode || !opponent) return;
    //    setScore((current) => current ?? createDemoScore(opponent));
    //}, [demoMode, opponent]);

    // LIVE MODE: fetch from ESPN now, then every 15 seconds until the game is final
    useEffect(() => {
        if (demoMode || !gameTime) return;

        let cancelled = false;
        let intervalId;

        const loadScore = async () => {
            try {
                const latest = await fetchLiveScore(new Date(gameTime));
                if (cancelled) return;
                setScore(latest);
                if (latest?.state === "post") {
                    clearInterval(intervalId); // game is over, stop polling
                }
            } catch (err) {
                console.error("Failed to load live score:", err.message);
            }
        };

        loadScore();
        intervalId = setInterval(loadScore, 20000);

        return () => {
            cancelled = true;
            clearInterval(intervalId);
        };
    }, [demoMode, gameTime]);


    if (isLoading) {
        return <p className="gd-message">Loading game details...</p>;
    }

    if (error) {
        return <p className="gd-message">{error}</p>;
    }

    if (!game) {
        return <p className="gd-message">Game not found.</p>;
    }

    const opponentLogoId = getRivalry(game.get("opponent"))?.espnTeamId;
    const dateText = game.get("date")?.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    // In demo mode, drive the chat phase from the simulated game.
    // Otherwise use the chatPhase column from Back4App.
    const chatPhase =
        demoMode && score
            ? score.state === "pre" ? "pregame" : "live"
            : game.get("chatPhase") || "pregame";
   
    // The game is over once the score object reaches the "post" state
    const gameEnded = score?.state === "post";

        // Who won? Only known once the game is final.
    const winner = !gameEnded
        ? null
        : score.nd.score > score.opp.score
        ? "nd"
        : score.opp.score > score.nd.score
        ? "opp"
        : "tie";

    return (
        <div className="gd-page">
            <button className="gd-back-btn" onClick={() => navigate("/")}>
                ← Back to Schedule
            </button>

            <header className="gd-hero">
                <p className="gd-eyebrow">Game Details</p>
                <div className="gd-logos">
                    <img src={teamLogo(NOTRE_DAME_ESPN_ID)} alt="Notre Dame" />
                    <span className="gd-vs">vs</span>
                    {opponentLogoId && (
                        <img src={teamLogo(opponentLogoId)} alt={game.get("opponent")} />
                    )}
                </div>
                <h1>Notre Dame vs. {game.get("opponent")}</h1>
                <p className="gd-hero-date">{dateText}</p>
            </header>

            <section className="gd-section">
                {score ? (
                    <Scoreboard score={score} />
                ) : (
                    <p className="gd-empty">Scoreboard not available for this game yet.</p>
                )}
            </section>

            <section className="gd-section">
                <PredictionPanel
                    key={`${gameId}-${getCurrentUser()?.id ?? "guest"}`}
                    gameId={gameId}
                    oppName={game.get("opponent")}
                    locked={kickedOff}
                    ended={gameEnded}
                    winner={winner}
                />

                {demoMode && score && (
                    <DemoControls score={score} setScore={setScore} />
                )}
            </section>

            
            <Link
                className="rivalry-link-card"
                to={`/games/${gameId}/history${searchParams.get("demo") === "true" ? "?demo=true" : ""}`}
            >
                <div>
                    <strong>Learn more about the rivalry / history here</strong>
                    <span>Series record, trophies, and defining moments vs. {game?.get("opponent")}</span>
                </div>
                <span className="rivalry-link-arrow">→</span>
            </Link>

            <section className="gd-info">
                <div className="gd-info-card">
                    <span className="gd-info-label">Date</span>
                    <span className="gd-info-value">{game.get("date")?.toLocaleDateString()}</span>
                </div>
                <div className="gd-info-card">
                    <span className="gd-info-label">Stadium</span>
                    <span className="gd-info-value">{location?.get("stadium")}</span>
                </div>
                <div className="gd-info-card">
                    <span className="gd-info-label">City</span>
                    <span className="gd-info-value">{location?.get("city")}, {location?.get("state")}</span>
                </div>
            </section>

            <section className="gd-section gd-chat">
                <GameChat
                    key={`${gameId}-${chatPhase}`}
                    gameId={gameId}
                    phase={chatPhase}
                    ended={gameEnded}
                />
            </section>
        </div>
    );
}

export default GameDetails;
