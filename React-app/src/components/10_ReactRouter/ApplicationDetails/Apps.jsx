import { Link } from "react-router";
import AppDetails from "./AppDetails";

export default function Apps() {
  return (
    <>
      <nav>
        <Link to="apps/101">application 101</Link>|
        <Link to="apps/102">application 102</Link>|
        <Link to="apps/103">application 103</Link>
      </nav>
    </>
  );
}
