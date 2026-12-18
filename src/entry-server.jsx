import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export { renderHead, renderSitemap } from "./seo";
export { routePaths } from "./routes";

export function renderPage(pathname) {
  return renderToString(
    <StrictMode>
      <App pathname={pathname} />
    </StrictMode>
  );
}
