import React from "react";

export default function Counter(props) {
  return (
    <div>
      <h2>Counter</h2>
      <p>{props.count}</p>
      <button onClick={props.plus}>+</button>
      <button onClick={props.minus}>-</button>
    </div>
  );
}
