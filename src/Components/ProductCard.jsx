import React, { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import image from "../assets/images/1.jpg";
import axios from "axios";
// import { LazyLoadImage } from "react-lazy-load-image-component";
import { Link } from "react-router";
import { toast } from "react-toastify";
import { Context } from "./ContextAPI";

export default function ProductCard({ items, type, cartItem, setCartItem }) {

  const {AddtoCart} = useContext(Context)

  return (
    <>
      <div className={type == 1 ? "col-md-3" : "col-md-4"}>
        <Card className="h-100 d-flex flex-column align-items-stretch">
          <Link to={`/product-details/${items.id}`}>
            <img
              src={items.image}
              alt={items.title}
              className="card-img-top"
              style={{ width: "100%", height: "auto" }}
            />
          </Link>

          <Card.Body className="d-flex flex-column">
            <Card.Title>{items.name}</Card.Title>
            <h4>Rs. {items.price}</h4>
            <Card.Text className="text-truncate">{items.description}</Card.Text>
            <Button variant="primary" onClick={() => AddtoCart(items)}>
              Add to Cart
            </Button>
          </Card.Body>
        </Card>
      </div>
    </>
  );
}
