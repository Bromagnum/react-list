import React from "react";

const ProductList = () => {
  const products = [
    { id: 1, name: "Phone", price: "$699" },
    { id: 2, name: "Laptop", price: "$1200" },
    { id: 3, name: "HeadPhones", price: "$199" },
  ];
  return (
    <div>
      {products.map(({ id, name, price }) => (
        <div key={id}>
          <ul>
            <li>{name}</li>
            <li>{price}</li>
          </ul>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
