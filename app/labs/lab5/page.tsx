import EnvironmentVariables from "./EnvironmentVariables";
import HttpRequests from "./HttpRequests";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import AsynchronousCommunication from "./AsynchronousCommunication";
import RouteHandlers from "./RouteHandlers";

export default function Lab5() {
  return (
    <div id="wd-lab5">
      <h2>Lab 5 - RESTful Web APIs</h2>
      <EnvironmentVariables />
      <HttpRequests />
      <PathParameters />
      <QueryParameters />
      <WorkingWithRemoteObjects />
      <WorkingWithRemoteArrays />
      <AsynchronousCommunication />
      <RouteHandlers />
    </div>
  );
}
