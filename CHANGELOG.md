# Changelog

All notable changes to the Notre Dame Football Schedule application are documented here.

## 0.4.0

## [Feature 6] — Live Game Experience, Community, and Styling

### Added
- Created an `AwayGameMap` component using `react-simple-maps` that plots away and neutral-site games on a US map, using each game's Location latitude and longitude. Away games use gold markers and neutral-site games use navy markers, with a legend. Clicking a marker opens a stadium card with a link to that game's details page.
- Created a `GameChat` component with a separate discussion for each game and each phase (pregame or live), backed by a new `ChatModel.js` that reads and saves chat messages in Back4App. The chat checks for new comments every 5 seconds.
- Added chat community guidelines. A modal appears the first time a user clicks into the comment box, and the agreement is saved on the user's Parse account so it only appears once.
- Added a live scoreboard to the game details page. `ScoreService.js` loads scores from ESPN's public scoreboard, and the `Scoreboard` component shows logos, rankings, records, timeouts, possession, down and distance, and the final result.
- Added a win probability bar to the live scoreboard.
- Added a demo mode (`?demo=true` or `VITE_DEMO_MODE=true`) with a `DemoControls` panel that simulates a live game, including kickoff, scoring plays, possession changes, quarters, and a final score.
- Created fan predictions. A new `Prediction` class and `PredictionModel.js` store each user's pick for the winner. The `PredictionPanel` and `ProbabilityBar` components show a "What users think" bar built from everyone's picks.
- Added a rivalry history page at `/games/:gameId/history`, reached from a "Learn more about the rivalry / history" card on the game details page. It shows series record, trophy, defining moments, and facts for all 12 opponents, using a new `rivalryData.js` file.
- Added Notre Dame styling with navy and gold, using shared CSS variables in `index.css`. Added new style sheets for `Home`, `GameDetails`, and `RivalryPage`, with a matching update to the scoreboard styles.

### Changed
- Restricted chatting and predicting to signed-in users. Logged-out visitors can read the chat and see prediction totals, and they see a prompt to log in.
- Locked predictions when a game kicks off and made each pick final. After the game ends, the panel shows whether the user's pick was correct.
- The chat heading now changes with the game phase. In demo mode the phase follows the simulated game, and the heading changes again when the game ends.
- Restyled the schedule page. `MainList` now shows each game as a card with the opponent's logo, date, and a Home, Away, or Neutral badge.
- Updated `Home` and `GameDetails` with new layouts and class names, and added the new route to `Components.jsx`.
- Updated the game details page to poll ESPN scores while a game is in progress and stop once it is final.

## 0.3.0

## [Feature 5] — Authentication and Protected Routes

### Added
- Created an `Auth` landing component with Register and Login buttons that navigate to the corresponding routes.
- Created `AuthRegister` to collect first name, last name, email, and password and register new users through Parse.
- Created `AuthLogin` to authenticate existing users.
- Created a reusable `AuthForm` component shared by the registration and login pages.
- Created `AuthService.js` to handle Parse user creation, login, and current-user lookup.
- Added a `ProtectedRoute` component that restricts the football schedule and game details pages to signed-in users.
- Added a `GuestRoute` component that redirects signed-in users away from the landing, login, and register pages to the football schedule.
- Added routes for `/login` and `/register` in `Components.jsx`.
- Added error messages that display to the user when registration fails.

### Changed
- Moved registration logic (form state, submit handler, and redirect) out of `Auth` and into `AuthRegister`, so `Auth` now handles navigation only.
- Wrapped the `/main` and `/games/:gameId` routes in `ProtectedRoute`.
- Updated `Home`, `MainList`, `GameDetails`, and `GameModel.js` to work with the authentication flow.

## 0.0.1

### Added
- Integrated the Back4App Parse database to retrieve Notre Dame football schedule information.
- Created `GameModel.js` to query football games from Parse.
- Created `LocationModel.js` to query stadium and location information.
- Established a pointer relationship between the `Game` and `Location` database classes.
- Added asynchronous database loading using React Hooks and Promises.

### Changed
- Updated the schedule to retrieve football games from the Parse backend instead of the local JSON file.
- Updated the game display to format dates returned by Parse.
- Configured Vite to support the Parse SDK and browser-compatible dependencies.

### Fixed
- Resolved Vite and Parse module import compatibility errors.
- Corrected Back4App class-level permissions to allow retrieval of referenced Location records.
- Fixed the opponent attribute mapping between Parse records and React components.

## [Feature 4] — Component Architecture and Backend Integration

### Added
- Created a component tree diagram documenting the application's React architecture.
- Implemented routing between the main football schedule and individual game details.
- Used React Router to navigate between modules.
- Created Game and Location database models.

### Changed
- Used Vite as the professor-approved build system instead of Webpack.
- Integrated asynchronous database queries with React components.

## [Feature 3] — Football Schedule Application

### Added
- Created the initial Notre Dame football schedule application.
- Added a JSON dataset containing 12 football games.
- Implemented an Axios service to load schedule data asynchronously.
- Created reusable React components for displaying the schedule.
- Added opponent search functionality.
- Added Home/Away filtering.
- Added chronological sorting.
- Added Details buttons using parent-to-child props and event callbacks.
