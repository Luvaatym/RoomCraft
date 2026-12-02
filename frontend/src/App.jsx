import { useState } from 'react'

function App() {
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [roomWidth, setRoomWidth] = useState(0)
  const [roomHeight, setRoomHeight] = useState(0)
  const [error, setError] = useState('')

  const MAX_ROOM_SIZE = 500

  const getScale = () => {
    if (!roomWidth || !roomHeight) return 1

    return Math.min(
      MAX_ROOM_SIZE / roomWidth,
      MAX_ROOM_SIZE / roomHeight
    )
  }

  const scale = getScale()
const createRoom = () => {
  const newWidth = Number(width)
  const newHeight = Number(height)

  if (!width || !height) {
    setError('Введите ширину и длину комнаты')
    return
  }

  if (newWidth < 1 || newWidth > 10 || newHeight < 1 || newHeight > 10) {
    setError('Размеры комнаты должны быть от 1 до 10 метров')
    return
  }

  setError('')
  setRoomWidth(newWidth)
  setRoomHeight(newHeight)
}

  return (
    <div>
      <h1>RoomCraft</h1>

      <div>
        <label>
          Ширина комнаты:
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
          />
        </label>

        <label>
          Длина комнаты:
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </label>

        <button onClick={createRoom}>
          Создать комнату
        </button>
        {error && (
  <p style={{ marginTop: '10px' }}>
    {error}
  </p>
)}
      </div>

      <div
        style={{
          display: 'flex',
          gap: '30px',
          marginTop: '30px',
        }}
      >
        <div>
          <h2>Каталог мебели</h2>

          <p>Кровать</p>
          <p>Стол</p>
          <p>Шкаф</p>
          <p>Диван</p>
        </div>

        <div>
          <h2>Комната</h2>

          {roomWidth > 0 && roomHeight > 0 && (
            <div
              style={{
                width: `${roomWidth * scale}px`,
                height: `${roomHeight * scale}px`,
                border: '2px solid black',
              }}
            />
          )}

          <div style={{ marginTop: '20px' }}>
            <button>
              Удалить объект
            </button>

            <button style={{ marginLeft: '10px' }}>
              Проверить планировку
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App