
import html5 from "./frontend/html5-for-modern-web-development";
import css3 from "./frontend/css3-and-modern-web-styling";

export const courses = [
  html5,
  css3,
];

export function getAllCourses() {
  return courses;
}

export function getPublishedCourses() {
  return courses.filter(
    (course) => course.status === "Published",
  );
}

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}
