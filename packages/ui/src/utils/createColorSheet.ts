export function createColorStyleSheet(baseColor: string) {
  const shades = {
    100: `${baseColor}1A`,
    200: `${baseColor}33`,
    300: `${baseColor}4D`,
    400: `${baseColor}66`,
    500: `${baseColor}`,
    600: `${baseColor}B3`,
    700: `${baseColor}CC`,
    800: `${baseColor}E6`,
    900: `${baseColor}FF`,
  };

  const css = `
    :root {
      ${Object.entries(shades)
        .map(([k, v]) => `--color-theme-primary-${k}: ${v};`)
        .join("\n")}
    }
  `;

  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  return sheet;
}
