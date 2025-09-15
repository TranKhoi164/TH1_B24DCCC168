import React, { useState } from 'react'

function Post({ question }) {
  const boxSyle = {
    border: '1px solid black',
    width: '100vw',
    height: '90px',
    display: 'flex',
    alignItem: 'center',
    marginBottom: '10px'
  }
  const [like, setLike] = useState(0)
  const [dislike, setDislike] = useState(0)

  return (
    <div style={boxSyle}>
      <div style={{ padding: '1rem' }}>
        <div>
          {question}
        </div>
        <div style={{marginTop: '10px'}}>
          <button onClick={() => setLike(like+1)}>👍 {like}</button>
          <button onClick={() => setDislike(dislike+1)}>👎 {dislike}</button>
        </div></div>
    </div>
  )
}

export default Post