import { createBrowserRouter, redirect, type RouteObject } from "react-router";
import { Store } from "../store/index";
import MainLayout from "../../components/layouts/MainLayout";

const Routes: RouteObject[] = [
  {
    path: "/",
    Component: MainLayout,
    loader: authMiddleware,
    children: [
      {
        index: true,
        lazy: () =>
          import("../../pages/Home").then((module) => ({
            Component: module.default,
          })),
      },
      {
        path: "/dashboard",
        loader: authMiddleware,
        lazy: () =>
          import("../../pages/dashboard/Dashboard").then((module) => ({
            Component: module.default,
          })),
      },
      {
        path: "/store",
        lazy: () =>
          import("../../pages/store/Store").then((module) => ({
            Component: module.default,
          })),
      },
      {
        path: "products",
        children: [
          {
            index: true,
            lazy: () =>
              import("../../pages/product/Products").then((module) => ({
                Component: module.default,
              })),
          },
          {
            path: "create",
            lazy: () =>
              import("../../pages/product/CreateProduct").then((module) => ({
                Component: module.default,
              })),
          },
          {
            path: "categories",
            children: [
              {
                index: true,
                lazy: () =>
                  import("../../pages/product/categories/Categories").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: "create",
                lazy: () =>
                  import("../../pages/product/categories/CreateCategories").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: "edit/:id",
                lazy: () =>
                  import("../../pages/product/categories/EditCategories").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
            ],
          },
          {
            path: "colors",
            children: [
              {
                index: true,
                lazy: () =>
                  import("../../pages/product/colors/Colors").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: "create",
                lazy: () =>
                  import("../../pages/product/colors/CreateColors").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: "edit/:id",
                lazy: () =>
                  import("../../pages/product/colors/EditColor").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
            ],
          },
          {
            path: "attributes",
            children: [
              {
                index: true,
                lazy: () =>
                  import("../../pages/product/attributes/Attributes").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: "create",
                lazy: () =>
                  import("../../pages/product/attributes/CreateAttribute").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: "edit/:id",
                lazy: () =>
                  import("../../pages/product/attributes/EditAttribute").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
            ],
          },
          {
            path: "guarantees",
            children: [
              {
                index: true,
                lazy: () =>
                  import("../../pages/product/guarantees/Guarantees").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: "create",
                lazy: () =>
                  import("../../pages/product/guarantees/CreateGuarantees").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: "edit/:id",
                lazy: () =>
                  import("../../pages/product/guarantees/EditGuarantee").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
            ]
          },
          {
            path: "brands",
            children: [
              {
                index: true,
                lazy: () =>
                  import("../../pages/product/brands/Brands").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: 'create',
                lazy: () =>
                  import("../../pages/product/brands/CreateBrand").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: 'edit/:id',
                lazy: () =>
                  import("../../pages/product/brands/EditBrand").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
            ]
          },
          {
            path: "features",
            children: [
              {
                index: true,
                lazy: () =>
                  import("../../pages/product/features/Features").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: 'create',
                lazy: () =>
                  import("../../pages/product/features/CreateFeature").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: 'edit/:id',
                lazy: () =>
                  import("../../pages/product/features/EditFeature").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
            ]
          },
          {
            path: "sale-tags",
            children: [
              {
                index: true,
                lazy: () =>
                  import("../../pages/product/saleTags/SaleTags").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: 'create',
                lazy: () =>
                  import("../../pages/product/saleTags/CreateSaleTags").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: 'edit/:id',
                lazy: () =>
                  import("../../pages/product/saleTags/EditSaleTags").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },
              {
                path: ':id/manage-products',
                lazy: () =>
                  import("../../pages/product/saleTags/ManageProducts").then(
                    (module) => ({
                      Component: module.default,
                    }),
                  ),
              },


            ]
          }
        ],
      },
    ],
  },
  {
    path: "login",
    loader: authMiddleware,
    lazy: () =>
      import("../../pages/auth/Login").then((module) => ({
        Component: module.default,
      })),
  },
];

export default createBrowserRouter(Routes);

async function authMiddleware({ request }: { request: Request }) {
  const state = Store.getState();
  const url = new URL(request.url);

  const isLoading = state.user.authStatus == "loading";
  const isAuthenticated = state.user.authStatus == "authenticated";
  const currentPath = url.pathname;

  if (!isLoading && !isAuthenticated && currentPath !== "/login") {
    throw redirect("/login");
  }
  if (isAuthenticated && currentPath == "/login") {
    throw redirect("/");
  }

  return null;
}
