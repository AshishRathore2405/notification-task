import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "../Page/Dashboard";
import CreateNotification from "../Page/CreateNotification";
import NotificationDetails from "../Page/NotificationDetails";

export const Router = () => {
  const route = createBrowserRouter([
    {
      path: "",
      element: <Dashboard />,
    },
    {
      path: "create-notification",
      element: <CreateNotification />,
    },
    {
      path: "/notification/:id",
      element: <NotificationDetails />,
    },
    {
       path: "*",
      element: <Dashboard />
    }
  ]);

  return (
    <>
      <RouterProvider router={route} />
    </>
  );
};
