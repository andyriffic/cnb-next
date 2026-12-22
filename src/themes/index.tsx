import {
  chineseNewYearSounds,
  defaultSounds,
  weddingSounds,
  xmasSounds,
} from "../components/hooks/useSound/soundMap";
import { CnyJoinScreenDecoration } from "./chinese-new-year/JoinScreenDecoration";
import { JoinScreenDecoration } from "./default/JoinScreenDecoration";
import { GlobalGameTheme, ThemeTokens } from "./types";
import { XmasJoinScreenDecoration } from "./xmas/JoinScreenDecoration";
import { JoinScreenDecoration as CorgiJoinScreenDecoration } from "./corgi/JoinScreenDecoration";
import { JoinScreenDecoration as FinvengersJoinScreenDecoration } from "./finvengers/JoinScreenDecoration";
import { JoinScreenDecoration as HalloweeenJoinScreenDecoration } from "./halloween/JoinScreenDecoration";

export const DEFAULT_THEME: GlobalGameTheme = {
  tokens: {
    colours: {
      primaryText: "#FFFFFF",
      textAccent: "#FBA727",
      primaryBackground: "#8774FF",
      secondaryBackground: "#6757C7",
      buttonPrimaryBackground: "#6AE29A",
      buttonSecondaryBackground: "#7AFFE7",
      buttonPrimaryText: "#252525",
      buttonAccent: "rgb(0, 0, 0, 0.25)",
      ballonGame: {
        cardText: "#000000",
        cardAltText: "#E700B4",
        numberCardBackground: "#CBFFEF",
        skipCardBackground: "#FFD29D",
        cursedCardBackground: "#8e8f8d",
        cursedCardVariantBackground: "#c17da8",
        bombCardBackground: "#F4576A",
        reverseCardBackground: "#FFD29D",
      },
    },
    fonts: {
      feature: "'Pixeboy', sans-serif",
      body: "'Raleway', sans-serif",
      numbers: "'Kameron', serif",
    },
  },
  sounds: defaultSounds,
  components: {
    JoinScreenDecoration: <JoinScreenDecoration />,
  },
};

export const XMAS_THEME: GlobalGameTheme = {
  tokens: {
    ...DEFAULT_THEME.tokens,
    colours: {
      ...DEFAULT_THEME.tokens.colours,
      primaryText: "#FFFFFF",
      textAccent: "#ea4630",
      primaryBackground: "#165b33",
      secondaryBackground: "#0e3f22",
      buttonPrimaryBackground: "#6AE29A",
      buttonSecondaryBackground: "#7AFFE7",
    },
  },
  sounds: xmasSounds,
  components: {
    JoinScreenDecoration: <XmasJoinScreenDecoration />,
  },
};

const CNY_THEME: GlobalGameTheme = {
  tokens: {
    ...DEFAULT_THEME.tokens,
    colours: {
      ...DEFAULT_THEME.tokens.colours,
      primaryText: "#FFDE62",
      textAccent: "#ea4630",
      primaryBackground: "#E27676",
      secondaryBackground: "#AA381E",
      buttonPrimaryBackground: "#FFB200",
      buttonSecondaryBackground: "#FFF0D9",
    },
  },
  sounds: chineseNewYearSounds,
  components: {
    JoinScreenDecoration: <CnyJoinScreenDecoration />,
  },
};

const WEDDING_THEME: GlobalGameTheme = {
  tokens: {
    ...DEFAULT_THEME.tokens,
    colours: {
      ...DEFAULT_THEME.tokens.colours,
      primaryText: "#b57170",
      textAccent: "#ffb6c1",
      primaryBackground: "#FFE4E1",
      secondaryBackground: "#f5f5dc",
      buttonPrimaryBackground: "#b57170",
      buttonSecondaryBackground: "#FFF0D9",
    },
  },
  sounds: weddingSounds,
  components: {},
};

export const CORGI_THEME: GlobalGameTheme = {
  tokens: {
    ...DEFAULT_THEME.tokens,
    colours: {
      ...DEFAULT_THEME.tokens.colours,
      primaryText: "#FFFFFF",
      textAccent: "#FFE66D",

      primaryBackground: "#3F9E6D",
      secondaryBackground: "#2F7653",

      buttonPrimaryBackground: "#7EF2A7",
      buttonSecondaryBackground: "#A4FFE3",

      buttonPrimaryText: "#1A2B20",
      buttonAccent: "rgb(0 0 0 / 0.22)",
    },
  },
  sounds: {
    ...DEFAULT_THEME.sounds,
    "join-music": "/sounds/corgi/sunlit-strumming-parade.mp3",
    "join-player-joined": "/sounds/corgi/monkey_bark.mp3",
    "number-crunch-guessing-music": "/sounds/corgi/naruto_dog.mp3",
    "number-crunch-player-guessed": "/sounds/corgi/monkey_bark.mp3",
    "number-crunch-reveal-guess": "/sounds/corgi/dog_growl.mp3",
    "space-race-intro": "/sounds/corgi/dog_sms.mp3",
    "space-race-plot-course": "/sounds/corgi/dog_sms.mp3",
    "space-race-rocket-move": "/sounds/corgi/dog_bark.mp3",
    "space-race-rocket-collision": "/sounds/corgi/husky_bark.mp3",
  },
  components: {
    ...DEFAULT_THEME.components,
    JoinScreenDecoration: <CorgiJoinScreenDecoration />,
  },
};

export const FINVENGERS_THEME: GlobalGameTheme = {
  tokens: {
    ...DEFAULT_THEME.tokens,
    colours: {
      ...DEFAULT_THEME.tokens.colours,
      primaryText: "#FFFFFF",
      textAccent: "#FBA727",

      primaryBackground: "#4D8DFF",
      secondaryBackground: "#2F5FD0",

      buttonPrimaryBackground: "#6AE29A",
      buttonSecondaryBackground: "#7AFFE7",

      buttonPrimaryText: "#252525",
      buttonAccent: "rgb(0 0 0 / 0.25)",
    },
  },
  sounds: {
    ...DEFAULT_THEME.sounds,
    "join-music": "/sounds/finvengers/paperboy_arcade.mp3",
    "join-player-joined": "/sounds/default/jaws_opening_notes.mp3",
  },
  components: {
    ...DEFAULT_THEME.components,
    JoinScreenDecoration: <FinvengersJoinScreenDecoration />,
  },
};

export const HALLOWEEN_THEME: GlobalGameTheme = {
  tokens: {
    ...DEFAULT_THEME.tokens,
    colours: {
      ...DEFAULT_THEME.tokens.colours,
      primaryText: "#F5F0E6",
      textAccent: "#FF7518",

      primaryBackground: "#3B1F4F",
      secondaryBackground: "#24122F",

      buttonPrimaryBackground: "#FF7518",
      buttonSecondaryBackground: "#B8F26B",

      buttonPrimaryText: "#1A0F1F",
      buttonAccent: "rgb(0 0 0 / 0.3)",
    },
  },
  sounds: {
    ...DEFAULT_THEME.sounds,
    "join-music": "/sounds/halloween/ghostly.mp3",
    "join-player-joined": "/sounds/halloween/screme.mp3",
    "gas-background-music": "/sounds/music/pop_goes_the_weasal.mp3",
  },
  components: {
    ...DEFAULT_THEME.components,
    JoinScreenDecoration: <HalloweeenJoinScreenDecoration />,
  },
};

export default DEFAULT_THEME;
