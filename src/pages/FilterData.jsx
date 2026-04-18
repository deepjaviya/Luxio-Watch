// import React from 'react'
// import { useLocation } from 'react-router-dom';
// import { mockData } from '../assets/MockData';
// import ProductCard from '../components/ProductCard';


// function FilterData() {

//     const location = useLocation();
//     const query = new URLSearchParams(location.search).get("query")?.toLowerCase() || "";

//     // Combine men and women products
//     const allProducts = [...mockData.menWatches, ...mockData.womenWatches];

//     const filteredProducts = allProducts.filter(
//         (item) =>
//             item.name.toLowerCase().includes(query) ||
//             item.description.toLowerCase().includes(query)
//     );
//     return (
//         <div className="product-view">
//             {filteredProducts.map((product, index) => (
//                 <div key={index} className="grid-item">
//                     <ProductCard product={product} />
//                 </div>
//             ))}
//         </div>
//     )
// }

// export default FilterData