import { createBrowserRouter } from "react-router";

import MainLayout from "../layouts/MainLayout";
import CategoryNews from "../pages/CategoryNews";
import Home from "../pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "category/:id",
        element: <CategoryNews />,
      },
    ],
  },
]);
