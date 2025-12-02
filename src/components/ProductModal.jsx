import Button from "./Button";
export default function ProductModal({ product, closeModal }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-zinc-100 p-6 rounded-xl max-w-md w-full shadow-xl">
        <img src={product.img} className="h-40 mx-auto" />
        <h2 className="text-2xl font-bold mt-3">{product.name}</h2>
        <p className="text-zinc-800 mt-2 font-semibold">{product.price}</p>
        <p className="mt-2 text-gray-700">{product.description}</p>

        <div className="flex gap-2 mt-2">
          <Button
            content="Buy Now"
            onClick={() => alert("Thankyou for the purchase!")}
          />

          <Button content="Close" onClick={closeModal} />
        </div>
      </div>
    </div>
  );
}
