"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import * as client from "./client";

export type AccountUser = {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  dob?: string;
  role?: string;
};

type Credentials = {
  username: string;
  password: string;
};

type AccountContextValue = {
  currentUser: AccountUser | null;
  loading: boolean;
  signin: (credentials: Credentials) => Promise<void>;
  signup: (credentials: Credentials) => Promise<void>;
  signout: () => Promise<void>;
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

  useEffect(() => {
    client.profile()
      .then(setCurrentUser)
      .catch(() => setCurrentUser(null))
      .finally(() => setLoading(false));
  }, []);

  const signin = async (credentials: Credentials) => {
    setCurrentUser(await client.signin(credentials));
  };

  const signup = async (credentials: Credentials) => {
    setCurrentUser(await client.signup(credentials));
  };

  const signout = async () => {
    await client.signout();
    setCurrentUser(null);
  };

  return (
    <AccountContext.Provider
      value={{
        currentUser,
        loading,
        signin,
        signup,
        signout,
      }}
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
