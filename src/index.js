import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

window.MyWidget = {
  render: (selector, props = {}) => {
    const container = document.querySelector(selector);
    if (!container) {
      console.error("MyWidget: container not found:", selector);
      return;
    }

    const root = ReactDOM.createRoot(container);
    root.render(<App {...props} />);
  },
};
