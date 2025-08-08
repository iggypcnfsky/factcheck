/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

// FACTCHECK palette
// Primary: #D62839, #BA324F
// Accent:  #175676, #4BA3C3
// Light:   #CCE6F4

const FACTCHECK = {
  redPrimary: '#D62839',
  redSecondary: '#BA324F',
  blueDeep: '#1E6F93',
  blueLight: '#4BA3C3',
  ice: '#CCE6F4',
};

const tintColorLight = FACTCHECK.blueDeep;
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: FACTCHECK.ice,
    tint: tintColorLight,
    icon: FACTCHECK.blueDeep,
    tabIconDefault: FACTCHECK.blueLight,
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export const Palette = FACTCHECK;
