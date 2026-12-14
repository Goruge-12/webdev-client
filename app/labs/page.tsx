import Link from "next/link";

export default function Labs() {
  const HTTP_SERVER =
    process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";

  return (
    <div id="wd-labs">
      <h1>CS5610 Web Development</h1>
      <h2>Mario Lopez Perez</h2>

      <h3>Assignments</h3>
      <ul>
        {[1, 2, 3, 4, 5, 6].map((lab) => (
          <li key={lab}>
            <Link href={`/labs/lab${lab}`}>Lab {lab}</Link>
          </li>
        ))}
        <li><Link href="/dashboard">Kambaz</Link></li>
      </ul>

      <h3>GitHub Repositories</h3>
      <ul>
        <li>
          <a id="wd-github"
            href="https://github.com/Goruge-12/webdev-client"
            target="_blank" rel="noreferrer">
            Webdev Client Repository
          </a>
        </li>
        <li>
          <a id="wd-server-github"
            href="https://github.com/Goruge-12/webdev-server"
            target="_blank" rel="noreferrer">
            Webdev Server Repository
          </a>
        </li>
      </ul>

      <h3>Express Server</h3>
      <a id="wd-server-link" href={HTTP_SERVER}
        target="_blank" rel="noreferrer">
        {HTTP_SERVER}
      </a>
    </div>
  );
}
