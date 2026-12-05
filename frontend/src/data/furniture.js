import catalog from "../../public/assets/furniture/catalog.json";

const assetDirectory = `${import.meta.env.BASE_URL}assets/furniture/`;

export const furniture = catalog.map(({ id, name, widthCm, depthCm, file }) => ({
  id,
  name,
  width: widthCm / 100,
  length: depthCm / 100,
  imageUrl: `${assetDirectory}${file}`,
}));
