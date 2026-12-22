import styled from "styled-components";
import Link from "next/link";
import { getMiniGameUrl } from "../teams";
import { getWhosThatUrl, urlWithTeamQueryParam } from "../utils/url";

const FancyLink = styled(Link)``;

type Props = {
  team?: string;
};

export function LinkToMiniGame({ team }: Props) {
  const miniGameUrl = getMiniGameUrl(team);

  return (
    <FancyLink
      href={urlWithTeamQueryParam(
        getWhosThatUrl(urlWithTeamQueryParam(miniGameUrl, team)),
        team,
      )}
    >
      To Minigame! 🚀
    </FancyLink>
  );
}
