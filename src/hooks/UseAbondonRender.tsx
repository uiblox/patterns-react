import { useState } from "react";

export const UseAbondonRender = () => {
  const [count, setCount] = useState(0);
  const [prev, setPrev] = useState(count);

  if (prev !== count) setPrev(count);

  const stop = () => setCount((c) => c + 1);
  return stop;
};
