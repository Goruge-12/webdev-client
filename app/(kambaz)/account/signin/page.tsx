
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "../api";
import { useAccount } from "../AccountContext";

export default function Signin() {
  const router = useRouter();
  const { signin, currentUser, loading } = useAccount();

  useEffect(() => {
    if (!loading && currentUser) {
      router.replace("/account/profile");
    }
  }, [currentUser, loading, router]);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignin = async () => {
    if (!username.trim() || !password.trim()) {
      alert("Please enter a username and password.");
      return;
    }

    try { signin((await api.post("/auth/signin", {username,password})).data); } catch { alert("Authentication failed"); return; }

    router.replace("/account/profile");
  };

  if (loading || currentUser) {
    return <div>Loading account...</div>;
  }

  return (
    <div id="wd-signin-screen">
      <h3>Sign in</h3>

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

      <button
        type="button"
        id="wd-signin-btn"
        onClick={handleSignin}
      >
        Sign in
      </button>
      <br />

      <Link href="/account/signup" id="wd-signup-link">
        Sign up
      </Link>
    </div>
  );
}
