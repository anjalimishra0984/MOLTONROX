import { useState } from "react";

export default function Footer() {
  const [question, setQuestion] = useState("");

  const handleSubmit = () => {
    if (!question.trim()) {
      alert("Please type your question!");
      return;
    }
    alert("Thanks! We received your question.");
    setQuestion("");
  };

  return (
    <footer className="text-center py-10 bg-black text-white mt-10">
      <h3 className="text-2xl font-bold mb-5">FAQs</h3>

      <div className="max-w-xl mx-auto text-left space-y-3 mb-6">
        <details className="bg-zinc-800 p-3 rounded-lg">
          <summary className="cursor-pointer font-semibold">
            What is your return policy?
          </summary>
          <p className="mt-2 text-gray-300">
            You can return any product within 7 days of delivery.
          </p>
        </details>

        <details className="bg-zinc-800 p-3 rounded-lg">
          <summary className="cursor-pointer font-semibold">
            Do you offer home delivery?
          </summary>
          <p className="mt-2 text-gray-300">
            Yes! We offer fast and safe home delivery.
          </p>
        </details>

        <details className="bg-zinc-800 p-3 rounded-lg">
          <summary className="cursor-pointer font-semibold">
            How can I contact support?
          </summary>
          <p className="mt-2 text-gray-300">
            You can email us anytime at hello@moltonrox.com.
          </p>
        </details>
      </div>
      <div className="max-w-md mx-auto flex gap-3">
        <input
          type="text"
          placeholder="Ask your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="flex-1 p-3 rounded-lg text-black  bg-zinc-100"
        />

        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-fuchsia-700 rounded-lg hover:bg-fuchsia-600 transition"
        >
          Submit
        </button>
      </div>

      <p className="mt-6 text-gray-400">hello@moltonrox.com</p>
    </footer>
  );
}
