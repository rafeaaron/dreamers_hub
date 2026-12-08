import localFont from "next/font/local";

// SF Pro Display and SF Mono are loaded from the local font files in styles/fonts.
// Their CSS variables are mapped to --font-sans and --font-mono in styles/tokens.css.

export const sfPro = localFont({
  variable: "--font-sf-pro",
  display: "swap",
  src: [
    { path: "../styles/fonts/SF-Pro-Display-Regular.otf", weight: "400", style: "normal" },
    { path: "../styles/fonts/SF-Pro-Display-Medium.otf", weight: "500", style: "normal" },
    { path: "../styles/fonts/SF-Pro-Display-Semibold.otf", weight: "600", style: "normal" },
    { path: "../styles/fonts/SF-Pro-Display-Bold.otf", weight: "700", style: "normal" },
  ],
});

export const sfMono = localFont({
  variable: "--font-sf-mono",
  display: "swap",
  src: [
    { path: "../styles/fonts/SFMono-Regular.otf", weight: "400", style: "normal" },
    { path: "../styles/fonts/SFMono-Medium.otf", weight: "500", style: "normal" },
    { path: "../styles/fonts/SFMono-Semibold.otf", weight: "600", style: "normal" },
    { path: "../styles/fonts/SFMono-Bold.otf", weight: "700", style: "normal" },
  ],
});
