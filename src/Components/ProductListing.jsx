import React, { use, useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { toast } from "react-toastify";
import axios from "axios";
import SkeletonCard from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import LoadingEffect from "./LoadingEffect";
import ResponsivePagination from "react-responsive-pagination";
import 'react-responsive-pagination/themes/classic.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';


export default function ProductListing() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [filterCategories, setFilterCategories] = useState([]);
  const [filterBrands, setFilterBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [sorting , setSorting] = useState('')

 

  useEffect(() => {
    axios
      .get("https://wscubetech.co/ecommerce-api/products.php", {
        params: {
          page: currentPage,
          limit: 9,
          sorting: sorting,
          categories: filterCategories.toString(),
          brands: filterBrands.toString(),
          price_from: priceFrom,
          price_to: priceTo,
        },
      })
      .then((res) => {
        setProducts(res.data.data);
        setTotalPages(res.data.total_pages)
        console.log(res.data);
        
      })
      .catch(() => {
        toast.error("something went wrong", {});
      });
  }, [filterCategories, filterBrands, priceFrom, sorting, currentPage, totalPages]);

  useEffect(() => {
    axios
      .get("https://wscubetech.co/ecommerce-api/categories.php")
      .then((result) => {
        setCategories(result.data.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("something went wrong", {});
      });
  }, []);
  useEffect(() => {
    axios
      .get("https://wscubetech.co/ecommerce-api/brands.php")
      .then((result) => {
        setBrands(result.data.data);
        setLoading(false);
        // console.log(filterBrands);
      })
      .catch(() => {
        toast.error("something went wrong", {});
      });
  }, []);

  const filterCategory = (slug) => {
    const data = filterCategories.includes(slug)
      ? filterCategories.filter((v) => v !== slug) // remove if exists
      : [...filterCategories, slug]; // add if not exists
    setFilterCategories(data);
    console.log(data);
  };

  const filterBrand = (slug) => {
    const data = filterBrands.includes(slug)
      ? filterBrands.filter((v) => v !== slug) // remove if exists
      : [...filterBrands, slug]; // add if not exists
    setFilterBrands(data);
  };

  const priceFilter = (from, to) => {
    setPriceFrom(from);
    setPriceTo(to);
  };

  const filterSorting = (sort) =>{
    setSorting(sort)
   
  }


  return (
    <>
      <div className="overlay d-none"> </div>
      <div className="search-section my-5">
        <div className="container-fluid container-xl mb-5">
          <div className="row main-content ml-md-0">
            <div className="sidebar col-md-3 px-0">
              <h1 className="border-bottom filter-header d-flex d-md-none p-3 mb-0 align-items-center">
                <span className="mr-2 filter-close-btn">X</span>
                Filters
                <span className="ml-auto text-uppercase">Reset Filters</span>
              </h1>
              <div className="sidebar__inner ">
                <div className="filter-body">
                  <div>
                    <h2 className="border-bottom filter-title p-2">
                      All Categtories
                    </h2>
                    <div className="mb-30 mt-3 overflow-scroll filter-options" style={{height: '380px'}}>
                      {loading
                        ? Array(15)
                            .fill(0)
                            .map((_, i) => (
                              <li
                                key={i}
                                className="list-group-item placeholder-glow my-3  rounded-1"
                              >
                                <span className="placeholder col-8 rounded-2 my-1"></span>
                              </li>
                            ))
                        : categories.map((v, i) => {
                            return (
                              <div
                                className="custom-control custom-checkbox mb-3"
                                key={i}
                              >
                                <input
                                  type="checkbox"
                                  className="custom-control-input me-2"
                                  id={v.id}
                                  onClick={() => filterCategory(v.slug)}
                                />
                                <label
                                  className="custom-control-label"
                                  for={v.id}
                                >
                                  {v.name}
                                </label>
                              </div>
                            );
                          })}
                    </div>
                    {/* <!--seating option end--> */}
                    <h2 className="font-xbold body-font  border-bottom filter-title">
                      All Brands
                    </h2>
                    <div className="mb-3 filter-options overflow-scroll" id="cusine-options" style={{height: '380px'}}>
                      {brands.map((v, i) => {
                        return (
                          <div
                            className="custom-control custom-checkbox mb-3"
                            key={i}
                          >
                            <input
                              type="radio"
                              className="custom-control-input me-2"
                              name="brands"
                              id={v.slug}
                              onClick={() => filterBrand(v.slug)}
                            />
                            <label
                              className="custom-control-label"
                              for={v.slug}
                            >
                              {v.name}
                            </label>
                          </div>
                        );
                      })}
                    </div>
                    <h2 className="border-bottom filter-title">All Prices</h2>
                    <div className="mb-3 filter-options" id="services-options">
                      <div className="custom-control custom-checkbox mb-3">
                        <input
                          type="radio"
                          className="custom-control-input  me-2"
                          id="Breakfast"
                          name="price"
                          onClick={() => priceFilter(0, 250)}
                        />
                        <label className="custom-control-label" for="Breakfast">
                          Rs.0 - Rs.250
                        </label>
                      </div>
                      <div className="custom-control custom-checkbox mb-3">
                        <input
                          type="radio"
                          className="custom-control-input me-2"
                          id="Lunch"
                          name="price"
                          onClick={() => priceFilter(251, 500)}
                        />
                        <label className="custom-control-label" for="Lunch">
                          Rs.251 - Rs.500
                        </label>
                      </div>
                      <div className="custom-control custom-checkbox mb-3">
                        <input
                          type="radio"
                          className="custom-control-input me-2"
                          id="Donner"
                          name="price"
                          onClick={() => priceFilter(501, 999)}
                        />
                        <label className="custom-control-label" for="Donner">
                          Rs.501 - Rs.999
                        </label>
                      </div>
                      <div className="custom-control custom-checkbox mb-3">
                        <input
                          type="radio"
                          className="custom-control-input me-2"
                          id="Cafe"
                          name="price"
                          onClick={() => priceFilter(1000, "")}
                        />
                        <label className="custom-control-label" for="Cafe">
                          Rs.1000 and above
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content col-md-9">
              <div className="d-flex justify-content-between border-bottom align-items-center">
                <h2 className="title">Products</h2>
                <div className="filters-actions">
                  <div>
                    <button className="btn filter-btn d-md-none">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-2"
                        height="24px"
                        viewBox="0 0 24 24"
                        width="24px"
                        fill="#000000"
                      >
                        <path d="M0 0h24v24H0V0z" fill="none" />
                        <path d="M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z" />
                      </svg>
                      Filter
                    </button>
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="dropdown position-relative sort-drop">
                      
                      <div className ="btn-group">
                        <button
                          type="button"
                          className ="btn btn-secondary dropdown-toggle"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                         Sorting By
                        </button>
                        <ul className ="dropdown-menu dropdown-menu-end" >
                          <li>
                            <button className ="dropdown-item" type="button" onClick={() => filterSorting(1)}>
                              ASC by Name (A_Z)
                            </button>
                          </li>
                          <li>
                            <button className ="dropdown-item" type="button">
                              DSC by Name (Z-A)
                            </button>
                          </li>
                               <li>
                            <button className ="dropdown-item" type="button" onClick={() => filterSorting(2)}>
                              ASC by Price (Low to High)
                            </button>
                          </li>
                          <li>
                            <button className ="dropdown-item" type="button"onClick={() => filterSorting(3)}>
                              DSC by Price (High to Low)
                            </button>
                          </li>
                          <li>
                            <button className ="dropdown-item" type="button" onClick={() => filterSorting(4)}>
                              Something else here
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
              <div className="row row-grid flex row-gap-3 mt-3 justify-content-center">
                {loading
                  ? Array(15)
                      .fill(0)
                      .map((_, i) => <LoadingEffect key={i} type="2" />)
                  : products.map((v, i) => {
                      return <ProductCard key={i} items={v} type="2" />;
                    })}
              </div>
            </div>
          </div>
        </div>
        <ResponsivePagination
          current={currentPage}
          total={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
}
