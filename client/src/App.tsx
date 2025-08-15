import { BrowserRouter, useRoutes } from "react-router-dom";
import { routes } from "./routes/index";

function AppRoutes() {
  // This will generate all routes from routes.ts
  return useRoutes(routes);
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
