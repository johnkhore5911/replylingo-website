// Real ReplyLingo app screenshots (sources in scripts/assets/app-screenshots,
// optimised by `npm run images:optimize`). Width/height are the real pixel
// size of each file so the browser reserves the right space (no layout shift).
// If you replace the sources with larger screenshots and re-run the script,
// update width/height here to match (the script prints nothing about size —
// check the .webp in public/app-screenshots).
export const APP_SCREEN = {
  translate: { src: "/app-screenshots/translate-screen.webp", width: 221, height: 479 },
  record: { src: "/app-screenshots/record-screen.webp", width: 221, height: 479 },
  history: { src: "/app-screenshots/history-screen.webp", width: 221, height: 479 },
} as const;
