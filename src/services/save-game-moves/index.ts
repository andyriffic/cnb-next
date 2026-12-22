import { getTeamDetails, MiniGameId } from "../../teams";
import { savePlayersGameMoves as saveSnakesAndLaddersPlayersGameMoves } from "./saveGameMovesSnakesAndLadders";
import { savePlayersGameMoves as savePacmanPlayersGameMoves } from "./saveGameMovesPacman";

// Which mini-game each team is playing is configured in src/teams.ts (`miniGame`)
const SAVE_GAME_MOVES_BY_MINI_GAME = {
  pacman: savePacmanPlayersGameMoves,
  "snakes-and-ladders": saveSnakesAndLaddersPlayersGameMoves,
} satisfies { [key in MiniGameId]: unknown };

const getSaveGameForTeam = (team: string | undefined) =>
  SAVE_GAME_MOVES_BY_MINI_GAME[getTeamDetails(team).miniGame];

export default getSaveGameForTeam;
