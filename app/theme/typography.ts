// TODO: write documentation about fonts and typography along with guides on how to add custom fonts in own
// markdown file and add links from here


import {
  RobotoMono_300Light as robotoMonoLight,
  RobotoMono_400Regular as robotoMonoRegular,
  RobotoMono_500Medium as robotoMonoMedium,
  RobotoMono_700Bold as robotoMonoBold,
} from "@expo-google-fonts/roboto-mono"

export const customFontsToLoad = {
  "RobotoMono-Light": robotoMonoLight,
  "RobotoMono-Regular": robotoMonoRegular,
  "RobotoMono-Medium": robotoMonoMedium,
  "RobotoMono-Bold": robotoMonoBold,
}

const fonts = {
  robotoMono: {
    // Cross-platform Google font.
    light: "RobotoMono-Light",
    normal: "RobotoMono-Regular",
    medium: "RobotoMono-Medium",
    semiBold: "RobotoMono-Medium", // Using medium as semiBold
    bold: "RobotoMono-Bold",
  },
}

export const typography = {
  /**
   * The fonts are available to use, but prefer using the semantic name.
   */
  fonts,
  /**
   * The primary font. Used in most places.
   */
  primary: fonts.robotoMono,
  /**
   * An alternate font used for perhaps titles and stuff.
   */
  secondary: fonts.robotoMono,
  /**
   * Lets get fancy with a monospace font!
   */
  code: fonts.robotoMono,
}



