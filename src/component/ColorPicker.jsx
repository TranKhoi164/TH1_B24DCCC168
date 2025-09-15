import React, { useState } from 'react'
import BoxColor from './helper/BoxColor'

function ColorPicker() {
  const [color, setColor] = useState('')

  return (
    <div>
      <h2>Bài 2</h2>
      <div>
        <button onClick={() => setColor('red')}>Đỏ</button>
        <button onClick={() => setColor('blue')}>Xanh</button>
        <button onClick={() => setColor('yellow')}>Vàng</button>
      </div>
      <BoxColor color={color} />
    </div>
  )
}

export default ColorPicker