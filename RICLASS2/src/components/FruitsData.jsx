import { useState } from 'react'

export default function FruitsData() {
  const fruits = ["Apple","Orange","Mango","Grapes"];
  const [index, setIndex] = useState(0);

  function leftShift() {
  if (index === 0) {
    setIndex(fruits.length - 1);
  } else {
    setIndex(index - 1);
  }
}

function rightShift() {
  if (index === fruits.length - 1) {
    setIndex(0);
  } else {
    setIndex(index + 1);
  }
}
  return (
<div>
      <button onClick={leftShift}>Left</button>
      <h1>{fruits[index]}</h1>
      <button onClick={rightShift}>Right</button>
</div>
  );
}