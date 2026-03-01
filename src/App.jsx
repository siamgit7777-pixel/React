import { useState } from "react";

import "./App.css";
import Nav from "../Componante/Nav";
import Hero from "../Componante/hero";
import Carde from "../Componante/Carde";
import Footer from "../Componante/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Nav />
      <Hero />
      <Carde />

      <Footer />
    </>
  );
}

export default App;
