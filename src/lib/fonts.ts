import { staticFile } from "remotion";

const fontFaces = [
  { weight: "300", file: "Satoshi-Light.woff2" },
  { weight: "400", file: "Satoshi-Regular.woff2" },
  { weight: "500", file: "Satoshi-Medium.woff2" },
  { weight: "700", file: "Satoshi-Bold.woff2" },
  { weight: "900", file: "Satoshi-Black.woff2" },
];

let fontsLoaded = false;

export const loadSatoshiFonts = () => {
  if (fontsLoaded) return;
  fontsLoaded = true;

  for (const { weight, file } of fontFaces) {
    const font = new FontFace("Satoshi", `url('${staticFile(`fonts/${file}`)}')`, {
      weight,
      style: "normal",
    });
    font.load().then(() => {
      document.fonts.add(font);
    });
  }
};
