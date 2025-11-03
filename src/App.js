import React from "react";
import "./App.css";

export default function App({ message = "Hello from Widget!" }) {
  return (
    <div className="widget-box">
      <h3>{message}</h3>
      <button onClick={() => alert("Widget clicked!")}>Click Me</button>
    </div>
  );
}
