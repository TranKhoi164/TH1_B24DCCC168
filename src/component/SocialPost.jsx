import React from 'react'
import Post from './helper/Post'

function SocialPost() {
  return (
    <div>
      <h2>Bài 4</h2>
      <Post question={'Học ReactJS có khó không?'} />
      <Post question={'Props và State là gì?'} />
      <Post question={'Lập trình web có vui không?'} />
    </div>
  )
}

export default SocialPost