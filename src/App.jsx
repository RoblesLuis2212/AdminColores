import { useState } from "react";
import Footer from "./components/Footer";
import FormularioColores from "./components/FormularioColores";
import ContenedorCards from "./components/ContenedorCards";
import Card from "./components/Card";

function App() {
  return (
    <>
      <main className="container py-2">
        <FormularioColores></FormularioColores>
      </main>
      <Footer></Footer>
    </>
  );
}

export default App;
