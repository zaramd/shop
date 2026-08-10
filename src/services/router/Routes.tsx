import { createBrowserRouter, type RouteObject } from "react-router";
// import { userContext } from "~/context";
import MainLayout from "../../components/layouts/MainLayout";

const Routes: RouteObject[] = [
  {
    path: "/",
    // middleware: [timingMiddleware],
    Component: MainLayout,
    children: [
      {
        index: true,
        // middleware: [authMiddleware],
        // loader: dashboardLoader,
        lazy: () =>
          import("../../pages/Home").then((module) => ({
            Component: module.default,
          })),
      },
      {
        path: "/dashboard",
        // middleware: [authMiddleware],
        // loader: dashboardLoader,
        lazy: () =>
          import("../../pages/dashboard/Dashboard").then((module) => ({
            Component: module.default,
          })),
      },
      {
        path: "/store",
        // middleware: [authMiddleware],
        // loader: dashboardLoader,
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
            lazy: () =>
              import("../../pages/product/categories/Categories").then(
                (module) => ({
                  Component: module.default,
                }),
              ),
          },
          {
            path: "colors",
            lazy: () =>
              import("../../pages/product/colors/Colors").then((module) => ({
                Component: module.default,
              })),
          },
        ],
      },
    ],
  },
  {
    path: "login",
    // middleware: [loginMiddleware],
    lazy: () =>
      import("../../pages/auth/Login").then((module) => ({
        Component: module.default,
      })),
  },
];

export default createBrowserRouter(Routes);

// async function timingMiddleware({ context }, next) {
//   const start = performance.now();
//   await next();
//   const duration = performance.now() - start;
//   console.log(`Navigation took ${duration}ms`);
// }

// async function authMiddleware({ context }) {
//   const user = await getUser();
//   if (!user) {
//     throw redirect("/login");
//   }
//   context.set(userContext, user);
// }

// export async function dashboardLoader({ context }) {
//   const user = context.get(userContext);
//   const profile = await getProfile(user);
//   return { profile };
// }

// export default function Dashboard() {
//   let loaderData = useLoaderData();
//   return (
//     <div>
//       <h1>Welcome {loaderData.profile.fullName}!</h1>
//       <Profile profile={loaderData.profile} />
//     </div>
//   );
// }

// //Team COmponent

// function Team() {
//   let data = useLoaderData();
//   return <h1>{data.name}</h1>;
// }
