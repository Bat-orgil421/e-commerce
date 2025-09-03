"use client";

import { useState } from "react";
import { Card } from "@/component/dft";
import { Toggle } from "./toggle";
import { Likebtn } from "./like";

export default function Home() {
  const [counter, setCounter] = useState(0);
  const [change, setChange] = useState("hello");
  const [ishidden, setIshidden] = useState(true);
  const [like, setLike] = useState(0);
  const inclike = () => {
    setLike(like + 1);
  };

  return (
    <>
      <Card name="`bat`" age="16" hobby="basketball" />
      <button
        onClick={() => {
          setCounter(counter - 1);
        }}
      >
        -
      </button>
      <span> {counter} </span>
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        +
      </button>
      <div
        onClick={() => {
          if (change === "hello") {
            setChange("goodbye");
          } else {
            setChange("hello");
          }
        }}
      >
        {change}
      </div>
      <div>
        <Toggle setIshidden={setIshidden} ishidden={ishidden} />
        {ishidden && <p>text</p>}
      </div>

      <Likebtn like={like} inclike={inclike} />
    </>
  );
}
