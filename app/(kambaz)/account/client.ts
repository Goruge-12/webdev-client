import api from "../api";

type Credentials = {
  username: string;
  password: string;
};

export const signup = async (user: Credentials) =>
  (await api.post("/api/users/signup", user)).data;

export const signin = async (credentials: Credentials) =>
  (await api.post("/api/users/signin", credentials)).data;

export const profile = async () =>
  (await api.get("/api/users/profile")).data;

export const signout = async () =>
  (await api.post("/api/users/signout")).data;
