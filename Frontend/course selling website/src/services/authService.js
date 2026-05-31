import { api } from "./api.js";

export async function signupApi({ name, email, password }) {
  const { data } = await api.post("/auth/signup", { name, email, password });
  return data; // { user: {id, name, email, role}, token }
}

export async function loginApi({ email, password }) {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
}

export async function meApi() {
  const { data } = await api.get("/auth/me");
  return data; // { user }
}