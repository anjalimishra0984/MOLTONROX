import Button from "./Button";

export default function ContactModal({ closeContact }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-zinc-100 p-6 rounded-xl max-w-md w-full shadow-xl">
        <h2 className="text-3xl font-bold text-center text-fuchsia-900">
          Contact Us
        </h2>

        <p className="mt-4 text-lg text-gray-700">
          <span className="font-semibold">Email:</span> hello@moltonrox.com
        </p>
        <p className="mt-2 text-lg text-gray-700">
          <span className="font-semibold">Phone:</span> +1 (800) 648 - 2795
        </p>
        <p className="mt-4 text-lg text-gray-700">
          <span className="font-semibold">Address:</span> 670‐7360 137th Street
          Surrey, BC V3W 1A3 Canada
        </p>

        <div className="flex justify-center mt-6">
          <Button content="Close" onClick={closeContact} />
        </div>
      </div>
    </div>
  );
}
