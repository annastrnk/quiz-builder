import axios from "axios";

const apiBase = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export const api = axios.create({ baseURL: apiBase });

export const createQuiz = (payload: any) =>
  api.post("/quizzes", payload).then((r) => r.data);
export const listQuizzes = () => api.get("/quizzes").then((r) => r.data);
export const getQuiz = (id: number) =>
  api.get(`/quizzes/${id}`).then((r) => r.data);
export const deleteQuiz = (id: number) =>
  api.delete(`/quizzes/${id}`).then((r) => r.data);
