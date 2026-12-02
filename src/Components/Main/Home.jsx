import { useEffect, useState } from "react";
import { getAllGames } from "../../Services/GameModel.js"
import { useNavigate } from "react-router-dom";
import GameList from "./MainList.jsx";
import AwayGameMap from "../AwayGameMap/AwayGameMap.jsx";
import {
  logoutUser,
  getCurrentUser
} from "../../Services/AuthService.js";
import "./Home.css";

// Stateful parent Home 
const Home = () => {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(getCurrentUser());
    const [games, setGames] = useState([]);
    const [locationFilter, setLocationFilter] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortAscending, setSortAscending] = useState(true);
    
    // Defensive coding: setIsLoaded to false so the child component
    // loads at the same time as the parent component 
    const [isLoaded, setIsLoaded] = useState(false);
    
    // Navigate to the selected game's details page
    const handleSelectGame = (game) => {
    navigate(`/games/${game.id}`);
    };

    const handleLogout = () => {
      logoutUser()
          .then(() => {
              setCurrentUser(null);
              navigate("/", { replace: true });
          })
          .catch((error) => {
              console.error("Logout failed:", error.message);
          });
  };

    useEffect(() => {
    getAllGames().then((games) => {
      setGames(games);
      console.log("Loaded games:", games);
      setIsLoaded(true);
    });
  }, []);



  const filteredGames = [...games] // copy so .sort() doesn't mutate state
    .filter((g) => locationFilter === "All" || g.get("siteType") === locationFilter)
    .filter((g) =>
      (g.get("opponent") ?? "").toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? new Date(a.get("date")) - new Date(b.get("date"))
        : new Date(b.get("date")) - new Date(a.get("date"))
    );

    // Future work: add more filters for season year and include results
    // from past games in the lists

  
return (
  <div className="home-page">
    {isLoaded && (
      <>
        <header className="home-header">
          <h1>Notre Dame Football Schedule</h1>

          {currentUser ? (
            <button type="button" className="home-auth-btn" onClick={handleLogout}>
                Log Out
            </button>
          ) : (
            <button type="button" className="home-auth-btn" onClick={() => navigate("/login")}>
                Log In
            </button>
          )}
        </header>

        <div className="home-toolbar">
          {/* User can input opponent */}
          <input
            type="text"
            className="home-search"
            placeholder="Search opponent..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {/* User can select home vs away vs all */}
          <select
            className="home-filter"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          >
            <option value="All">All Games</option>
            <option value="Home">Home</option>
            <option value="Away">Away</option>
          </select>

          {/* User can sort by date */}
          <button className="home-sort-btn" onClick={() => setSortAscending(!sortAscending)}>
            Sort: {sortAscending ? "Earliest first" : "Latest first"}
          </button>
        </div>

        <section className="home-list">
          <GameList
            games={filteredGames}
            onSelectGame={handleSelectGame}
          />
        </section>

        <section className="home-map">
          <AwayGameMap games={games}/>
        </section>
      </>
    )}
  </div>
);
}


export default Home;
