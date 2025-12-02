import Button from "./Button";

export default function ProductCard({ product, openModal }) {
  return (
    <div className="bg-zinc-100 text-center shadow-lg rounded-xl p-4 hover:shadow-xl transition">
      <img src={product.img} alt={product.name} className="h-40 mx-auto" />
      <h3 className="text-xl font-semibold mt-3">{product.name}</h3>
      <p className="text-zinc-500 font-semibold">{product.price}</p>

      <Button content="View Details" onClick={() => openModal(product)} />
    </div>
  );
}
