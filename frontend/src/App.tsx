import { Route, Routes } from "react-router";
import { AppLayout } from "./layouts/AppLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { DictionaryPage } from "./pages/DictionaryPage";
import { FlashcardPage } from "./pages/FlashcardPage";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PracticePage } from "./pages/PracticePage";
import { ProfilePage } from "./pages/ProfilePage";
import { RegisterPage } from "./pages/RegisterPage";
import { TranslationPage } from "./pages/TranslationPage";
import { ProtectedRoute } from "./routes/ProtectedRoute";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage></LandingPage>}></Route>

        <Route path="/login" element={<LoginPage></LoginPage>}></Route>

        <Route
          path="/registration"
          element={<RegisterPage></RegisterPage>}
        ></Route>

        <Route element={<ProtectedRoute></ProtectedRoute>}>
          <Route element={<AppLayout></AppLayout>}>
            <Route
              path="/dashboard"
              element={<DashboardPage></DashboardPage>}
            ></Route>

            <Route
              path="/translate"
              element={<TranslationPage></TranslationPage>}
            ></Route>

            <Route
              path="/dictionary"
              element={<DictionaryPage></DictionaryPage>}
            ></Route>

            <Route
              path="/flashcard"
              element={<FlashcardPage></FlashcardPage>}
            ></Route>

            <Route
              path="/practice"
              element={<PracticePage></PracticePage>}
            ></Route>

            <Route
              path="/profile"
              element={<ProfilePage></ProfilePage>}
            ></Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage></NotFoundPage>}></Route>
      </Routes>
    </>
  );
}

export default App;
