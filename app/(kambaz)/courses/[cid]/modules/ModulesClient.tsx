"use client";

import { useEffect, useState } from "react";
import Module from "./module";
import Lesson from "./lesson";
import { useModuleStore } from "./useModuleStore";

export default function ModulesClient({ cid }: { cid: string }) {
  const {
    modules,
    fetchModules,
    addModule,
    updateModule,
    deleteModule,
  } = useModuleStore();

  const [moduleName, setModuleName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchModules(cid).catch(() => {
      setError("Unable to retrieve modules.");
    });
  }, [cid, fetchModules]);

  const courseModules = modules.filter((m) => m.course === cid);

  const resetForm = () => {
    setModuleName("");
    setEditingId(null);
  };

  const saveModule = async () => {
    if (!moduleName.trim()) return;

    try {
      if (editingId) {
        const existing = courseModules.find((m) => m._id === editingId);

        if (!existing) return;

        await updateModule({
          ...existing,
          name: moduleName,
        });
      } else {
        await addModule({
          _id: Date.now().toString(),
          name: moduleName,
          course: cid,
          lessons: [],
        });
      }

      resetForm();
      setError("");
    } catch {
      setError("Unable to save module.");
    }
  };

  const removeModule = async (moduleId: string) => {
    if (!window.confirm("Delete this module?")) return;

    try {
      await deleteModule(moduleId);
      if (editingId === moduleId) resetForm();
      setError("");
    } catch {
      setError("Unable to delete module.");
    }
  };

  return (
    <div id="wd-modules-client">
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="d-flex justify-content-end gap-2 mb-3 flex-wrap">
        <button className="btn btn-secondary"
          onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "Expand All" : "Collapse All"}
        </button>

        <button className="btn btn-secondary">View Progress</button>

        <select className="form-select w-auto">
          <option>Publish All</option>
          <option>Publish All Modules</option>
          <option>Unpublish All Modules</option>
        </select>
      </div>

      <div className="d-flex gap-2 mb-3">
        <input id="wd-module-name" className="form-control"
          placeholder="Module Name" value={moduleName}
          onChange={(e) => setModuleName(e.target.value)} />

        <button id="wd-add-module-btn"
          className="btn btn-danger text-nowrap" onClick={saveModule}>
          {editingId ? "Update Module" : "+ Module"}
        </button>

        {editingId && (
          <button className="btn btn-secondary" onClick={resetForm}>
            Cancel
          </button>
        )}
      </div>

      <ul id="wd-modules" className="list-group rounded-0">
        {courseModules.map((module) => (
          <Module
            key={module._id}
            title={module.name}
            onEdit={() => {
              setEditingId(module._id);
              setModuleName(module.name);
            }}
            onDelete={() => removeModule(module._id)}
          >
            {!collapsed && (
              <Lesson title="LEARNING OBJECTIVES">
                <li className="wd-content-item">{module.name}</li>
              </Lesson>
            )}
          </Module>
        ))}
      </ul>
    </div>
  );
}
