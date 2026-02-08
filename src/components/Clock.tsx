"use client";

import { getFormattedTime } from "@/helper";
import React, { useEffect, useState } from "react";
import Digit from "./Digit";

export const colors = [
  "bg-emerald-200",
  "bg-rose-200",
  "bg-amber-200",
  "bg-fuchsia-200",
  "bg-orange-200",
  "bg-blue-200",
];

const Clock = () => {
  const [is12HourFormat, setIs12HourFormat] = useState(true);
  const [currentTime, setCurrentTime] = useState(
    getFormattedTime({ hour12: is12HourFormat })
  );
  const [colorIndex, setColorIndex] = useState(3);
  useEffect(() => {
    setCurrentTime(getFormattedTime({ hour12: is12HourFormat }));
    const interval = setInterval(() => {
      setCurrentTime(getFormattedTime({ hour12: is12HourFormat }));
    }, 1000);
    return () => clearInterval(interval);
  }, [is12HourFormat]);

  return (
    <div className="cursor-pointer flex flex-col gap-8">
      <div
        className="flex gap-2 transition-all ease-in-out active:scale-95 active:opacity-70"
        onClick={() => setIs12HourFormat(!is12HourFormat)}
      >
        {currentTime.map((part, index) => (
          // array of hours, minutes, seconds
          <div key={index} className="flex">
            {part.split("").map((digit, lineIndex) => (
              // hours or minutes or seconds split into digits H H or M M or S S

              <Digit key={lineIndex} digit={digit} colorIndex={colorIndex} />
            ))}
            {index === 0 && (
              <span
                className={`self-center text-4xl font-mono opacity-70 animate-pulse flex flex-col justify-evenly text-zinc-300`}
              >
                <span className="">□</span>
                <span className="">□</span>
              </span>
            )}
            {index === 1 && (
              <span className={`self-end text-7xl font-mono opacity-50 -ml-2 -mr-4 text-zinc-300`}>
                .
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="self-center flex gap-4 justify-evenly w-full">
        {colors.map((color, index) => (
          <button
            key={index}
            className={`size-3 hover:scale-125 rounded-full opacity-50 hover:opacity-100 transition-all ease-in-out cursor-pointer ${color}`}
            onClick={() => setColorIndex(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Clock;
