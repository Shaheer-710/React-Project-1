import React from "react";
import Image1 from "./components/images/Screenshot (44).png";

function App() {
  return (
    <div>
      <h1 className="heading">Hello World!</h1>
      <br />
      <p>This is a react app with images and stuff</p>

     <img src={Image1} alt="A screenshot" />
    </div>
  );
}

export default App;