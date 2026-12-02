import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCurrentUser } from "../../Services/AuthService.js";
import {
    getMyPrediction,
    submitPrediction,
    getPredictionCounts,
} from "../../Services/PredictionModel.js";
import ProbabilityBar from "./ProbabilityBar.jsx";
import "./Scoreboard.css";

function PredictionPanel({ gameId, oppName, locked, ended = false, winner = null }) {
    const userId = getCurrentUser()?.id;

    const [myPick, setMyPick] = useState(null);
    const [counts, setCounts] = useState({ nd: 0, opp: 0 });
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState(null);
    const [isLoadingPick, setIsLoadingPick] = useState(Boolean(userId));
    // Load the current user's prediction for this game
    useEffect(() => {
        if (!userId) return;

        let cancelled = false;

        getMyPrediction(gameId)
            .then((result) => {
                if (!cancelled) {
                    setMyPick(result);
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    console.error("Failed to load your pick:", err.message);
                    setError("Unable to load your prediction.");
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setIsLoadingPick(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [gameId, userId]);


    // Load everyone's picks now, then refresh every 15 seconds
    useEffect(() => {
        let cancelled = false;

        const loadCounts = () => {
            getPredictionCounts(gameId)
                .then((result) => {
                    if (!cancelled) setCounts(result);
                })
                .catch((err) =>
                    console.error("Failed to load predictions:", err.message)
                );
        };

        loadCounts();
        const intervalId = setInterval(loadCounts, 15000);

        return () => {
            cancelled = true;
            clearInterval(intervalId);
        };
    }, [gameId]);

    const labelFor = (winner) => (winner === "nd" ? "Notre Dame" : oppName);

    const handlePick = async (winner) => {
        if (!window.confirm(`Lock in ${labelFor(winner)}? You can't change your pick.`)) {
            return;
        }

        setIsSaving(true);
        setError(null);
        try {
            await submitPrediction(gameId, winner);
            setMyPick(winner);
            // Update the bar right away; the next refresh confirms it
            setCounts((prev) => ({ ...prev, [winner]: prev[winner] + 1 }));
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSaving(false);
        }
    };

    const total = counts.nd + counts.opp;
    const ndPct = total ? Math.round((counts.nd / total) * 100) : 50;

    return (
        <div className="prediction-panel">
            {!locked && <h3>Who wins?</h3>}

            {total > 0 ? (
                <ProbabilityBar
                    title={locked ? "What Notre Dame fans thought" : "What users think"}
                    ndPct={ndPct}
                    oppLabel={oppName}
                    footnote={`${total} prediction${total === 1 ? "" : "s"}`}
                />
            ) : (
                !locked && <p>No predictions yet. Be the first!</p>
            )}

            {isLoadingPick ? (
                <p>Loading your prediction...</p>
            ) : error ? (
                <p className="pred-error" role="alert">{error}</p>
            ) : myPick ? (
                <p>
                    Your pick: <strong>{labelFor(myPick)}</strong>{" "}
                    {ended && winner && winner !== "tie"
                        ? myPick === winner
                            ? "✅ You called it!"
                            : "❌ Not this time."
                        : "(locked in)"}
                </p>
            ) : !userId ? (
                <p><Link to="/login">Log in</Link> to make your prediction.</p>
            ) : locked ? (
                <p>
                    Predictions are closed.{" "}
                    {ended ? "This game has ended." : "The game has started."}
                </p>            ) : (
                <div className="pred-buttons">
                    <button onClick={() => handlePick("nd")} disabled={isSaving}>
                        Notre Dame
                    </button>
                    <button onClick={() => handlePick("opp")} disabled={isSaving}>
                        {oppName}
                    </button>
                </div>
            )}
        </div>
    );
}

export default PredictionPanel;