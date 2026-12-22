import { GetServerSideProps } from "next";
import SnakesAndLadders from "../components/snakes-and-ladders";
import { getTeamDetails, isPlayerOnTeam } from "../teams";
import { Player } from "../types/Player";
import {
  getPlayerSnakesAndLaddersDetails,
  PlayerDetails,
} from "../types/Player";
import {
  getAllPlayers,
  updatePlayer,
  updatePlayerLegacyTags,
} from "../utils/data/aws-dynamodb-players";
import { sortByPlayerName } from "../utils/sort";

type Props = { players: Player[]; boardImageUrl: string };

export default function Page({ players, boardImageUrl }: Props) {
  return <SnakesAndLadders players={players} boardImageUrl={boardImageUrl} />;
}

export const getServerSideProps: GetServerSideProps<Props> = async ({
  query,
}) => {
  const allPlayers = await getAllPlayers();
  const { team } = query;

  const participants = allPlayers
    ? allPlayers
        .filter(
          (player) => getPlayerSnakesAndLaddersDetails(player).isParticipant,
        )
        .filter((player) => isPlayerOnTeam(player.details?.team, team))
        .sort(sortByPlayerName)
    : [];

  return {
    props: {
      players: participants,
      boardImageUrl: getTeamDetails(team).snakesAndLaddersBoardImageUrl,
    },
  };
};
