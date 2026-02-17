import React from "react";
import ProductCard from "./productcard";


export default function ProductList({ products }) {
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}