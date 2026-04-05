import React from "react";
import { MoveRight } from "lucide-react";

const Rightcard = (props) => {
  return (
    <div className="w-1/5 h-full rounded-4xl overflow-hidden relative shrink-0">
      <img src={props.img} className="w-full h-full object-cover" />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
        <h1 className="bg-white h-10 w-10 rounded-full flex justify-center items-center font-bold">
          {props.id+1}
        </h1>
        <div className="flex flex-col gap-10 text-white">
          <p className="font-medium tracking-wider leading-relaxed text-lg">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deleniti,
            dicta. Quibusdam, deserunt tempore
          </p>

          <div className="flex justify-between items-center font-bold">
            <button className="bg-blue-600 px-8 py-2 rounded-full">
              {props.tag}
            </button>
            <button className="bg-blue-600 px-3 py-3 rounded-full">
              <MoveRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rightcard;
