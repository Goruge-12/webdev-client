import { HTTP_SERVER } from "./client";

export default function EnvironmentVariables() {
  return (
    <div id="wd-environment-variables">
      <h3>Environment Variables</h3>
      <p>NEXT_PUBLIC_HTTP_SERVER:</p>
      <a href={HTTP_SERVER} target="_blank" rel="noreferrer">
        {HTTP_SERVER}
      </a>
      <hr />
    </div>
  );
}
