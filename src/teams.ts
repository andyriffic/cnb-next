import {
  CORGI_THEME,
  DEFAULT_THEME,
  FINVENGERS_THEME,
  XMAS_THEME,
} from "./themes";
import { GlobalGameTheme } from "./themes/types";

/**
 * Single source of truth for everything that differs between teams.
 * To add a team, add an entry to TEAMS. To change which mini-game a team
 * plays (link + points allocation), change its `miniGame`.
 */

export type MiniGameId = "pacman" | "snakes-and-ladders";
export type JokeCategory = "default" | "dog" | "shark";

export const MINI_GAME_URLS: { [key in MiniGameId]: string } = {
  pacman: "/pacman",
  "snakes-and-ladders": "/snakes-and-ladders",
};

/**
 * Set to a theme (e.g. XMAS_THEME) to apply it to every team for a season,
 * or undefined to use each team's own theme.
 */
const SEASONAL_THEME_OVERRIDE: GlobalGameTheme | undefined = XMAS_THEME;

type TeamConfig = {
  name: string;
  /** Show as a choice on the /join team selection screen */
  showOnJoinScreen: boolean;
  backgroundColor: string;
  textColor: string;
  mascotImageUrl: string;
  theme: GlobalGameTheme;
  miniGame: MiniGameId;
  jokeCategory: JokeCategory;
  snakesAndLaddersBoardImageUrl: string;
};

const DOG_PARK_BOARD = "/images/snakes-and-ladders-board-dog-park.png";
const SHARK_TANK_BOARD = "/images/snakes-and-ladders-board-shark-tank.png";

const TEAMS = {
  // Used when no team (or an unknown team) is given
  none: {
    name: "-",
    showOnJoinScreen: false,
    backgroundColor: "transparent",
    textColor: "transparent",
    mascotImageUrl: "/images/finx-mascot.png",
    theme: DEFAULT_THEME,
    miniGame: "snakes-and-ladders",
    jokeCategory: "default",
    snakesAndLaddersBoardImageUrl: DOG_PARK_BOARD,
  },
  corgi: {
    name: "Corgi",
    showOnJoinScreen: true,
    backgroundColor: "#1c7721",
    textColor: "#fff",
    mascotImageUrl: "/images/teams/corgi/corgi-mascot-square.png",
    theme: CORGI_THEME,
    miniGame: "pacman",
    jokeCategory: "dog",
    snakesAndLaddersBoardImageUrl: DOG_PARK_BOARD,
  },
  finvengers: {
    name: "Finvengers",
    showOnJoinScreen: true,
    backgroundColor: "#2F5FD0",
    textColor: "#fff",
    mascotImageUrl: "/images/teams/finvengers/finvengers-mascot-square.png",
    theme: FINVENGERS_THEME,
    miniGame: "pacman",
    jokeCategory: "shark",
    snakesAndLaddersBoardImageUrl: SHARK_TANK_BOARD,
  },
} satisfies Record<string, TeamConfig>;

export type TeamId = keyof typeof TEAMS;

export type TeamDetails = TeamConfig & { id: TeamId };

type TeamQuery = string | string[] | null | undefined;

const normaliseTeam = (team: TeamQuery): string =>
  ((Array.isArray(team) ? team[0] : team) ?? "").trim().toLowerCase();

const isTeamId = (key: string): key is TeamId => key in TEAMS;

const toTeamDetails = (id: TeamId): TeamDetails => {
  const config: TeamConfig = TEAMS[id];
  return {
    ...config,
    id,
    theme: SEASONAL_THEME_OVERRIDE ?? config.theme,
  };
};

/** Details for a team name/query value; unknown or missing teams get "none". */
export const getTeamDetails = (team: TeamQuery): TeamDetails => {
  const key = normaliseTeam(team);
  return toTeamDetails(isTeamId(key) ? key : "none");
};

export const getAllTeams = (): TeamDetails[] =>
  (Object.keys(TEAMS) as TeamId[]).map(toTeamDetails);

export const getJoinableTeams = (): TeamDetails[] =>
  getAllTeams().filter((team) => team.showOnJoinScreen);

/**
 * True when no team filter is given, or the player's team matches it
 * (case-insensitive, whitespace-trimmed).
 */
export const isPlayerOnTeam = (
  playerTeam: string | undefined,
  teamFilter: TeamQuery,
): boolean => {
  const filter = normaliseTeam(teamFilter);
  return !filter || normaliseTeam(playerTeam) === filter;
};

export const getMiniGameUrl = (team: TeamQuery): string =>
  MINI_GAME_URLS[getTeamDetails(team).miniGame];
