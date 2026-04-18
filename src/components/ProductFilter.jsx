import React, { useState, useEffect } from "react";
import "../styles/MensProduct.css";

function ProductFilter({ products = [], setFilteredProducts }) {
  const brands = [
    "Titan",
    "Tommy Hilfiger",
    "Emporio Armani",
    "Fossil",
    "Citizen",
    "Armani Exchange",
    "Seiko",
  ];

  const prices = [
    { label: "Under ₹ 10,000", min: 0, max: 10000 },
    { label: "₹ 10,000 - ₹ 25,000", min: 10000, max: 25000 },
    { label: "₹ 25,000 - ₹ 40,000", min: 25000, max: 40000 },
    { label: "₹ 40,000 - ₹ 55,000", min: 40000, max: 55000 },
    { label: "₹ 55,000 - ₹ 70,000", min: 55000, max: 70000 },
    { label: "₹ 70,000 - ₹ 85,000", min: 70000, max: 85000 },
    { label: "₹ 85,000 - ₹ 100,000", min: 85000, max: 100000 },
    { label: "Above ₹ 100,000", min: 100000, max: Infinity },
  ];

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPrices, setSelectedPrices] = useState([]);

  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handlePriceChange = (priceLabel) => {
    setSelectedPrices((prev) =>
      prev.includes(priceLabel)
        ? prev.filter((p) => p !== priceLabel)
        : [...prev, priceLabel]
    );
  };

  const handleShowAllChange = () => {
    setSelectedBrands([]);
    setSelectedPrices([]);
  };

  useEffect(() => {
    // If no filters selected, show all products
    if (selectedBrands.length === 0 && selectedPrices.length === 0) {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter((product) => {
      const brandMatch =
        selectedBrands.length === 0 || selectedBrands.includes(product.brand);

      const priceMatch =
        selectedPrices.length === 0 ||
        selectedPrices.some((priceLabel) => {
          const range = prices.find((p) => p.label === priceLabel);
          return product.price >= range.min && product.price <= range.max;
        });

      return brandMatch && priceMatch;
    });

    setFilteredProducts(filtered);
  }, [selectedBrands, selectedPrices, products]);

  return (
    <>
      <div className="product-store">
        <div className="product-filter">
          <h2>Brands</h2>
          <ul>
            {brands.map((brand, i) => (
              <li key={i}>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                />
                <label>{brand}</label>
              </li>
            ))}
          </ul>
        </div>

        <div className="product-filter">
          <h2>Price</h2>
          <ul>
            {prices.map((price, i) => (
              <li key={i}>
                <input
                  type="checkbox"
                  checked={selectedPrices.includes(price.label)}
                  onChange={() => handlePriceChange(price.label)}
                />
                <label>{price.label}</label>
              </li>
            ))}
          </ul>
        </div>

        <div className="product-filter">
          <h2>Options</h2>
          <ul>
            <li>
              <input
                type="checkbox"
                checked={selectedBrands.length === 0 && selectedPrices.length === 0}
                onChange={handleShowAllChange}
              />
              <label>Show All Products</label>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default ProductFilter;
