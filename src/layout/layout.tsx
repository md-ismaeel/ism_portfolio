import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "motion/react";
import TopToScroll from "@/components/common/TopToScroll";
import PortfolioIntro from "@/components/intro/PortfolioIntro";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { Cursor } from "@/components/effects/Cursor";
import { scrollToTop } from "@/lib/smooth-scroll";
import { EASE_OUT_EXPO } from "@/motion/ease";

export default function RootLayout() {
    const { pathname } = useLocation();

    // Start every route at the top.
    useEffect(() => {
        scrollToTop(true);
    }, [pathname]);

    return (
        <MotionConfig reducedMotion="user">
            <SmoothScroll />
            <PortfolioIntro />
            <Cursor />
            <Header />

            {/* Each route fades and rises in */}
            <motion.main
                key={pathname}
                className="relative min-h-screen"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            >
                <Outlet />
            </motion.main>

            <Footer />
            <TopToScroll />
        </MotionConfig>
    );
}
