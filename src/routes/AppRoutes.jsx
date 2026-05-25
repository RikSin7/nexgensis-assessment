import { createBrowserRouter, RouterProvider } from "react-router-dom";
import BooksPage from "../features/books/pages/BooksPage";
import NotFound from "../shared/components/ui/NotFound";

const routes = createBrowserRouter([
  {
    path: '/',
    element: <BooksPage />,
  },
  {
    path: "*",
    element: <NotFound />
  }
]);

function AppRoutes() {
  return <RouterProvider router={routes} />;
}

export default AppRoutes
