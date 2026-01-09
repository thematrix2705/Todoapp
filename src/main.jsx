import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { IncrementApp } from "./components/Hooks/IncrementAPP.jsx";
import { DerivedState } from "./components/Hooks/DerivedState.jsx";
import { ToggleSwitch } from "./components/Project/ToggleSwitch/ToggleSwitch.jsx";
import { Todo } from "./components/Project/To do app/Todo.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <ToggleSwitch /> */}
    <Todo />
  </React.StrictMode>
);
