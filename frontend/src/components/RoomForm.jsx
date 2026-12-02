import { useState } from "react";

export default function RoomForm({ onCreate }) {
  const [name, setName] = useState("");
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const parsedWidth = Number(width);
    const parsedLength = Number(length);
    if (!name.trim()) return setError("Введите название комнаты");
    if (
      !width ||
      !length ||
      !Number.isFinite(parsedWidth) ||
      !Number.isFinite(parsedLength) ||
      parsedWidth < 1 ||
      parsedWidth > 10 ||
      parsedLength < 1 ||
      parsedLength > 10
    )
      return setError("Ширина и длина должны быть от 1 до 10 метров");
    onCreate({ name: name.trim(), width: parsedWidth, length: parsedLength });
  }

  return (
    <div className="empty-state">
      <div className="form-card">
        <h1>Новая комната</h1>
        <p className="form-description">
          Укажите размеры в метрах. Мебель можно будет добавить после создания
          комнаты.
        </p>
        <form onSubmit={handleSubmit}>
          <label>
            Название комнаты
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Например, гостиная"
              maxLength="40"
            />
          </label>
          <div className="dimension-fields">
            <label>
              Ширина, м
              <input
                type="number"
                min="1"
                max="10"
                step="0.1"
                value={width}
                onChange={(event) => setWidth(event.target.value)}
                placeholder="4"
              />
            </label>
            <label>
              Длина, м
              <input
                type="number"
                min="1"
                max="10"
                step="0.1"
                value={length}
                onChange={(event) => setLength(event.target.value)}
                placeholder="5"
              />
            </label>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="primary-button" type="submit">
            Создать комнату
          </button>
        </form>
      </div>
    </div>
  );
}
