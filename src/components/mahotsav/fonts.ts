import localFont from "next/font/local";

// Body font of the Mahotsav page. (Its display font, Cormorant Garamond, is
// already loaded site-wide as --font-cormorant.) Self-hosted so the build does
// not depend on downloading from Google Fonts — see src/app/fonts.ts.
export const plusJakarta = localFont({
  src: "../../assets/fonts/PlusJakartaSans-Variable.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-plus-jakarta",
});
