
import { ReactNode } from "react";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { findAllCourses } from "../client";

export const dynamic = "force-dynamic";

export default async function CourseLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ cid: string }>;
}) {
  const { cid } = await params;
  const courses = await findAllCourses();
  const course = courses.find((course) => course._id === cid);

  return (
    <div className="wd-course-layout">
      <CourseNavigation cid={cid} />

      <section className="wd-course-content">
        <div id="wd-course-header">
          <h2 id="wd-course-heading">
            <Breadcrumb course={course} />
          </h2>
        </div>

        {children}
      </section>
    </div>
  );
}
