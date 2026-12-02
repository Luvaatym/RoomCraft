import { furniture } from "../data/furniture";
import FurnitureIllustration from "./FurnitureIllustration";

export default function CatalogSidebar({ disabled, onAdd }) {
  return (
    <aside className="catalog">
      <div className="catalog-heading">
        <h2>Каталог мебели</h2>
      </div>
      <div className="catalog-list">
        {furniture.map((type) => (
          <button
            className="catalog-item"
            key={type.id}
            type="button"
            disabled={disabled}
            draggable={!disabled}
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", type.id)
            }
            onClick={() => onAdd(type.id)}
          >
            <span className="catalog-art">
              <FurnitureIllustration type={type} />
            </span>
            <span className="catalog-copy">
              <strong>{type.name}</strong>
              <small>
                {type.width} × {type.length} м
              </small>
            </span>
            <span className="catalog-plus">+</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
