import { createBrowserRouter } from "react-router-dom";
import RootLayout from "@/layout/layout";
import Wrapper from "@/layout/Wrapper";
import {
    AboutSkeleton,
    BlogSkeleton,
    ContactSkeleton,
    ExperienceSkeleton,
    MeetingSchedulerSkeleton,
    ProjectsSkeleton,
    SkillsSkeleton,
} from "@/components/skeletons/skeleton";
import {
    About,
    Skills,
    Projects,
    Experience,
    Contact,
    MeetingScheduler,
    NotFound,
} from "./lazy-routes";
import SuspenseWrapper from "./suspense";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement: <NotFound />,
        children: [
            {
                path: "/",
                element: <Wrapper />,
            },
            {
                path: "/home",
                element: (
                    <SuspenseWrapper fallback={<AboutSkeleton />}>
                        <About />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "/skills",
                element: (
                    <SuspenseWrapper fallback={<SkillsSkeleton />}>
                        <Skills />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "/projects",
                element: (
                    <SuspenseWrapper fallback={<ProjectsSkeleton />}>
                        <Projects />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "/experience",
                element: (
                    <SuspenseWrapper fallback={<ExperienceSkeleton />}>
                        <Experience />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "/contact",
                element: (
                    <SuspenseWrapper fallback={<ContactSkeleton />}>
                        <Contact />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "/blog",
                element: (
                    <SuspenseWrapper fallback={<BlogSkeleton />}>
                        {/* <Blog /> */}
                        <div className="bg-mesh min-h-screen w-full display-md text-primary text-center section-y">
                            Blog coming soon
                        </div>
                    </SuspenseWrapper>
                ),
            },

            {
                path: "/google",
                element: (
                    <SuspenseWrapper fallback={<MeetingSchedulerSkeleton />}>
                        <MeetingScheduler />
                    </SuspenseWrapper>
                ),
            },
        ],
    },
]);
