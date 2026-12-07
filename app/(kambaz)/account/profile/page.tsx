"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "../AccountContext";
import { api } from "../api";

export default function Profile() {
  const router = useRouter();
  const { currentUser, loading, signin, signout } = useAccount();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (currentUser) {
      setForm({
        firstName: currentUser.firstName ?? "",
        lastName: currentUser.lastName ?? "",
        dob: currentUser.dob ?? "",
        email: currentUser.email ?? "",
      });
    }
  }, [currentUser]);

  useEffect(() => {
    if (!loading && !currentUser) {
      router.replace("/account/signin");
    }
  }, [loading, currentUser, router]);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await api.put("/auth/profile", form);
      signin(response.data);
      setMessage("Profile updated successfully!");
    } catch {
      setError("Unable to update profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleSignout = () => {
    signout();
    router.replace("/account/signin");
  };

  if (loading || !currentUser) {
    return <div>Loading profile...</div>;
  }

  return (
    <div id="wd-profile-screen">
      <h3>Profile</h3>

      {message && (
        <div style={{ color: "green", marginBottom: "12px" }}>
          {message}
        </div>
      )}

      {error && (
        <div style={{ color: "red", marginBottom: "12px" }}>
          {error}
        </div>
      )}

      <label htmlFor="wd-username">Username</label>
      <input
        id="wd-username"
        value={currentUser.username}
        readOnly
      />
      <br />

      <label htmlFor="wd-firstname">First Name</label>
      <input
        id="wd-firstname"
        placeholder="First Name"
        value={form.firstName}
        onChange={(e) =>
          setForm({ ...form, firstName: e.target.value })
        }
      />
      <br />

      <label htmlFor="wd-lastname">Last Name</label>
      <input
        id="wd-lastname"
        placeholder="Last Name"
        value={form.lastName}
        onChange={(e) =>
          setForm({ ...form, lastName: e.target.value })
        }
      />
      <br />

      <label htmlFor="wd-dob">Date of Birth</label>
      <input
        id="wd-dob"
        type="date"
        value={form.dob}
        onChange={(e) =>
          setForm({ ...form, dob: e.target.value })
        }
      />
      <br />

      <label htmlFor="wd-email">Email</label>
      <input
        id="wd-email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />
      <br />

      <label htmlFor="wd-role">Role</label>
      <select
        id="wd-role"
        value={currentUser.role ?? "STUDENT"}
        disabled
      >
        <option value="FACULTY">Faculty</option>
        <option value="STUDENT">Student</option>
        <option value="TA">TA</option>
      </select>
      <br />

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          type="button"
          id="wd-save-profile-btn"
          className="btn btn-danger"
          disabled={saving}
          onClick={handleSave}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>

        <button
          type="button"
          id="wd-signout-btn"
          onClick={handleSignout}
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
