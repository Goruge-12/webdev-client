import { LAB5_API } from "./client";

export default function HttpRequests() {
  return (
    <div id="wd-http-requests">
      <h3>HTTP Requests</h3>
      <a id="wd-welcome" href={`${LAB5_API}/welcome`}
        target="_blank" rel="noreferrer">
        Welcome to Lab 5
      </a>
      <hr />
    </div>
  );
}
