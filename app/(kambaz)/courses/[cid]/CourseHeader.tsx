"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { api } from "../../account/api";
import { useAccount } from "../../account/AccountContext";

export default function CourseHeader({
  cid,
}: {
  cid: string;
}) {
  const pathname = usePathname();
  const { currentUser } = useAccount();
  const [name, setName] = useState("Course");

  useEffect(() => {
    let active = true;

    if (!currentUser) return;

    api.get("/courses")
      .then(({ data }) => {
        const course = data.find(
          (c: { _id: string; name: string }) =>
            c._id === cid
        );

        if (active) {
          setName(course?.name || "Course");
        }
      })
      .catch(() => {
        if (active) setName("Course");
      });

    return () => {
      active = false;
    };
  }, [cid, currentUser]);

  const section = pathname.split("/")[3] || "home";

  const title =
    section.charAt(0).toUpperCase() + section.slice(1);

  return (
    <>
      <Link
        href={`/courses/${cid}/home`}
        style={{ color: "#c8102e", textDecoration: "none" }}
      >
        {name}
      </Link>

      {" > "}

      {title}
    </>
  );
}
