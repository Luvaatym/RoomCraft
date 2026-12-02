import { useState } from 'react'

function App() {
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [roomWidth, setRoomWidth] = useState(0)
  const [roomHeight, setRoomHeight] = useState(0)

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
    setRoomWidth(Number(width))
    setRoomHeight(Number(height))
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
      </div>

      <div>
        <label>
          Длина комнаты:
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </label>
      </div>

      <button onClick={createRoom}>Создать комнату</button>

      {roomWidth > 0 && roomHeight > 0 && (
        <div
          style={{
            width: `${roomWidth * scale}px`,
            height: `${roomHeight * scale}px`,
            border: '2px solid black',
            marginTop: '20px',
          }}
        />
      )}
    </div>
  )
}

export default App
