import { useState, useRef, memo, useCallback, useMemo } from "react";

const Child1 = memo(({ handleCount }) => {
  console.log("chid1 re renders");

  return <button onClick={handleCount}>update Count</button>;
});

const Optimize = () => {
  console.log("parent renders");
  const [count, setCount] = useState(1);

  const handleCount = useCallback(() => {
    setCount((previousCount) => previousCount + 1);
  }, []);

  return (
    <>
      <h1>Optimize</h1>
      <Child1 handleCount={handleCount} />
      <p>Parent Count : {count}</p>
      <p>As parent render child will also re-renders by default</p>
      <p>
        <strong>memo</strong>
      </p>
    </>
  );
};

export default Optimize;
