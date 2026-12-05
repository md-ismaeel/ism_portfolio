import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CalendarCheck, Clock, ExternalLink, RotateCcw, Video } from "lucide-react";
import { DurationOption } from "@/utils/meet/DurationOption";
import { DatePicker } from "@/utils/meet/DatePicker";
import { TimePicker } from "@/utils/meet/TimePicker";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/motion/ease";

const perks = [
    { icon: Video, text: "Google Meet video call" },
    { icon: Clock, text: "Quick 15 or 30 minute slots" },
    { icon: CalendarCheck, text: "Adds straight to your calendar" },
];

export default function MeetingScheduler() {
    const [duration, setDuration] = useState<number>(30);
    const [date, setDate] = useState<string>("");
    const [time, setTime] = useState<string>("");
    const [generatedLink, setGeneratedLink] = useState<string>("");

    const handleGenerate = () => {
        if (!date || !time) return;

        const [hours, minutes] = time.split(":").map(Number);
        const startDateTime = new Date(date);
        startDateTime.setHours(hours, minutes, 0, 0);

        const endDateTime = new Date(startDateTime.getTime() + duration * 60000);

        const formatGoogleDate = (d: Date) => {
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, "0");
            const day = String(d.getDate()).padStart(2, "0");
            const hrs = String(d.getHours()).padStart(2, "0");
            const mins = String(d.getMinutes()).padStart(2, "0");
            const secs = String(d.getSeconds()).padStart(2, "0");
            return `${year}${month}${day}T${hrs}${mins}${secs}`;
        };

        const params = new URLSearchParams({
            action: "TEMPLATE",
            text: `Client Meeting (${duration} min)`,
            dates: `${formatGoogleDate(startDateTime)}/${formatGoogleDate(endDateTime)}`,
            details: `Video conference meeting via Google Meet.\nDuration: ${duration} minutes.\nScheduled for: ${new Date(date).toLocaleDateString()} at ${time}`,
            add: "",
        });

        setGeneratedLink(`https://calendar.google.com/calendar/render?${params.toString()}&add=conferenceData`);
    };

    const summary =
        date && time
            ? `${new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
              })} · ${time} · ${duration} min`
            : "";

    return (
        <section id="book-a-call" className="relative section-y">
            <div className="container-wide">
                <div className="relative rounded-[2rem] border border-border bg-card p-6 shadow-card sm:p-10 lg:p-16">
                    {/* Background is clipped separately so the pickers can overflow the card */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                        <div className="absolute inset-0 bg-grid opacity-70" />
                        <div className="aurora-blob -top-40 -right-32 size-[28rem]" style={{ background: "var(--aurora-1)" }} />
                        <div
                            className="aurora-blob -bottom-48 -left-24 size-[24rem]"
                            style={{ background: "var(--aurora-2)", animationDelay: "-9s" }}
                        />
                    </div>

                    <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                        <div>
                            <SectionHeading
                                align="left"
                                index="04"
                                eyebrow="Book a call"
                                title="Let's make it"
                                accent="worth it"
                                description="Since you've made it this far, why not take a moment to connect? Pick a time that works for you and get a video call set up instantly."
                                className="mb-8 md:mb-10"
                            />
                            <ul className="flex flex-col gap-3">
                                {perks.map(({ icon: Icon, text }, i) => (
                                    <motion.li
                                        key={text}
                                        className="flex items-center gap-3 text-sm text-foreground-secondary"
                                        initial={{ opacity: 0, x: -16 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.3 + i * 0.08 }}
                                    >
                                        <span className="flex size-8 items-center justify-center rounded-full border border-border bg-background/60">
                                            <Icon className="size-3.5 text-primary" />
                                        </span>
                                        {text}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        <Reveal delay={0.15} className="relative z-30">
                            <div className="flex flex-col gap-6 rounded-3xl border border-border bg-background/50 p-5 backdrop-blur-xl sm:p-7">
                                <div className="flex flex-col gap-3">
                                    <span className="eyebrow">Duration</span>
                                    <div role="radiogroup" className="grid grid-cols-2 gap-1 rounded-full border border-border bg-background/60 p-1">
                                        <DurationOption value={15} label="15 min" isSelected={duration === 15} onClick={setDuration} />
                                        <DurationOption value={30} label="30 min" isSelected={duration === 30} onClick={setDuration} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="flex flex-col gap-3">
                                        <span className="eyebrow">Date</span>
                                        <DatePicker selectedDate={date} onSelect={setDate} />
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <span className="eyebrow">Time</span>
                                        <TimePicker selectedTime={time} onSelect={setTime} />
                                    </div>
                                </div>

                                <div className="border-t border-border pt-6">
                                    <AnimatePresence mode="wait" initial={false}>
                                        {!generatedLink ? (
                                            <motion.div
                                                key="generate"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                                            >
                                                <Button
                                                    onClick={handleGenerate}
                                                    disabled={!date || !time}
                                                    size="lg"
                                                    className="w-full"
                                                    iconRight={<ArrowRight className="size-4" />}
                                                >
                                                    Generate meeting link
                                                </Button>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="result"
                                                className="flex flex-col gap-3"
                                                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                                            >
                                                <p className="text-center font-mono text-xs text-foreground-muted">{summary}</p>
                                                <Button
                                                    href={generatedLink}
                                                    size="lg"
                                                    className="w-full"
                                                    icon={<ExternalLink className="size-4" />}
                                                >
                                                    Open in Google Calendar
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="w-full"
                                                    onClick={() => setGeneratedLink("")}
                                                    icon={<RotateCcw className="size-3.5" />}
                                                >
                                                    Reset &amp; create new
                                                </Button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
