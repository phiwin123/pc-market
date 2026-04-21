import { createBrowserRouter } from "react-router";
import { RootLayout } from "./pages/root";
import { HomePage } from "./pages/home";
import { ProductsPage } from "./pages/products";
import { ProductDetailPage } from "./pages/product-detail";
import { PostListingPage } from "./pages/post-listing";
import { DashboardPage } from "./pages/dashboard";
import { NotFoundPage } from "./pages/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "products", Component: ProductsPage },
      { path: "product/:id", Component: ProductDetailPage },
      { path: "post", Component: PostListingPage },
      { path: "dashboard", Component: DashboardPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
