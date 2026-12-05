export default function FurnitureIllustration({ type }) {
  return (
    <img
      className="furniture-art"
      src={type.imageUrl}
      alt=""
      draggable={false}
    />
  );
}
