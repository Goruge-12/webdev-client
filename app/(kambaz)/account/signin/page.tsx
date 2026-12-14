
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccount } from "../AccountContext";

export default function Signin() {
  const router = useRouter();
  const { signin } = useAccount();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignin = async () => {
    if (!username.trim() || !password.trim()) {
      alert("Please enter a username and password.");
      return;
    }

    try {
      await signin({ username, password });
      router.push("/account/profile");
    } catch {
      alert("Invalid username or password.");
    }
  };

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
