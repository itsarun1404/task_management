export const STATUSES = ["PENDING", "IN_PROGRESS", "COMPLETED"];
export const PRIORITIES = ["LOW", "MEDIUM", "HIGH"];

// value = what is sent to the backend as `sortBy`
export const SORT_OPTIONS = [
  { value: "due_date", label: "Due Date" },
  { value: "created_at", label: "Created Date" },
];

export const TOKEN_KEY = "tm_token";
export const USER_KEY = "tm_user";
