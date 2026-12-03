# Notre Dame Football Schedule

A web application that allows Notre Dame football fans to explore the 2026 football schedule, follow live game scores, learn about rivalries, make predictions, and connect with other fans.

Developed by Katherine Comito and Eleanor Warren for our Web Development course.

## Features

### Football Schedule
- View the Notre Dame football schedule loaded from a Back4App database.
- Search for games by opponent.
- Filter games by home or away.
- Sort games chronologically.
- View opponent logos and individual game details.

### Live Scoreboard and Win Probability
- Retrieve live game information through the ESPN API.
- Display scores, quarters, remaining time, possession, and timeouts.
- Display team win probabilities.
- Automatically refresh live scores every 20 seconds.
- Calculate estimated win probabilities when ESPN probability data is unavailable after kickoff.

### Fan Predictions
- Allow authenticated users to predict the winner before kickoff.
- Store individual predictions in Back4App.
- Display the percentage of fans who predicted each team to win.
- Lock predictions once the game begins.
- Display whether a user's prediction was correct after the game.

### Game Chat
- Allow fans to participate in game-specific discussions.
- Separate pregame and live game conversations.
- Store messages and associated user information in Back4App.
- Automatically refresh messages every five seconds.
- Require users to log in before posting messages.

### Interactive Away Game Map
- Display away and neutral-site game locations on an interactive map of the United States.
- Use latitude and longitude coordinates from the Location database.
- Display clickable markers for each stadium.
- Provide stadium information and navigation to individual game details.

### Game History and Rivalries
- Display historical information for all 12 opponents.
- Include all-time series records, previous matchups, rivalry trophies, defining moments, and interesting facts.
- Use dynamic routing to display historical information based on the selected game.

### Authentication
- User registration and login through Parse authentication.
- User logout functionality.
- Guest-only authentication routes.
- Public access to the football schedule, game details, and rivalry information.
- Authentication required to post chat messages and submit predictions.

### Styling
- Custom CSS for individual components.
- Consistent Notre Dame navy, gold, cream, and white color palette.
- Responsive layouts using CSS Flexbox, Grid, and media queries.
- Interactive buttons, game cards, and hover effects.

### Demo Mode
- Simulate football games without requiring an active live game.
- Simulate touchdowns, field goals, possession changes, timeouts, and quarter changes.
- Dynamically update scores and estimated win probabilities.
- Demonstrate pregame, live game, and postgame functionality.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend development and component architecture |
| Vite | Build system and development server |
| React Router | Application navigation and dynamic routing |
| Back4App | Backend database |
| Parse SDK | Database queries and user authentication |
| ESPN API | Live scores and win probabilities |
| React Simple Maps | Interactive stadium map |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| GitHub | Version control and collaboration |

## Web Development Concepts

Throughout the development of this application, we incorporated several concepts discussed in class:

- Component architecture
- Stateful and stateless components
- Parent and child component communication
- One-way data flow
- React Hooks
- Asynchronous JavaScript
- Promises and async/await
- External API integration
- Database schema design
- Database relationships and pointers
- CRUD operations
- User authentication
- Dynamic routing
- Guest-only routes
- Responsive web design
- Build systems
- Git hygiene and version control

## Routes

| Path | Access | Description |
|------|--------|-------------|
| `/` | Public | Football schedule |
| `/main` | Public | Football schedule |
| `/games/:gameId` | Public | Individual game details |
| `/games/:gameId/history` | Public | Game history and rivalry information |
| `/auth` | Guests only | Authentication landing page |
| `/login` | Guests only | User login |
| `/register` | Guests only | User registration |

Users must be authenticated to submit predictions and participate in game chat.

## Database Structure

Our application uses Back4App and the Parse SDK to store and retrieve application data.

| Class | Description |
|-------|-------------|
| Game | Stores opponent, game date, site type, location, and chat phase |
| Location | Stores stadium, city, state, latitude, and longitude |
| _User | Stores user authentication and account information |
| ChatMessage | Stores messages, authors, associated games, and discussion phases |
| Prediction | Stores user predictions and associated games |

### Database Relationships

- Each Game contains a pointer to a Location.
- Each ChatMessage contains a pointer to a Game and a User.
- Each Prediction contains a pointer to a Game and a User.

Historical rivalry information is currently stored locally in `src/Data/rivalryData.js`.

## Getting Started

### Prerequisites

- Node.js compatible with Vite 8
- npm
- Git
- Internet connection

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ewarren3/Football-App.git
   ```

2. Navigate into the project directory:

   ```bash
   cd Football-App
   ```

3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## Configuration

The Back4App application ID, JavaScript key, and server URL are initialized in `src/App.jsx`.

If connecting the application to a different Back4App database, update the Parse configuration and ensure that the required database classes and permissions are configured.

Private credentials and Parse master keys should never be committed to a public repository.

## Running Demo Mode

Demo mode allows users to demonstrate the scoreboard functionality without an active football game.

To enable demo mode, navigate to an individual game and append `?demo=true` to the URL.

```text
/games/<gameId>?demo=true
```

Alternatively, create a `.env` file in the root directory and add:

```env
VITE_DEMO_MODE=true
```

Restart the development server after updating the environment variable.

Demo mode allows users to simulate game events and observe changes in scores, estimated win probabilities, and game status. Access to the schedule database is still required.

## Available Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Generate a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```text
Football-App/
├── public/
├── src/
│   ├── Components/
│   │   ├── Auth/
│   │   ├── AwayGameMap/
│   │   ├── GameChat/
│   │   ├── GameDetails/
│   │   ├── Main/
│   │   ├── ProtectedRoute/
│   │   ├── Rivalry/
│   │   ├── Scoreboard/
│   │   └── Components.jsx
│   ├── Data/
│   │   └── rivalryData.js
│   ├── Services/
│   │   ├── AuthService.js
│   │   ├── ChatModel.js
│   │   ├── GameModel.js
│   │   ├── LocationModel.js
│   │   ├── PredictionModel.js
│   │   └── ScoreService.js
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── CHANGELOG.md
├── README.md
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Future Work

- Add support for previous and future football seasons.
- Integrate additional APIs to retrieve actual Vegas betting odds.
- Move rivalry and historical information into Back4App.
- Implement real-time chat using Parse LiveQuery instead of polling.
- Add additional filtering options for the football schedule.
- Improve mobile accessibility and responsive layouts.
- Implement server-side enforcement of prediction deadlines.
- Add automated testing and improve error handling.

## Contributors

- Katherine Comito
- Eleanor Warren

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the history of project changes and feature development.

## Acknowledgments

This application was developed as part of our Web Development course to demonstrate frontend development, backend integration, database management, API integration, and collaborative software development.

Go Irish!
