"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "./AccountContext";

export default function Account() {
  const router = useRouter();
  const { currentUser, loading } = useAccount();

  useEffect(() => {
    if (!loading) {
      router.replace(
        currentUser
          ? "/account/profile"
          : "/account/signin"
      );
    }
  }, [currentUser, loading, router]);

  return <div>Loading account...</div>;
}
