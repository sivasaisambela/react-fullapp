import React from "react";
import ReactDOM from "react-dom/client";

// const heading = React.createElement(
//   "h3",
//   { id: "heading", xyz: "abc" },
//   "Hello Siva! Welcome to Reactjs Lets Proficient In This"
// );
// console.log(heading);

// const parent = React.createElement(
//   "div",
//   { id: "parent" },
//   React.createElement(
//     "div",
//     { id: "child" },
//     React.createElement("h1", {}, "Hello Child Element")
//   )
// );
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

const heading = React.createElement(
  "h1",
  { id: "heading" },
  "Hello World from ReactJS",
);

// const jsxHeading = (
//   <h1 id="jsx-heading" className="heading" tabIndex="5">
//     Hello World from JSX
//   </h1>
// );
//const data = 120 - 29;
const data = api.getData();
const HeadingComponent = () => {
  return (
    <div id="container">
      <TitleComponent></TitleComponent>
      {data}
      <h1 id="component-heading">Hello World from Functional Component</h1>
    </div>
  );
};

const elem = (
  <h3 className="head" tabIndex={5}>
    Namaste Siva
  </h3>
);

const TitleComponent = () => {
  return <h2 id="title">Hi This is Title</h2>;
};

// console.log(jsxHeading);
const root = ReactDOM.createRoot(document.getElementById("root"));
//root.render(heading);
root.render(<HeadingComponent />);
