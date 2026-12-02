import type { NextApiRequest, NextApiResponse } from "next";
import {
  getPlayer,
  updatePlayerName,
} from "../../../../utils/data/aws-dynamodb-players";

export type UpdatePlayerNameParams = {
  name: string;
};

export default async function userHandler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { query, method } = req;
  const { id } = query;
  const { name } = req.body as UpdatePlayerNameParams;

  switch (method) {
    case "PUT": {
      console.log("UPDATING PLAYER NAME", id, name);
      const playerFromDb = await getPlayer(id as string);

      if (!playerFromDb) {
        res.status(404).end();
        return;
      }

      const trimmedName = name?.trim();
      if (!trimmedName) {
        res.status(400).end("Name is required");
        return;
      }

      await updatePlayerName(playerFromDb.id, trimmedName);
      res.status(200).json({ id, name: trimmedName });
      break;
    }
    default:
      res.setHeader("Allow", ["PUT"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
