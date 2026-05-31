import { createContext, useState, useEffect, useCallback, useMemo } from "react";
import toast from "react-hot-toast";
import { signupApi } from "../services/authService.js";

export const AuthContext = createContext(null);

const STORAGE_KEY = "codecart_user";
const TOKEN_KEY = "codecart_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const login = useCallback(async ({ email, password }) => {
    if (!email || !password) {
      toast.error("Email and password required");
      throw new Error("missing");
    }
    const fake = {
      id: "u_1",
      name: email.split("@")[0],
      email,
      role: "student",
      enrolled: [],
    };
    setUser(fake);
    toast.success(`Welcome back, ${fake.name}`);
    return fake;
  }, []);

  const signup = useCallback(async ({ name, email, password }) => {
    if (!name || !email || !password) {
      toast.error("All fields required");
      throw new Error("missing");
    }
    try {
      const data = await signupApi({ name, email, password });
      if (data?.error) {
        toast.error(data.error);
        throw new Error(data.error);
      }
      const u = data?.user;
      const token = data?.token;
      if (!u?.id || !u?.name || !token) {
        console.error("Bad signup response from server:", data);
        toast.error("Server returned an invalid response. Check n8n response body.");
        throw new Error("invalid-server-response");
      }
      const newUser = { ...u, enrolled: [] };
      localStorage.setItem(TOKEN_KEY, token);
      setUser(newUser);
      toast.success(`Account created. Welcome, ${u.name}!`);
      return newUser;
    } catch (err) {
      if (
        err.message !== "invalid-server-response" &&
        !err.message?.startsWith("Email")
      ) {
        const msg =
          err.response?.data?.error ||
          err.response?.data?.message ||
          "Signup failed. Check your network and try again.";
        toast.error(msg);
      }
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    toast.success("Logged out");
  }, []);

  const enrollCourse = useCallback((courseId) => {
    setUser((u) => {
      if (!u) return u;
      if (u.enrolled.includes(courseId)) return u;
      return { ...u, enrolled: [...u.enrolled, courseId] };
    });
  }, []);

  const becomeInstructor = useCallback(
    ({ headline } = {}) => {
      setUser((u) => {
        if (!u) return u;
        return { ...u, role: "tutor", instructorTitle: headline || u.instructorTitle || "Instructor" };
      });
      toast.success("You're now an instructor 🎓");
    },
    []
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isTutor: user?.role === "tutor",
      login,
      signup,
      logout,
      enrollCourse,
      becomeInstructor,
    }),
    [user, login, signup, logout, enrollCourse, becomeInstructor]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}