import React from 'react'

function BoxColor({color}) {
  const style = {
    width: '100px',
    height: '100px',
    marginTop: '20px',
    border: '1px solid black',
    backgroundColor: color
  }
  return (
    <div style={style}>

    </div>
  )
}

export default BoxColor