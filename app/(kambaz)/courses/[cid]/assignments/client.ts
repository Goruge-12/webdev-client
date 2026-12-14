import api from "../../../api";

export type Assignment = {
  _id: string;
  course: string;
  title: string;
  description: string;
  points: number;
  dueDate?: string;
  availableFrom?: string;
  availableUntil?: string;
};

export const findAssignmentsForCourse = async (
  cid: string
): Promise<Assignment[]> =>
  (await api.get(`/api/courses/${cid}/assignments`)).data;

export const findAssignmentById = async (
  aid: string
): Promise<Assignment> =>
  (await api.get(`/api/assignments/${aid}`)).data;

export const createAssignment = async (
  cid: string,
  assignment: Omit<Assignment, "_id">
): Promise<Assignment> =>
  (await api.post(
    `/api/courses/${cid}/assignments`,
    assignment
  )).data;

export const updateAssignment = async (
  assignment: Assignment
): Promise<Assignment> =>
  (await api.put(
    `/api/assignments/${assignment._id}`,
    assignment
  )).data;

export const deleteAssignment = async (aid: string) =>
  (await api.delete(`/api/assignments/${aid}`)).data;
