import { createRoot } from "react-dom/client";
import { createElement } from "react";

const root = createRoot(document.getElementById("root"));

/* SINCE THIS IS JSX FILE WE CAN STORE JSX AS VARIABLE */

const directElement = createElement(
  "h2",
  null,
  "this is sort of imparative code"
);

const myElement = <h1>SOMETHIG AMAZIG IS HAPPENING HERE...</h1>;

console.log("using jsx", myElement);

console.log("using react createElement", directElement);

root.render(<p>Hello</p>);
