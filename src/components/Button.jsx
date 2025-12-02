import React from "react";

const Button = ({ content, onClick }) => {
  return (
    <button
      className="bg-linear-to-b from-fuchsia-400 to-fuchsia-950 text-white px-8 py-3 rounded-lg 
      md:text-lg text-md hover:scale-105 hover:to-fuchsia-700 transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      {content}
    </button>
  );
};

export default Button;
