import { useState } from "react";

export function Page() {
  // This pattern has the advantage of saving the render with stale props
  const [count, setCount] = useState(0);
  const [prevCount, setPrevCount] = useState(count);

  if (prevCount !== count) {
    setPrevCount(count);
  }

  return null;
}

export const Tips = () => {
  return <div>Tips</div>;
};
