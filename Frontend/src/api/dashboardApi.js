import axiosInstance from "./axiosInstance";
import { unwrap, normalizeStats } from "../utils/helpers";

export const getDashboardStatsApi = async () => {
  const d = unwrap(await axiosInstance.get("/dashboard/stats"));
  return normalizeStats(d?.stats || d);
};
