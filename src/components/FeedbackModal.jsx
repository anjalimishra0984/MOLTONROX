import { useState } from "react";
import Button from "./Button";

export default function FeedbackModal({ closeFeedback }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      alert("Please fill all fields!");
      return;
    }

    alert("Thanks for your feedback!");
    closeFeedback();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-zinc-100 p-6 rounded-xl max-w-md w-full shadow-xl">
        <h2 className="text-3xl font-bold text-center text-fuchsia-900">
          Feedback
        </h2>

        <div className="mt-4 flex flex-col gap-3">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded-lg border border-gray-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded-lg border border-gray-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="p-3 rounded-lg border border-gray-400"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
        </div>

        <div className="flex gap-3 mt-6">
          <Button content="Submit" onClick={handleSubmit} />
          <Button content="Close" onClick={closeFeedback} />
        </div>
      </div>
    </div>
  );
}
