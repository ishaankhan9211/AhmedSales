import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";

// Import components
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Import pages
import { Home } from "@/pages/Home";
import { Products } from "@/pages/Products";
import { Retail } from "@/pages/Retail";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/retail" element={<Retail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
        <Toaster position="top-center" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;
