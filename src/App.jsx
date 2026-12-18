import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import { resolveRoute } from "./routes";

function App({ pathname }) {
  const { service } = resolveRoute(pathname);
  return service ? <ServicePage service={service} /> : <Home />;
}

export default App;
