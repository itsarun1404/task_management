import axiosInstance from "./axiosInstance";
import { unwrap } from "../utils/helpers";

export const getUsersApi = async () => {
  const d = unwrap(await axiosInstance.get("/users"));
  return Array.isArray(d) ? d : d?.users || d?.items || [];
};
