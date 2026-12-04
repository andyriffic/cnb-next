import type { NextApiRequest, NextApiResponse } from "next";
import {
  getAllPlayers,
  updatePlayer,
} from "../../../utils/data/aws-dynamodb-players";
import { PlayerDetails } from "../../../types/Player";
import {
  describeResetTarget,
  getPlayersToReset,
} from "../../../utils/data/players-to-reset";

export default async function userHandler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { query, method } = req;
  const { team } = query;

  switch (method) {
    case "PUT":
      console.log(
        `RESETTING SNAKES AND LADDERS FOR ${describeResetTarget(team)}`,
      );
      const allPlayers = await getAllPlayers();

      if (!allPlayers) {
        console.info("No players found in DB");
        res.status(404).end();
        return;
      }

      await Promise.all(
        getPlayersToReset(allPlayers, team)
          .filter((p) => !!p.details?.snakesAndLadders)
          .map(async (player) => {
            const playerDetails: PlayerDetails = {
              ...player.details,
            };
            delete playerDetails.snakesAndLadders;

            await updatePlayer(player.id, playerDetails).then(() =>
              console.info(
                "Reset player snakes and ladders details",
                player.id,
              ),
            );
          }),
      );

      res.status(200).send("OK");
      break;
    default:
      res.setHeader("Allow", ["PUT"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
