import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.tsx";
import ChartWorkspace, { chartLoader } from "./components/ChartWorkspace.tsx";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    hydrateFallbackElement: (
      <div style={{ background: "#131722", color: "#d1d4dc", height: "100vh", padding: 16 }}>
        Loading...
      </div>
    ),
    children: [
      {
        index: true,
        element: <ChartWorkspace />,
        loader: chartLoader,
      },
      {
        path: ":symbol",
        element: <ChartWorkspace />,
        loader: chartLoader,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);