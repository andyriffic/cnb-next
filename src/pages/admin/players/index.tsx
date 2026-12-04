import { GetServerSideProps } from "next";
import Head from "next/head";
import styled from "styled-components";
import { useMemo, useState } from "react";
import { PrimaryButton, SubHeading } from "../../../components/Atoms";
import { SpectatorPageLayout } from "../../../components/SpectatorPageLayout";
import { AdminPlayerView } from "../../../components/admin/AdminPlayerView";
import { Player } from "../../../types/Player";
import { getAllPlayers } from "../../../utils/data/aws-dynamodb-players";
import { sortByPlayerName } from "../../../utils/sort";
import { AdminPlayerEdit } from "../../../components/admin/AdminPlayerEdit";
import { CenterSpaced } from "../../../components/Layouts";
import { AdminPlayerAdd } from "../../../components/admin/AdminPlayerAdd";
import {
  fetchGetPlayer,
  resetAllPlayerPacmanDetails,
  resetAllPlayerSnakesAndLaddersDetails,
  resetAllPlayerSpaceRaceDetails,
  resetAllPlayerTotalCoins,
  resetAllPlayerZombieDetails,
} from "../../../utils/api";
import { AdminPlayerSummaryView } from "../../../components/admin/AdminPlayerSummaryView";

const PlayerContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  padding: 2rem;
`;

const PlayerItem = styled.div`
  // flex-basis: 48%;
`;

const PlayerDetailsContainer = styled.div`
  flex: 1;
`;

const EditModalContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background-color: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
`;

type Props = {
  activePlayers: Player[];
};

const RESET_ACTIONS: {
  label: string;
  reset: (team?: string) => Promise<void>;
  style: React.CSSProperties;
}[] = [
  {
    label: "Zombie Run details",
    reset: resetAllPlayerZombieDetails,
    style: { backgroundColor: "red" },
  },
  {
    label: "Pacman details",
    reset: resetAllPlayerPacmanDetails,
    style: { backgroundColor: "goldenrod" },
  },
  {
    label: "Space Race details 🚀",
    reset: resetAllPlayerSpaceRaceDetails,
    style: { backgroundColor: "darkred", color: "white" },
  },
  {
    label: "Snakes and Ladders details 🐍",
    reset: resetAllPlayerSnakesAndLaddersDetails,
    style: { backgroundColor: "seagreen", color: "white" },
  },
  {
    label: "total coins 🪙",
    reset: resetAllPlayerTotalCoins,
    style: { backgroundColor: "yellow", color: "black" },
  },
];

export default function Page({ activePlayers }: Props) {
  const [editingPlayer, setEditingPlayer] = useState<Player | undefined>();
  const [addingPlayer, setAddingPlayer] = useState(false);
  const [playersUpdating, setPlayersUpdating] = useState<string[]>([]);
  const [searchFilterText, setSearchFilterText] = useState("");
  const [resetTeam, setResetTeam] = useState("");
  const teamNames = useMemo(
    () =>
      Array.from(
        new Set(
          activePlayers
            .map((p) => p.details?.team?.trim())
            .filter((team): team is string => !!team),
        ),
      ).sort(),
    [activePlayers],
  );
  const filteredPlayers = useMemo(() => {
    const dynamicRegex: RegExp = new RegExp(searchFilterText, "i");
    return activePlayers.filter(
      (p) =>
        dynamicRegex.test(p.name) || dynamicRegex.test(p.details?.team || ""),
    );
  }, [activePlayers, searchFilterText]);

  return (
    <>
      <Head>
        <title>Finx Rocks - Player Admin</title>
      </Head>
      <SpectatorPageLayout>
        <CenterSpaced style={{ marginTop: "2rem" }}>
          <SubHeading style={{ textAlign: "center" }}>
            Active players
          </SubHeading>

          <input
            type="text"
            placeholder="Search players..."
            autoFocus
            value={searchFilterText}
            onChange={(e) => setSearchFilterText(e.target.value)}
          />
        </CenterSpaced>
        <PlayerContainer>
          {filteredPlayers.map((player) => (
            <PlayerItem key={player.id}>
              <AdminPlayerSummaryView
                player={player}
                onStartEdit={() => setEditingPlayer(player)}
              />
            </PlayerItem>
          ))}
        </PlayerContainer>
        {editingPlayer && (
          <EditModalContainer>
            <AdminPlayerEdit
              player={editingPlayer}
              onClose={(updated) => {
                setEditingPlayer(undefined);
                if (!updated) {
                  return;
                }

                setPlayersUpdating([...playersUpdating, editingPlayer.id]);
                // fetchGetPlayer(editingPlayer.id).then((updatedPlayer) => {
                //   updatedPlayer &&
                //     setWorkingActivePlayers(
                //       filteredPlayers.map((p) =>
                //         p.id === editingPlayer.id ? updatedPlayer : p,
                //       ),
                //     );
                // });
              }}
            />
          </EditModalContainer>
        )}
        {addingPlayer && (
          <EditModalContainer>
            <AdminPlayerAdd
              onClose={() => {
                setAddingPlayer(false);
                // updated && window.location.reload();
              }}
            />
          </EditModalContainer>
        )}
        <CenterSpaced>
          <PrimaryButton onClick={() => setAddingPlayer(true)}>
            Add Player
          </PrimaryButton>
          <label>
            Reset minigames for{" "}
            <select
              value={resetTeam}
              onChange={(e) => setResetTeam(e.target.value)}
            >
              <option value="">ALL players</option>
              {teamNames.map((teamName) => (
                <option key={teamName} value={teamName}>
                  Team {teamName}
                </option>
              ))}
            </select>
          </label>
          {RESET_ACTIONS.map(({ label, reset, style }) => (
            <button
              key={label}
              type="button"
              style={style}
              onClick={() => {
                const target = resetTeam ? `team ${resetTeam}` : "ALL players";
                if (!confirm(`Reset ${label} for ${target}?`)) {
                  return;
                }
                reset(resetTeam || undefined).then(() => {
                  alert(
                    `${label} reset for ${target}. Remember to check Setting Player settings!`,
                  );
                });
              }}
            >
              Reset {label} ({resetTeam ? `Team ${resetTeam}` : "ALL"})
            </button>
          ))}
        </CenterSpaced>
      </SpectatorPageLayout>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const allPlayers = await getAllPlayers();

  const activePlayers = allPlayers
    ? allPlayers.filter((p) => !p.details?.retired)
    : [];

  return {
    props: {
      activePlayers: activePlayers.sort(sortByPlayerName),
    },
  };
};
