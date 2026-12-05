import { useState } from "react";
import Header from "./components/Header";
import CatalogSidebar from "./components/CatalogSidebar";
import RoomForm from "./components/RoomForm";
import RoomCanvas from "./components/RoomCanvas";
import { furniture } from "./data/furniture";
import "./App.css";

function App() {
  const [room, setRoom] = useState(null);
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState("");

  function addFurniture(typeId, position) {
    if (!room) return;
    const type = furniture.find((entry) => entry.id === typeId);
    if (!type) return;
    if (type.width > room.width || type.length > room.length)
      return setMessage(`${type.name} не помещается в комнате`);

    const id = crypto.randomUUID();
    const x = Math.max(
      0,
      Math.min(
        position?.x ?? (room.width - type.width) / 2,
        room.width - type.width,
      ),
    );
    const y = Math.max(
      0,
      Math.min(
        position?.y ?? (room.length - type.length) / 2,
        room.length - type.length,
      ),
    );
    setItems((current) => [...current, { id, typeId, x, y, rotation: 0 }]);
    setSelectedId(id);
    setMessage("");
  }
function getItemSize(item) {
  const type = furniture.find((entry) => entry.id === item.typeId);

  if (!type) return null;

  const rotated = item.rotation % 180 !== 0;

  return {
    width: rotated ? type.length : type.width,
    length: rotated ? type.width : type.length,
    name: type.name,
  };
}

function checkLayout() {
  const collisions = [];

  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const first = items[i];
      const second = items[j];

      const firstSize = getItemSize(first);
      const secondSize = getItemSize(second);

      if (!firstSize || !secondSize) continue;

      const intersects =
        first.x < second.x + secondSize.width &&
        first.x + firstSize.width > second.x &&
        first.y < second.y + secondSize.length &&
        first.y + firstSize.length > second.y;

      if (intersects) {
        collisions.push(`${firstSize.name} и ${secondSize.name}`);
      }
    }
  }

  if (collisions.length === 0) {
    setMessage("Проблем не обнаружено");
  } else {
    setMessage(`Обнаружено пересечение: ${collisions.join(", ")}`);
  }
}
  function rotateSelected() {function getItemSize(item) {
  const type = furniture.find((entry) => entry.id === item.typeId);

  if (!type) {
    return null;
  }

  const rotated = item.rotation % 180 !== 0;

  return {
    width: rotated ? type.length : type.width,
    length: rotated ? type.width : type.length,
    name: type.name,
  };
}

function checkLayout() {
  const collisions = [];

  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const first = items[i];
      const second = items[j];

      const firstSize = getItemSize(first);
      const secondSize = getItemSize(second);

      if (!firstSize || !secondSize) continue;

      const intersects =
        first.x < second.x + secondSize.width &&
        first.x + firstSize.width > second.x &&
        first.y < second.y + secondSize.length &&
        first.y + firstSize.length > second.y;

      if (intersects) {
        collisions.push(`${firstSize.name} и ${secondSize.name}`);
      }
    }
  }

  if (collisions.length === 0) {
    setMessage("Проблем не обнаружено");
  } else {
    setMessage(`Обнаружено пересечение: ${collisions.join(", ")}`);
  }
}
    const item = items.find((entry) => entry.id === selectedId);
    const type = furniture.find((entry) => entry.id === item?.typeId);
    if (!item || !type) return;
    const rotation = (item.rotation + 90) % 360;
    const width = rotation % 180 ? type.length : type.width;
    const length = rotation % 180 ? type.width : type.length;
    if (width > room.width || length > room.length)
      return setMessage("После поворота предмет не помещается в комнате");
    setItems((current) =>
      current.map((entry) =>
        entry.id === selectedId
          ? {
              ...entry,
              rotation,
              x: Math.min(entry.x, room.width - width),
              y: Math.min(entry.y, room.length - length),
            }
          : entry,
      ),
    );
    setMessage("");
  }

  function deleteSelected() {
    setItems((current) => current.filter((entry) => entry.id !== selectedId));
    setSelectedId(null);
  }

  function newRoom() {
    setRoom(null);
    setItems([]);
    setSelectedId(null);
    setMessage("");
  }

  return (
    <div className="app-shell">
      <Header hasRoom={Boolean(room)} onNewRoom={newRoom} />
      <div className="app-layout">
        <CatalogSidebar disabled={!room} onAdd={addFurniture} />
        <main className="workspace">
          {room ? (
            <RoomCanvas
              room={room}
              items={items}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onCheck={checkLayout}
              onMove={(id, x, y) =>
                setItems((current) =>
                  current.map((item) =>
                    item.id === id ? { ...item, x, y } : item,
                  ),
                )
              }
              onAdd={addFurniture}
              onRotate={rotateSelected}
              onDelete={deleteSelected}
              message={message}
            />
          ) : (
            <RoomForm
              onCreate={(nextRoom) => {
                setRoom(nextRoom);
                setMessage("");
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
