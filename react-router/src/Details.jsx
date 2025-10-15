import { Outlet, Link } from "react-router";

export default function Details() {
  return (
    <>
      <nav>
        <Link to="/Details">Detail</Link>
        <Link to="Hello">Hello</Link>
        <Link to="Hii">Hii</Link>
      </nav>
      <h1>Welcome to details page</h1>
      <Outlet></Outlet>
    </>
  );
}
