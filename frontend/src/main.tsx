import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { Provider as UrqlProvider } from "urql";
import { graphqlClient } from "./lib/graphql-client";
import { routeTree } from "./routeTree.gen";
import "./index.css";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UrqlProvider value={graphqlClient}>
      <RouterProvider router={router} />
    </UrqlProvider>
  </StrictMode>
);
