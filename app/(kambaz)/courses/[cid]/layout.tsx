
import { ReactNode } from "react";
import CourseNavigation from "./Navigation";
import CourseHeader from "./CourseHeader";


export default async function CourseLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ cid: string }>;
}) {
  const { cid } = await params;


  return (
    <div className="wd-course-layout">
      <CourseNavigation cid={cid} />

      <section className="wd-course-content">
        <div id="wd-course-header">
          <h2 id="wd-course-heading">
            <CourseHeader cid={cid} />
          </h2>
        </div>

        {children}
      </section>
    </div>
  );
}
