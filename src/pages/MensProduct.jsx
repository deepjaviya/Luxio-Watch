
import React, { useEffect, useState } from "react";
import mens_page from "../assets/images/product-page-image/men-collection.png";
import ProductFilter from "../components/ProductFilter";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../redux/productSlice";
import { mockData } from "../assets/MockData";
import ProductCard from "../components/ProductCard";
import { FaFilter } from "react-icons/fa";

function MensProduct() {
  const dispatch = useDispatch();

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [tempFilters, setTempFilters] = useState([]);
  const [showFilter, setShowFilter] = useState(false); 
  const [isMobile, setIsMobile] = useState(false); 

  useEffect(() => {
    dispatch(setProducts(mockData));
  }, [dispatch]);

  const menWatches = useSelector((state) => state.product.menWatches || []);

  useEffect(() => {
    setFilteredProducts(menWatches);
  }, [menWatches]);


  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  const handleApplyFilters = () => {
    if (tempFilters.length > 0) {
      setFilteredProducts(tempFilters);
    } else {
      setFilteredProducts(menWatches);
    }
    setShowFilter(false); 
  };

  return (
    <>
      <section>
        <div className="fixed-image">
          <div className="img-1">
            <img src={mens_page} alt="Men Collection" />
          </div>

          {isMobile && (
            <div className="mobile-filter-container">
              <button
                className="mobile-filter-btn"
                onClick={() => setShowFilter(true)}
              >
                <FaFilter style={{ marginRight: "8px" }} />
                Filter
              </button>
            </div>
          )}
        </div>
      </section>

      <section>
        <div className="product-all">
          <div className={`sidebar ${showFilter || !isMobile ? "show" : ""}`}>
            {isMobile && (
              <button
                className="close-btn"
                onClick={() => setShowFilter(false)}
              >
                &times;
              </button>
            )}

            <ProductFilter
              products={menWatches}
              setFilteredProducts={isMobile ? setTempFilters : setFilteredProducts}
            />

            {/* Apply button only for mobile */}
            {isMobile && (
              <button className="apply-btn" onClick={handleApplyFilters}>
                Apply
              </button>
            )}
          </div>

          {/* Products Grid */}
          <div className="product-view">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, i) => (
                <div key={i} className="grid-item">
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <p>No products found for selected filters.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default MensProduct;
