import Footer from "../components/footer";
import Card from "../components/card";
import { useState, useEffect } from "react";

function Shop({ cart, setCart }) {
  const [product, setProduct] = useState([]);
  
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .catch((error) => console.error("Error:", error));
  }, []);

  function addToCart(selectedProduct) {
    const existingProduct = cart.find(
      (item) => item.id === selectedProduct.id
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === selectedProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...selectedProduct, quantity: 1 }]);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
            SHOP
          </p>

          <h1 className="mt-6 text-3xl font-light md:text-4xl">
            Freshly roasted
            <br />
            for slow mornings.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-7 text-neutral-400 md:text-base md:leading-8">
            Discover our collection of specialty coffees, roasted in small
            batches and crafted with care.
          </p>

          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
         {product.map((singleProduct) => (
          <Card
            key={singleProduct.id}
            product={singleProduct}
            addToCart={addToCart}
         />
         ))}
          </div>

          <div className="mx-auto mt-16 max-w-5xl border-t border-neutral-800 md:mt-24" />
        </div>
      </div>

      <Footer />
    </main>
  );
}
export default Shop;