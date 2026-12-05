import { ArrowLeft } from "lucide-react";
import { Reveal, SplitWords } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

export default function ComingSoon() {
    return (
        <section className="relative flex min-h-[85svh] items-center overflow-hidden pt-32 pb-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-grid" />
                <div className="aurora-blob top-10 left-1/4 size-[28rem]" style={{ background: "var(--aurora-1)" }} />
                <div
                    className="aurora-blob right-1/4 bottom-24 size-[24rem]"
                    style={{ background: "var(--aurora-3)", animationDelay: "-10s" }}
                />
                <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-background" />
            </div>

            <div className="container-content flex flex-col items-center gap-7 text-center">
                <Reveal blur={false} y={12}>
                    <span className="chip glass bg-surface py-1.5 pr-3.5 pl-2.5">
                        <span className="pulse-dot" />
                        In the works
                    </span>
                </Reveal>

                <h1 className="display-xl">
                    <SplitWords text="Blog" />{" "}
                    <SplitWords text="coming soon" wordClassName="serif-italic gradient-text pr-[0.08em]" delay={0.08} />
                </h1>

                <Reveal delay={0.25} className="max-w-xl">
                    <p className="body-lg">
                        Notes on React, full-stack architecture and the craft of building for the web. Check back soon.
                    </p>
                </Reveal>

                <Reveal delay={0.35}>
                    <Button href="/" variant="secondary" icon={<ArrowLeft className="size-4" />}>
                        Back home
                    </Button>
                </Reveal>
            </div>
        </section>
    );
}
