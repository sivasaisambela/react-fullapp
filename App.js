const heading = React.createElement(
  "h3",
  { id: "heading", xyz: "abc" },
  "Hello Siva! Welcome to Reactjs"
);
console.log(heading);

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    React.createElement("h1", {}, "Hello Child Element")
  )
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
