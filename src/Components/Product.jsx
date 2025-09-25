import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { toast } from "react-toastify";
import axios from "axios";

export default function Product() {
  const [products, setProducts] = useState([])

  useEffect(() =>{
  axios.get("https://dummyjson.com/products")
    .then((res) => {
      setProducts(res.data.products);
    })
    .catch(() => {
     toast.error('something went wrong',{})
    });
  },[])

  // const cartData = JSON.parse(localStorage.getItem('cartItems'))
  // const [cartItem, setCartItem] = useState( cartData ?? [])
  // console.log(cartItem)


  return (
    <>
      <div className="container-fluid">
        <div className="container">
          <div className="row row-gap-3 p-5">
            {products.map((v, i) => {
              return <ProductCard key={i}  items = {v} type='1'  />;
            })}
          </div>
        </div>
      </div>
    </>
  );
}
