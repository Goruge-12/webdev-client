"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

import { api } from "./api";

export type AccountUser = {
  _id?: string;
  token?: string;
  username: string;
  password?: string;
  firstName: string;
  lastName: string;
  email?: string;
  dob?: string;
  role?: string;
};

type AccountContextValue = {
  currentUser: AccountUser | null;
  loading: boolean;
  signin: (user: AccountUser) => void;
  signout: () => void;
};

const AccountContext =
  createContext<AccountContextValue | null>(null);

export function AccountProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [currentUser, setCurrentUser] =
    useState<AccountUser | null>(null);

  const [loading, setLoading] = useState(true);
  const revision = useRef(0);

  useEffect(() => {
    let active = true;
    const version = revision.current;
    const token = sessionStorage.getItem("kambaz-token");

    if (!token) {
      setLoading(false);
      return;
    }

    api.get("/auth/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (active && version === revision.current) {
          setCurrentUser(response.data);
        }
      })
      .catch((error) => {
        if (active && version === revision.current) {
          console.error("Profile restoration failed:", error);

          if (error.response?.status === 401) {
            sessionStorage.removeItem("kambaz-token");
          }

          setCurrentUser(null);
        }
      })
      .finally(() => {
        if (active && version === revision.current) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const signin = (user: AccountUser) => {
    revision.current++;

    if (user.token) {
      sessionStorage.setItem("kambaz-token", user.token);
    }

    setCurrentUser(user);
    setLoading(false);
  };

  const signout = () => {
    revision.current++;

    const token = sessionStorage.getItem("kambaz-token");

    if (token) {
      void api.post("/auth/signout", {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).catch(() => {});
    }

    sessionStorage.removeItem("kambaz-token");
    setCurrentUser(null);
    setLoading(false);
  };

  return (
    <AccountContext.Provider
      value={{ currentUser, loading, signin, signout }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);

  if (!context) {
    throw new Error(
      "useAccount must be used inside AccountProvider"
    );
  }

  return context;
}
