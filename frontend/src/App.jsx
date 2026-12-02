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

  function rotateSelected() {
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
