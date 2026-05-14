import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router";
import ScrollRestoration from "./components/auth/components/ScrollRestoration";
import "./index.css";
import AuthProvider from "./provider/AuthProvider";
import { router } from "./routes/Router";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <Toaster />

      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router}>
          <ScrollRestoration />
        </RouterProvider>
      </QueryClientProvider>
    </AuthProvider>
    ,
  </StrictMode>,
);
