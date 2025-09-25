import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Header from "./Components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import Product from "./Components/Product";
import ProductListing from "./Components/ProductListing";
import Footer from "./Components/Footer";
import { BrowserRouter, Route, Routes } from "react-router";
import About from "./Components/About";
import Home from "./Components/Home";
import ProductDetails from "./Components/ProductDetails";
import RootLayout from "./Components/RootLayout";
import ViewCart from "./Components/ViewCart";

createRoot(document.getElementById("root")).render(
  <>
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
          <Route
            path="/product-listings/:id?/:slug2?"
            element={<ProductListing />}
          />
          <Route path="/product-details/:id" element={<ProductDetails />} />
          <Route path="/view-carts" element={<ViewCart />} />
        </Route>

         <Route path='admin-panel' element={<RootLayout />}>

          <Route path='categories' >
            <Route path='add' element={<Home />} />
            <Route path='view' element={<Home />} />
            <Route path='edit' element={<Home />} />
            <Route path='details' element={<Home />} />
          </Route>

          <Route path='products'>
            <Route path='add' element={<Home />} />
            <Route path='view' element={<Home />} />
            <Route path='edit' element={<Home />} />
            <Route path='details' element={<Home />} />
          </Route>

        
        </Route>  
      </Routes>
    </BrowserRouter>
  </>
);
