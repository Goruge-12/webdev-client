
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "../api";
import { useAccount } from "../AccountContext";

export default function Signup() {
  const router = useRouter();
  const { signin, currentUser, loading } = useAccount();

  useEffect(() => {
    if (!loading && currentUser) {
      router.replace("/account/profile");
    }
  }, [currentUser, loading, router]);

  const [role,setRole]=useState("STUDENT");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");

  const handleSignup = async () => {
    if (!username.trim() || !password.trim()) {
      alert("Please enter a username and password.");
      return;
    }

    if (password !== verifyPassword) {
      alert("Passwords do not match.");
      return;
    }

    try { signin((await api.post("/auth/signup", {username,password,role})).data); } catch { alert("Authentication failed"); return; }

    router.replace("/account/profile");
  };

  if (loading || currentUser) {
    return <div>Loading account...</div>;
  }

  return (
    <div id="wd-signup-screen">
      <h3>Sign up</h3>

      <input
        placeholder="username"
        className="wd-username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />

      <input
        placeholder="password"
        type="password"
        className="wd-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <input
        placeholder="verify password"
        type="password"
        className="wd-password-verify"
        value={verifyPassword}
        onChange={(e) => setVerifyPassword(e.target.value)}
      />
      <br />

      <select value={role} onChange={e=>setRole(e.target.value)}><option value="STUDENT">Student</option><option value="FACULTY">Faculty</option></select><br/>
      <button
        type="button"
        id="wd-signup-btn"
        onClick={handleSignup}
      >
        Sign up
      </button>
      <br />

      <Link href="/account/signin" id="wd-signin-link">
        Sign in
      </Link>
    </div>
  );
}
