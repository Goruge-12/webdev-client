import "bootstrap/dist/css/bootstrap.min.css";
import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";

export default function Lab6() {
  return (
    <div className="container-fluid p-4" id="wd-lab6">
      <h1>Lab 6 - MongoDB</h1>
      <p>Mario Lopez Perez</p>

      <hr />

      <Connection />

      <hr />

      <Todos />

      <hr />

      <Users />
    </div>
  );
}
