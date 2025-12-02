import ProductCard from "./ProductCard";
import { products } from "../data/products";

export default function ProductList({ openModal }) {
  return (
    <div className="py-10 px-6">
      <h2 className="text-5xl font-bold text-center mb-8">
        <span className="text-fuchsia-800">Our</span>
        <span> </span>
        Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} openModal={openModal} />
        ))}
      </div>
    </div>
  );
}
