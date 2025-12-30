import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);
  const [color, setColor] = useState("black");

  const num = 1;

  const increaseCount = () => {
    setCount(prev => prev + num);
    setColor("green");
  };

  const decreaseCount = () => {
    setCount(prev => (prev > 0 ? prev - num : 0));
    setColor("red");
  };

  const onInputChange = (e) => {
    setColor(e.target.value);
  };

  return (
    <>
      {show && (
        <div
          style={{
            backgroundColor: "yellow",
            padding: "10px",
            margin: "10px",
            textAlign: "center",
          }}
        >
          <button onClick={increaseCount}>+</button>

          <h1 style={{ color }}>{count}</h1>

          <button onClick={decreaseCount} disabled={count === 0}>
            -
          </button>

          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      )}

      <button onClick={() => setShow(prev => !prev)}>
        {show ? "Hide" : "Show"}
      </button>

     

      <input
        type="text"
        placeholder="Enter valid color"
        onChange={onInputChange}
      />
    </>
  );
};

export default App;
