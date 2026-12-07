import { create } from "zustand";
import type { modules as initialModules } from "../../../database";
import * as client from "./client";

export type CourseModule = (typeof initialModules)[number] & {
  published?: boolean;
};

type ModuleState = {
  modules: CourseModule[];
  fetchModules: (courseId: string) => Promise<void>;
  addModule: (module: CourseModule) => Promise<void>;
  updateModule: (module: CourseModule) => Promise<void>;
  deleteModule: (moduleId: string) => Promise<void>;
};

export const useModuleStore = create<ModuleState>((set) => ({
  modules: [],

  fetchModules: async (courseId) => {
    const courseModules = await client.findModulesForCourse(courseId);
    set((state) => ({
      modules: [
        ...state.modules.filter((m) => m.course !== courseId),
        ...courseModules,
      ],
    }));
  },

  addModule: async (module) => {
    const newModule = await client.createModule(module.course, module);
    set((state) => ({
      modules: [...state.modules, newModule],
    }));
  },

  updateModule: async (module) => {
    const updatedModule = await client.updateModule(module);
    set((state) => ({
      modules: state.modules.map((m) =>
        m._id === updatedModule._id ? updatedModule : m
      ),
    }));
  },

  deleteModule: async (moduleId) => {
    await client.deleteModule(moduleId);
    set((state) => ({
      modules: state.modules.filter((m) => m._id !== moduleId),
    }));
  },
}));
