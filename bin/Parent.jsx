import { useState } from "react";
import Child from "./Child";

function Parent() {
  const [message, setMessage] = useState("Welcome to my React site!");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My React Assignment</h1>

      <h2>{message}</h2>

      <Child name={message} setMessage={setMessage} />
    </div>
  );
}

export default Parent;