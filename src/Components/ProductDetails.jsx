import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Header from "./Header";
import "../assets/css/style.css";
import axios from "axios";
export default function ProductDetails() {
  const params = useParams();
  const [productDetails, setProductDetails] = useState('');
  const [productImages, setProductImages] = useState([]);
  const [singleImage, setSingleImage] = useState("");

  console.log(productDetails)

  useEffect(() => {
    axios
      .get("https://wscubetech.co/ecommerce-api/productdetails.php", {
        params: {
          id: params.id,
        },
      })
      .then((res) => {
        setProductDetails(res.data.product)
        setProductImages(res.data.product.multiple_images)
        setSingleImage(res.data.product.multiple_images[0])
        // console.log(res.data.product)
      })
      .catch(() => {
        toast.error("something went wrong");
      });
  }, []);

  const changeImage = (getImage) => {
    setSingleImage(getImage);
  };
  return (
    <>
      {/* <Header/> */}
      <div class="container my-5">
        <div class="row">
          <div class="col-md-5">
            <div class="main-img">
              <img class="img-fluid" src={singleImage} />
              <div class="row my-3 previews">
                {productImages.map((v, i) => {
                  return (
                    <div class="col-md-3" onMouseOver={() => changeImage(v)}>
                      <img class="w-100" src={v} alt="Sale" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div class="col-md-7">
            <div class="main-description px-2">
              <div class="category text-bold">
                Category: {productDetails.category}
              </div>
              <div class="product-title text-bold my-3">
                {productDetails.name}
              </div>

              <div class="price-area my-4">
                <p class="old-price mb-1">
                  <del>$100</del>{" "}
                  <span class="old-price-discount text-danger">
                    ({productDetails.discount_percentage}%)
                  </span>
                </p>
                <p class="new-price text-bold mb-1">${productDetails.price}</p>
                <p class="text-secondary mb-1">
                  (Additional tax may apply on checkout)
                </p>
              </div>

              <div class="buttons d-flex my-5">
                <div class="block">
                  <a href="#" class="shadow btn custom-btn ">
                    Wishlist
                  </a>
                </div>
                <div class="block">
                  <button class="shadow btn custom-btn">Add to cart</button>
                </div>

                <div class="block quantity">
                  <input
                    type="number"
                    class="form-control"
                    id="cart_quantity"
                    value="1"
                    min="0"
                    max="5"
                    placeholder="Enter email"
                    name="cart_quantity"
                  />
                </div>
              </div>
            </div>

            <div class="product-details my-4">
              <p class="details-title text-color mb-1">Product Details</p>
              {/* <p class="description">{productDetails.description}</p> */}
            </div>

            <div class="row questions bg-light p-3">
              <div class="col-md-1 icon">
                <i class="fa-brands fa-rocketchat questions-icon"></i>
              </div>
              <div class="col-md-11 text">
                Have a question about our products at E-Store? Feel free to
                contact our representatives via live chat or email.
              </div>
            </div>

            <div class="delivery my-4">
              <p class="font-weight-bold mb-0">
                <span>
                  <i class="fa-solid fa-truck"></i>
                </span>{" "}
                <b>Delivery done in 3 days from date of purchase</b>{" "}
              </p>
              <p class="text-secondary">
                Order now to get this product delivery
              </p>
            </div>
            <div class="delivery-options my-4">
              <p class="font-weight-bold mb-0">
                <span>
                  <i class="fa-solid fa-filter"></i>
                </span>{" "}
                <b>Delivery options</b>{" "}
              </p>
              <p class="text-secondary">View delivery options here</p>
            </div>
          </div>
        </div>
      </div>

      <div class="container similar-products my-4">
        <hr />
        <p class="display-5">Similar Products</p>

        <div class="row">
          <div class="col-md-3">
            <div class="similar-product">
              <img
                class="w-100"
                src="https://source.unsplash.com/gsKdPcIyeGg"
                alt="Preview"
              />
              <p class="title">Lovely black dress</p>
              <p class="price">$100</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="similar-product">
              <img
                class="w-100"
                src="https://source.unsplash.com/sg_gRhbYXhc"
                alt="Preview"
              />
              <p class="title">Lovely Dress with patterns</p>
              <p class="price">$85</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="similar-product">
              <img
                class="w-100"
                src="https://source.unsplash.com/gJZQcirK8aw"
                alt="Preview"
              />
              <p class="title">Lovely fashion dress</p>
              <p class="price">$200</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="similar-product">
              <img
                class="w-100"
                src="https://source.unsplash.com/qbB_Z2pXLEU"
                alt="Preview"
              />
              <p class="title">Lovely red dress</p>
              <p class="price">$120</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
