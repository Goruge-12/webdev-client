import { api as axios } from "../account/api";
import type { Course } from "../dashboard/useCourseStore";

const HTTP_SERVER =
  process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";

const COURSES_API = `/courses`;

export const findAllCourses = async (): Promise<Course[]> =>
  (await axios.get(COURSES_API)).data;

export const createCourse = async (course: Course): Promise<Course> =>
  (await axios.post(COURSES_API, course)).data;

export const updateCourse = async (course: Course): Promise<Course> =>
  (await axios.put(`${COURSES_API}/${course._id}`, course)).data;

export const deleteCourse = async (courseId: string) =>
  (await axios.delete(`${COURSES_API}/${courseId}`)).data;
