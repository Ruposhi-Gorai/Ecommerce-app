import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import image from "../assets/images/1.jpg";
import axios from "axios";
import { LazyLoadImage } from "react-lazy-load-image-component";

export default function LoadingEffect({ type }) {
  return (
    <>
      <div className={type == 1 ? "col-md-3" : "col-md-4"}>
        <div className="card p-3" style={{height:'200px'}}>
          <div className="placeholder-glow">
            <div className="card-img-top bg-secondary placeholder rounded-1 h-100"></div>
            <h5 className="card-title mt-3">
              <span className="placeholder col-6 rounded-1"></span>
            </h5>
            <p className="card-text">
              <span className="placeholder col-4 rounded-1  "></span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
