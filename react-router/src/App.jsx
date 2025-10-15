import { BrowserRouter, Routes, Route, Link } from "react-router";
import "./App.css";
import Home from "./Home";
import Contact from "./Contact";
import Dashboard from "./Dashboard";
import Details from "./Details";
import Zero from "./Zero";
import Hello from "./Hello";
import Hii from "./Hii";
import Github from "./Github";

function App() {
  return (
    <>
      <div>
        <BrowserRouter>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/Contact">Contact</Link>
            <Link to="/Dashboard">Dashboard</Link>
            <Link to="/Details">Details</Link>
          </nav>

          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/Contact" element={<Contact />}></Route>
            <Route path="/Dashboard" element={<Dashboard />}></Route>
            <Route path="/Details" element={<Details />}>
              <Route index element={<Zero />}></Route>
              <Route path="Hello" element={<Hello />}></Route>
              <Route path="Hii" element={<Hii />}></Route>
            </Route>

            <Route path="/Github/:name" element={<Github/>}></Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
