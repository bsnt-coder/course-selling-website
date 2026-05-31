import { Navigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function InstructorRoute({ children }) {
  const { isAuthenticated, isTutor } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!isTutor) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="text-5xl">🎓</div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">Become an instructor</h1>
        <p className="mt-2 text-sm text-gray-600">
          You need an instructor account to access this page. Switch your account to instructor mode from your profile or the user menu.
        </p>
        <Link
          to="/profile"
          className="mt-6 inline-block rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Go to Profile
        </Link>
      </div>
    );
  }

  return children;
}