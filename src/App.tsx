import { paths } from "./paths";
import { lazy } from "react";
import { LanguageProvider } from "./store/language/LanguageProvider";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Main from "./pages/Main";
import LoadError from "./pages/LoadError";

const HomePage = lazy(() => import("./pages/HomePage"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const ExploreTheMunicipality = lazy(
  () => import("./pages/ExploreTheMunicipality")
);
const References = lazy(() => import("./pages/References"));
const Quiz = lazy(() => import("./pages/Quiz"));

const router = createBrowserRouter([
  {
    path: paths.home,
    element: <Main />,
    errorElement: <LoadError />,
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

const currentYear = new Date().getFullYear();

function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
      <footer className="site-footer">
        ©&nbsp;2017–{currentYear} Michał&nbsp;Krudysz
      </footer>
    </LanguageProvider>
  );
}

export default App;
