import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Catalog from "@/pages/Catalog";
import Prices from "@/pages/Prices";
import Portfolio from "@/pages/Portfolio";
import About from "@/pages/About";
import Contacts from "@/pages/Contacts";
import Calculator from "@/pages/Calculator";
import Akcii from "@/pages/Akcii";
import Reviews from "@/pages/Reviews";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="catalog" element={<Catalog />} />
          <Route path="prices" element={<Prices />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="about" element={<About />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="calculator" element={<Calculator />} />
          <Route path="akcii" element={<Akcii />} />
          <Route path="reviews" element={<Reviews />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
