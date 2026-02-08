import { digits, rotation } from "@/helper";
import React from "react";
import { colors } from "./Clock";

const Digit = ({
  digit,
  colorIndex,
}: {
  digit: string;
  colorIndex: number;
}) => {
  const digitKey = digit as keyof typeof digits;

  return (
    <div className="grid grid-cols-4 grid-rows-6">
      {digits[digitKey].map((bit, index) => (
        <div key={index} className="size-8 flex relative rounded-xl">
          <span
            className={`absolute h-0.5 w-1/2 top-1/2 left-1/2 -translate-y-1/2 transition-all ease-in-out ${
              bit !== " " ? colors[colorIndex] : "color-transparent"
            }`}
            style={{
              rotate: `${rotation[bit as keyof typeof rotation][0]}deg`,
              transformOrigin: "center left",
            }}
          ></span>
          <span
            className={`absolute h-0.5 w-1/2 top-1/2 left-1/2 -translate-y-1/2 transition-all ease-in-out ${
              bit !== " " ? colors[colorIndex] : "color-transparent"
            }`}
            style={{
              rotate: `${rotation[bit as keyof typeof rotation][1]}deg`,
              transformOrigin: "center left",
            }}
          ></span>
        </div>
      ))}
    </div>
  );
};

export default Digit;
