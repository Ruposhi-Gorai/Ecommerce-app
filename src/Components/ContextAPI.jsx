import React, { createContext, useState } from "react";
import { toast } from "react-toastify";

  const Context = createContext();


export default function ContextAPI({children}) {


  const cartData = JSON.parse(localStorage.getItem("cartItems"));
  const [cartItem, setCartItem] = useState(cartData ?? []);
  
  const [isLogin, setIsLogin]= useState(false)

    const AddtoCart = (productDetail) => {
    console.log(cartItem);
    
    const checkData = cartItem.filter((v, i) => {
      if (v.id == productDetail.id) {
        return v;
      }
    });
    // console.log(checkData);

    if (checkData.length > 0) {
      const finalData = cartItem.map((v, i) => {
        if (v.id == productDetail.id) {
          v.quantity++;
          return v;
        } else {
          return v;
        }
      });
      setCartItem(finalData);
      localStorage.setItem("cartItems", JSON.stringify(finalData));
      toast.success("Update cart succussfully !");
    } else {
      const data = {
        id: productDetail.id,
        name: productDetail.name,
        image: productDetail.image,
        price: productDetail.price,
        quantity: 1,
        description: productDetail.description,
      };

      const finalData = [data, ...cartItem];
      setCartItem(finalData);
      localStorage.setItem("cartItems", JSON.stringify(finalData));
      toast.success("Add to cart succussfully !");
    }
  };


      const data = {cartItem, setCartItem, isLogin, AddtoCart}


  return (
    <>
      <Context.Provider value={ data }>
        {children}
        </Context.Provider>
    </>
  );
}

export {Context}