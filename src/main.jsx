import React from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap dulu,
import "./styles.css";                          // lalu tema kita menimpanya
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<App />);
