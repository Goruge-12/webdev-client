"use client";

import { useEffect, useState } from "react";
import Module from "./module";
import Lesson from "./lesson";
import { useModuleStore, type CourseModule } from "./useModuleStore";
import { useAccount } from "../../../account/AccountContext";
import { api } from "../../../account/api";

export default function ModulesClient({ cid }: { cid: string }) {
  const { currentUser, loading } = useAccount();
  const faculty = currentUser?.role === "FACULTY";
  const [publishing, setPublishing] = useState(false);
  const [loadedFor, setLoadedFor] = useState("");
  const accountKey = `${currentUser?._id ?? ""}:${cid}`;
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
    if (loading || !currentUser) return;

    let active = true;
    setLoadedFor("");
    setError("");

    fetchModules(cid)
      .then(() => {
        if (active) setLoadedFor(accountKey);
      })
      .catch(() => {
        if (active) setError("Unable to retrieve modules.");
      });

    return () => {
      active = false;
    };
  }, [cid, fetchModules, currentUser, loading, accountKey]);

  const courseModules = modules.filter(
    m => m.course === cid &&
      (faculty || m.published !== false)
  );

  const togglePublication = async (module: CourseModule) => {
    if (!faculty || publishing) return;

    setPublishing(true);

    try {
      await updateModule({
        ...module,
        published: module.published === false,
      });

      setError("");
    } catch {
      setError("Unable to update module publication.");
    } finally {
      setPublishing(false);
    }
  };

  const publishAll = async (published: boolean) => {
    if (!faculty || publishing) return;

    setPublishing(true);

    try {
      await api.put(`/courses/${cid}/modules/publication`, {
        published,
      });

      await fetchModules(cid);
      setError("");
    } catch {
      setError("Unable to update module publication.");
    } finally {
      setPublishing(false);
    }
  };

  const resetForm = () => {
    setModuleName("");
    setEditingId(null);
  };

  const saveModule = async () => {
    if (!faculty || !moduleName.trim()) return;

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
          published: false,
        });
      }

      resetForm();
      setError("");
    } catch {
      setError("Unable to save module.");
    }
  };

  const removeModule = async (moduleId: string) => {
    if (!faculty || !window.confirm("Delete this module?")) return;

    try {
      await deleteModule(moduleId);
      if (editingId === moduleId) resetForm();
      setError("");
    } catch {
      setError("Unable to delete module.");
    }
  };

  if (loading) return <p>Loading account...</p>;

  if (!currentUser) {
    return <p>Please sign in to view modules.</p>;
  }

  if (loadedFor !== accountKey) {
    return <p>{error || "Loading modules..."}</p>;
  }

  return (
    <div id="wd-modules-client">
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="d-flex justify-content-end gap-2 mb-3 flex-wrap">
        <button className="btn btn-secondary"
          onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "Expand All" : "Collapse All"}
        </button>

        {faculty && (
          <select
            className="form-select w-auto"
            value=""
            disabled={publishing}
            onChange={e => {
              if (e.target.value === "publish") {
                void publishAll(true);
              } else if (e.target.value === "unpublish") {
                void publishAll(false);
              }
            }}
          >
            <option value="">Publish All</option>
            <option value="publish">Publish All Modules</option>
            <option value="unpublish">Unpublish All Modules</option>
          </select>
        )}
      </div>

      {faculty && (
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

      )}

      {courseModules.length === 0 && (
        <p className="wd-modules-empty">
          {faculty
            ? "No modules yet. Click + Module to create one."
            : "No published modules are available."}
        </p>
      )}

      <ul id="wd-modules" className="list-group rounded-0">
        {courseModules.map((module) => (
          <Module
            key={module._id}
            title={module.name}
            published={module.published !== false}
            onTogglePublish={
              faculty ? () => togglePublication(module) : undefined
            }
            onEdit={faculty ? () => {
              setEditingId(module._id);
              setModuleName(module.name);
            } : undefined}
            onDelete={
              faculty ? () => removeModule(module._id) : undefined
            }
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
