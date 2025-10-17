# Connect Four (ASP.NET Core Razor Pages)

A simple, polished Connect Four game built with ASP.NET Core Razor Pages. It features a responsive board, smooth disc drop animations, hover hints for columns, and a color-coded status badge indicating the active player. Supports 2–4 players with a turn rotation.

## Features
- Responsive board sized to content and centered in the viewport
- Column hover hints for where a disc will drop
- Disc drop animation with depth shading
- Color-coded status badge for the active player
- Player count selector (2–4 players) with automatic turn rotation
- Reset button to start a new game

## Tech Stack
- ASP.NET Core Razor Pages
- Vanilla JavaScript
- Bootstrap (basic layout)
- CSS variables and keyframe animations

## Getting Started

### Prerequisites
- .NET SDK 8 (or compatible)
- Git (optional, for version control)

### Run Locally
1. Open a terminal in the project folder:
   - `c:\Users\Amogh\Downloads\4 connect\ConnectFour`
2. Start the app:
   - `dotnet run`
3. Open the app in your browser:
   - `http://localhost:5199/`

### How to Play
- Use the `Players` dropdown to choose 2–4 players.
- Click a column to drop the active player's disc.
- The status badge reflects the active player’s color and turn.
- Use `Reset` to clear the board.

## Project Structure
```
ConnectFour/
├── Pages/              # Razor pages and layout
├── wwwroot/css/        # Styles (board, status, layout)
├── wwwroot/js/         # Game logic and UI interactions
├── Program.cs          # ASP.NET Core app bootstrap
├── ConnectFour.csproj  # Project file
└── README.md           # This documentation
```

## Screenshots
You can add screenshots (e.g., `/wwwroot/img`) and reference them here:

```
![Gameplay](docs/screenshot-gameplay.png)
```

## Deployment
You can host this on any platform that supports ASP.NET Core (Azure, Render, etc.). For GitHub, push the repository to GitHub and configure CI/CD if desired.

## License
This project is for learning and demonstration purposes. Add a license section if you plan to share or open source widely.