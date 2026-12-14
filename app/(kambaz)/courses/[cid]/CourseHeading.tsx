"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { findAllCourses } from "../client";

export default function CourseHeading({ cid }: { cid: string }) {
  const pathname = usePathname();
  const [courseName, setCourseName] = useState("Course");

  useEffect(() => {
    let active = true;

    findAllCourses()
      .then((courses) => {
        const course = courses.find((c) => c._id === cid);

        if (active) {
          setCourseName(course?.name || "Course");
        }
      })
      .catch(() => {
        if (active) setCourseName("Course");
      });

    return () => {
      active = false;
    };
  }, [cid]);

  const section = pathname.split("/")[3] || "home";
  const sectionName =
    section.charAt(0).toUpperCase() + section.slice(1);

  return (
    <div id="wd-course-header">
      <h2 id="wd-course-heading">
        {courseName} / {sectionName}
      </h2>
    </div>
  );
}
