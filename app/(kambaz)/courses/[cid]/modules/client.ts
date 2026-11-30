import axios from "axios";
import type { CourseModule } from "./useModuleStore";

const HTTP_SERVER =
  process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";

const COURSES_API = `${HTTP_SERVER}/api/courses`;
const MODULES_API = `${HTTP_SERVER}/api/modules`;

export const findModulesForCourse = async (
  courseId: string
): Promise<CourseModule[]> =>
  (await axios.get(`${COURSES_API}/${courseId}/modules`)).data;

export const createModule = async (
  courseId: string,
  module: CourseModule
): Promise<CourseModule> =>
  (await axios.post(`${COURSES_API}/${courseId}/modules`, module)).data;

export const updateModule = async (
  module: CourseModule
): Promise<CourseModule> =>
  (await axios.put(`${MODULES_API}/${module._id}`, module)).data;

export const deleteModule = async (moduleId: string) =>
  (await axios.delete(`${MODULES_API}/${moduleId}`)).data;
