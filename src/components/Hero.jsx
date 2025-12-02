import React from "react";
import Button from "../components/Button";

const Hero = () => {
  return (
    <div>
      <section className="bg-zinc-100  mt-[70px]">
        <div className=" bg-zinc-100 flex md:flex-row flex-col  mx-auto px-10 py-10">
          <span className="md:text-9xl text-6xl text-fuchsia-900  font-bold transform md:-rotate-90 h-fit md:self-center">
            20%
          </span>
          <div className="max-w-[700px]">
            <h3 className="md:text-7xl text-4xl text-zinc-800 font-bold ">
              First Order Discount!
            </h3>
            <p className="text-zinc-600 my-6">
              Enjoy an exclusive first order discount on our website! Shop
              essentials and save big on your first purchase. Fast delivery and
              quality guaranteed.
            </p>
            <Button
              content="Get a Discount"
              onClick={() => alert("Place your First Order!")}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
