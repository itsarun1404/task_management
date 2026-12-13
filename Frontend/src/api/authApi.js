import axiosInstance from "./axiosInstance";
import { unwrap } from "../utils/helpers";

export const loginApi = async (credentials) => unwrap(await axiosInstance.post("/auth/login", credentials));
export const getMeApi = async () => {
  const d = unwrap(await axiosInstance.get("/auth/me"));
  return d?.user || d;
};
