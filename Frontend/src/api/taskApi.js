import axiosInstance from "./axiosInstance";
import { unwrap, normalizeList, normalizeTask } from "../utils/helpers";


const toPayload = (f) => ({
  title: f.title.trim(),
  description: f.description.trim(),
  assignedTo: Number(f.assignedTo),
  priority: f.priority.toUpperCase(),
  status: f.status.toUpperCase(),
  dueDate: f.dueDate,
});



const clean = (params = {}) =>
  Object.fromEntries(Object.entries(params).filter(([, v]) => v !== "" && v != null));

export const getTasksApi = async (params) =>
  normalizeList(unwrap(await axiosInstance.get("/tasks", { params: clean(params) })));

export const getTaskByIdApi = async (id) => {
  const d = unwrap(await axiosInstance.get(`/tasks/${id}`));
  return normalizeTask(d?.task || d);
};

export const createTaskApi = async (form) => unwrap(await axiosInstance.post("/tasks", toPayload(form)));
export const updateTaskApi = async (id, form) => unwrap(await axiosInstance.put(`/tasks/${id}`, toPayload(form)));
export const deleteTaskApi = async (id) => unwrap(await axiosInstance.delete(`/tasks/${id}`));
export const updateTaskStatusApi = async (id, status) =>
  unwrap(await axiosInstance.patch(`/tasks/${id}/status`, { status }));
