import { create } from "zustand";
import * as client from "../courses/client";

export type Course = {
  _id: string;
  name: string;
  number: string;
  description: string;
  image: string;
  startDate?: string;
  published?: boolean;
};

type CourseState = {
  courses: Course[];
  fetchCourses: () => Promise<void>;
  addCourse: (course: Course) => Promise<void>;
  updateCourse: (course: Course) => Promise<void>;
  deleteCourse: (courseId: string) => Promise<void>;
};

export const useCourseStore = create<CourseState>((set) => ({
  courses: [],

  fetchCourses: async () => {
    set({ courses: await client.findAllCourses() });
  },

  addCourse: async (course) => {
    const newCourse = await client.createCourse(course);
    set((state) => ({
      courses: [...state.courses, newCourse],
    }));
  },

  updateCourse: async (course) => {
    const updatedCourse = await client.updateCourse(course);
    set((state) => ({
      courses: state.courses.map((c) =>
        c._id === updatedCourse._id ? updatedCourse : c
      ),
    }));
  },

  deleteCourse: async (courseId) => {
    await client.deleteCourse(courseId);
    set((state) => ({
      courses: state.courses.filter((c) => c._id !== courseId),
    }));
  },
}));
