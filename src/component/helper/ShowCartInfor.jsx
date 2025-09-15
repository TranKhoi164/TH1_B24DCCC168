import React from 'react'

function ShowCartInfor({productList, totalPrice}) {
  return (
    <div>
      <ul>
        {productList.map(e => <li>
          {e}
        </li>)}
      </ul>
      Tổng tiền: {totalPrice}đ
    </div>
  )
}

export default ShowCartInfor