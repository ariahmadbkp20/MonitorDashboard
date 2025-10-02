import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";

function App() {
  // Safely get tempo routes
  let tempoRoutes: any = null;
  if (import.meta.env.VITE_TEMPO === "true") {
    try {
      // Dynamic import with fallback
      tempoRoutes = useRoutes([]);
    } catch {
      tempoRoutes = null;
    }
  }

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        {tempoRoutes}
      </>
    </Suspense>
  );
}

export default App;