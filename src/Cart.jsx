import { useState } from "react";
const initialProductList = [
  { id: 1, name: "Laptop", price: 50000, quantity: 0 },
  { id: 2, name: "Mobile", price: 20000, quantity: 0 },
  { id: 3, name: "Keyboard", price: 5000, quantity: 0 },
];

export default function Cart() {
  const [count, setCount] = useState(0);
  const [products, setPrdouct] = useState(initialProductList);

  function addToCart(id) {
    setPrdouct((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, quantity: product.quantity + 1 }
          : product,
      ),
    );
  }

  const totalPrice = products.reduce(
    (total, product) => total + product.price * product.quantity, 0
  )

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h2>Shopping Cart</h2>

      {products.map((product) => (
        <div style={{ border: "1px solid black" }}>
          <h3>Name: {product.name}</h3>
          Price: {product.price}
          <button onClick={() => addToCart(product.id)}>Add to Cart</button>
          Quantity: {product.quantity}
          <div>
            <h4>Sub Total: </h4>
          </div>
        </div>
      ))}
      <h4>Total Price:</h4> {totalPrice}
    </div>
  );
}
