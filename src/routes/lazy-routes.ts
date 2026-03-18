import { lazy } from "react";

export const About = lazy(() => import("@/pages/About"));
export const Skills = lazy(() => import("@/pages/Skills"));
export const Projects = lazy(() => import("@/pages/Projects"));
export const Experience = lazy(() => import("@/pages/Experience"));
export const Contact = lazy(() => import("@/pages/Contact"));
// export const Blog = lazy(() => import("@/pages/Blog"));
export const MeetingScheduler = lazy(() => import("@/pages/GoogleMeet"));
export const NotFound = lazy(() => import("@/components/common/NotFound"));
