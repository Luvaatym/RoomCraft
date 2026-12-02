import { useState } from 'react'

function App() {
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')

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

      <button>Создать комнату</button>
    </div>
  )
}

export default App