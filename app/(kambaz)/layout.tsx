import { AccountProvider } from "./account/AccountContext";
import { ReactNode } from "react";
import KambazNavigation from "./Navigation";
import "./kambaz.css";

export default function KambazLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <AccountProvider>
    <div className="wd-kambaz-layout">
      <KambazNavigation />
      <main className="wd-kambaz-content">{children}</main>
    </div>
  </AccountProvider>
  );
}
