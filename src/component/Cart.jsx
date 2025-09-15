import React, { useState } from 'react'
import ShowCartInfor from './helper/ShowCartInfor'

function Cart() {
  const [totalPrice, setTotalPrice] = useState(0)
  const [productList, setProductList] = useState([])

  const addToCart = (price, val) => {
    setProductList([...productList, `${val} - ${price}đ`])
    setTotalPrice(totalPrice + price)
  }

  return (
    <div>
      <h2>Bài 3</h2>
      <h3>Sản phẩm</h3>
      <div>Sách - 10000đ <button onClick={()=>addToCart(10000, 'Sách')}>Thêm vào giỏ</button></div>
      <div>Bút - 5000đ <button onClick={()=>addToCart(5000, 'Bút')}>Thêm vào giỏ</button></div>
      <div>Vở - 7000đ <button onClick={()=>addToCart(7000, 'Vở')}>Thêm vào giỏ</button></div>
      <ShowCartInfor productList={productList} totalPrice={totalPrice} />
    </div>
  )
}

export default Cart