import api from "../api";
import type { Course } from "../dashboard/useCourseStore";

export type Enrollment = {
  _id: string;
  user: string;
  course: string;
};

export const findEnrollmentsForUser = async (
  uid: string
): Promise<Enrollment[]> =>
  (await api.get(`/api/users/${uid}/enrollments`)).data;

export const findCoursesForUser = async (
  uid: string
): Promise<Course[]> =>
  (await api.get(`/api/users/${uid}/courses`)).data;

export const enrollUserInCourse = async (
  uid: string,
  cid: string
) =>
  (await api.post(`/api/users/${uid}/courses/${cid}`)).data;

export const unenrollUserFromCourse = async (
  uid: string,
  cid: string
) =>
  (await api.delete(`/api/users/${uid}/courses/${cid}`)).data;

export const findUsersForCourse = async (cid: string) =>
  (await api.get(`/api/courses/${cid}/users`)).data;
