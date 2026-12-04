import localFont from "next/font/local";

// Self-hosted (latin, variable) copies of the Google Fonts files. Using
// next/font/local instead of next/font/google means the build never has to
// download fonts from fonts.gstatic.com — on Vercel a failed download broke the
// Turbopack build with "Can't resolve '@vercel/turbopack-next/internal/font/google/font'".

export const inter = localFont({
  src: "../assets/fonts/Inter-Variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

export const playfairDisplay = localFont({
  src: "../assets/fonts/PlayfairDisplay-Variable.woff2",
  weight: "400 900",
  style: "normal",
  display: "swap",
  variable: "--font-playfair",
  adjustFontFallback: "Times New Roman",
});

export const cormorantGaramond = localFont({
  src: [
    { path: "../assets/fonts/CormorantGaramond-Variable.woff2", weight: "300 700", style: "normal" },
    { path: "../assets/fonts/CormorantGaramond-Variable-Italic.woff2", weight: "300 700", style: "italic" },
  ],
  display: "swap",
  variable: "--font-cormorant",
  adjustFontFallback: "Times New Roman",
});
