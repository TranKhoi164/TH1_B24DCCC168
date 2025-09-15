import React, { useState } from 'react'

function TodoList() { 
  const [val, setVal] = useState('')
  const [arr, setArr] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!val) {
      alert('Input is empty ')
      return
    }
    setArr([...arr, val])
    setVal('')
  }

  const handleDel = (e) => {
    const list = arr.filter(i => i != e)
    setArr(list)  
  }

  return (
    <div>
      <h2>Bài 1</h2>
      <input type="text" value={val} onChange={(e) => setVal(e.target.value)} />
      <button onClick={handleSubmit}>Thêm</button>
      <ul>
        {arr.map(e => {
          return <li>{e} <button onClick={() => {handleDel(e)}}>Xóa</button> </li>
        })}
      </ul>
    </div>
  )
}

export default TodoList