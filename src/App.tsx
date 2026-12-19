import "./App.scss";
import { Suspense, lazy } from "react";
import { LanguageProvider } from "./store/language/LanguageProvider";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Loading from "./pages/Loading";

const HomePageWrapper = lazy(() => import("./pages/HomePageWrapper"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const ExploreTheMunicipality = lazy(
  () => import("./pages/ExploreTheMunicipality")
);
const Main = lazy(() => import("./pages/Main"));
const References = lazy(() => import("./pages/References"));
const Quiz = lazy(() => import("./pages/Quiz"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      { index: true, element: <HomePageWrapper /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "references", element: <References /> },
      { path: "discover", element: <ExploreTheMunicipality /> },
      { path: "quiz", element: <Quiz /> },
      { path: "quiz-reset", element: <Loading /> },
    ],
  },
]);

function App() {
  return (
    <LanguageProvider>
      <Suspense fallback={<Loading />}>
        <RouterProvider router={router} />
      </Suspense>
    </LanguageProvider>
  );
}

export default App;
