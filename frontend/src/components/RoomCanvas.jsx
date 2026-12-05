import { useRef } from "react";
import { furniture } from "../data/furniture";
import FurnitureIllustration from "./FurnitureIllustration";

export default function RoomCanvas({
  room,
  items,
  selectedId,
  onSelect,
  onMove,
  onAdd,
  onRotate,
  onDelete,
  onCheck,
  message,
}) {
  const roomRef = useRef(null);
  const dragRef = useRef(null);
  const scale = Math.min(72, 560 / Math.max(room.width, room.length));

  function getPosition(event) {
    const rect = roomRef.current.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left - roomRef.current.clientLeft) / scale,
      y: (event.clientY - rect.top - roomRef.current.clientTop) / scale,
    };
  }

  function handleDrop(event) {
    event.preventDefault();
    const typeId = event.dataTransfer.getData("text/plain");
    const type = furniture.find((entry) => entry.id === typeId);
    if (!type) return;
    const position = getPosition(event);
    onAdd(typeId, {
      x: position.x - type.width / 2,
      y: position.y - type.length / 2,
    });
  }

  function startMove(event, item) {
    if (event.button !== 0) return;
    event.preventDefault();
    const position = getPosition(event);
    dragRef.current = {
      id: item.id,
      offsetX: position.x - item.x,
      offsetY: position.y - item.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    onSelect(item.id);
  }

  function move(event, item, type) {
    const drag = dragRef.current;
    if (!drag || drag.id !== item.id) return;
    const position = getPosition(event);
    const width = item.rotation % 180 ? type.length : type.width;
    const length = item.rotation % 180 ? type.width : type.length;
    const x = Math.max(
      0,
      Math.min(position.x - drag.offsetX, room.width - width),
    );
    const y = Math.max(
      0,
      Math.min(position.y - drag.offsetY, room.length - length),
    );
    onMove(item.id, x, y);
  }

  return (
    <div className="room-screen">
      <div className="room-heading">
        <h1>{room.name}</h1>
      </div>
      <div className="room-tools">
        <span>
          {selectedId
            ? "Предмет выбран — перемещайте его мышью"
            : "Выберите мебель на плане"}
        </span>
        <div className="tool-actions">
          <button
            type="button"
            onClick={onRotate}
            disabled={!selectedId}
            aria-label="Повернуть выбранный предмет"
          >
            ↻ <span>Повернуть</span>
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={!selectedId}
            aria-label="Удалить выбранный предмет"
          >
            ✕ <span>Удалить</span>
          </button>
          <button
  type="button"
  onClick={onCheck}
  aria-label="Проверить планировку"
>
  ✓ <span>Проверить планировку</span>
</button>
        </div>
      </div>
      {message && (
        <p className="canvas-message" role="alert">
          {message}
        </p>
      )}
      <div className="room-stage">
        <div className="room-wrap">
          <span className="dimension-label top-label">{room.width} м</span>
          <span className="dimension-label side-label">{room.length} м</span>
          <div
            ref={roomRef}
            className="room-floor"
            style={{ width: room.width * scale, height: room.length * scale }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleDrop}
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) onSelect(null);
            }}
          >
            {items.map((item) => {
              const type = furniture.find((entry) => entry.id === item.typeId);
              if (!type) return null;
              const rotated = item.rotation % 180 !== 0;
              const width = (rotated ? type.length : type.width) * scale;
              const height = (rotated ? type.width : type.length) * scale;
              const baseWidth = type.width * scale;
              const baseHeight = type.length * scale;
              return (
                <div
                  key={item.id}
                  className={`placed-item${selectedId === item.id ? " selected" : ""}`}
                  style={{
                    left: item.x * scale,
                    top: item.y * scale,
                    width,
                    height,
                  }}
                  onPointerDown={(event) => startMove(event, item)}
                  onPointerMove={(event) => move(event, item, type)}
                  onPointerUp={() => {
                    dragRef.current = null;
                  }}
                  onPointerCancel={() => {
                    dragRef.current = null;
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${type.name}, выбрать`}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(item.id);
                    }
                  }}
                >
                  <span
                    className="placed-art"
                    style={{
                      width: baseWidth,
                      height: baseHeight,
                      left: (width - baseWidth) / 2,
                      top: (height - baseHeight) / 2,
                      transform: `rotate(${item.rotation}deg)`,
                    }}
                  >
                    <FurnitureIllustration type={type} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
