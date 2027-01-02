import path from "node:path";
import sharp from "sharp";

// Dimensions réelles des images de `public/`, lues à la construction (getStaticProps).
// Elles réservent la hauteur de chaque image avant son chargement : sans elles, la galerie
// bouge pendant le défilement. L'orientation EXIF est appliquée, comme à l'affichage.
// Une image illisible est simplement absente du résultat.
export async function getImageDimensions(publicPaths) {
  const entries = await Promise.all(
    publicPaths.map(async (img) => {
      try {
        const file = path.join(process.cwd(), "public", img);
        const { width, height, orientation } = await sharp(file).metadata();
        if (!width || !height) return null;
        return orientation >= 5
          ? [img, { width: height, height: width }]
          : [img, { width, height }];
      } catch {
        return null;
      }
    }),
  );
  return Object.fromEntries(entries.filter(Boolean));
}
