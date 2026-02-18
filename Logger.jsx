import React, { useState, useEffect } from "react";

function Logger() {
  const [count, setCount] = useState(0);
  // 1. Log "Component mounted" when component first renders
  useEffect(() => {
    console.log("Component mounted");

    // 2. Return cleanup function that logs "Component will unmount"
    return () => {
      console.log("Component will unmount");
    };
  }, []);
  // 3. Log "Component updated" when any state changes
  useEffect(() => {
    console.log("Component updated");
  }, [count]);

  return (
    <div>
      {/*Add a counter to test update */}
      <h2>Logger</h2>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Logger;
