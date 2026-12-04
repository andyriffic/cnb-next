import { SETTINGS_PLAYER_ID } from "../../constants";
import { Player } from "../../types/Player";

/**
 * Players a bulk reset applies to: never the settings player, and only
 * players on `team` when one is given (case-insensitive).
 */
export const getPlayersToReset = (
  allPlayers: Player[],
  team: string | string[] | undefined,
): Player[] => {
  const teamName = (Array.isArray(team) ? team[0] : team)?.trim().toLowerCase();

  return allPlayers
    .filter((p) => p.id !== SETTINGS_PLAYER_ID)
    .filter((p) => !teamName || p.details?.team?.toLowerCase() === teamName);
};

export const describeResetTarget = (team: string | string[] | undefined) => {
  const teamName = Array.isArray(team) ? team[0] : team;
  return teamName ? `TEAM ${teamName.toUpperCase()}` : "ALL PLAYERS";
};
