import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { HajoListPage } from "./HajoListPage";
import { HajoSinglePage } from "./HajoSinglePage";
import { CsataPage } from "./CsataPage";

const App = () => {
  return (
    <Router>
      <nav className="navbar navbar-dark bg-dark px-3">
        <NavLink to="/" className="text-white me-3">Csatahajók</NavLink>
        <NavLink to="/csata" className="text-white">A Denmark Strait csata</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HajoListPage />} />
        <Route path="/hajo/:name" element={<HajoSinglePage />} />
        <Route path="/csata" element={<CsataPage />} />
      </Routes>
    </Router>
  );
};

export default App;