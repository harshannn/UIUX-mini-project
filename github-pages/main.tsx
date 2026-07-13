import React from "react";
import { createRoot } from "react-dom/client";
import RideShareApp from "../app/components/RideShareApp";
import "../app/globals.css";

const repositoryBase = "/UIUX-mini-project";
const relativePath = window.location.pathname
  .replace(new RegExp(`^${repositoryBase}/?`), "")
  .replace(/^\//, "");
const segment = relativePath.split("/")[0];
const view = segment === "find" ? "find" : segment === "offer" ? "offer" : "home";

document.title = view === "find"
  ? "Find a ride — RideShare"
  : view === "offer"
    ? "Offer a ride — RideShare"
    : "RideShare — UI/UX Case Study";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RideShareApp view={view} />
  </React.StrictMode>,
);
