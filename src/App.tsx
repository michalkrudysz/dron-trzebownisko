import { paths } from "./paths";
import { Suspense, lazy } from "react";
import { LanguageProvider } from "./store/language/LanguageProvider";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Loading from "./pages/Loading";

const HomePage = lazy(() => import("./pages/HomePage"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const ExploreTheMunicipality = lazy(
  () => import("./pages/ExploreTheMunicipality")
);
const Main = lazy(() => import("./pages/Main"));
const References = lazy(() => import("./pages/References"));
const Quiz = lazy(() => import("./pages/Quiz"));

const router = createBrowserRouter([
  {
    path: paths.home,
    element: <Main />,
    children: [
      { index: true, element: <HomePage /> },
      { path: paths.portfolio, element: <Portfolio /> },
      { path: paths.references, element: <References /> },
      { path: paths.discover, element: <ExploreTheMunicipality /> },
      { path: paths.quiz, element: <Quiz /> },
      { path: paths.quizReset, element: <Navigate to={paths.quiz} replace /> },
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
