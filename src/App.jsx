import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Portfolio from "./pages/Portfolio.jsx";
import ArsipHutan from "./pages/ArsipHutan.jsx";
import DompetKu from "./pages/DompetKu.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/proyek/arsip-hutan" element={<ArsipHutan />} />
        <Route path="/proyek/dompetku" element={<DompetKu />} />
      </Routes>
    </>
  );
}
