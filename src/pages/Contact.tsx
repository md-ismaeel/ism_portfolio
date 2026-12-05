import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare, Send, User } from "lucide-react";
import { Input, Textarea } from "@/components/ui/InputField";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { SITE_CONFIG, socialLinks } from "@/data/constants";
import { trackSpotlight } from "@/hooks/use-pointer-effects";
import { EASE_OUT_EXPO } from "@/motion/ease";

interface FormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;
type TouchedFields = Partial<Record<keyof FormData, boolean>>;

const validateField = (name: string, value: string): string | null => {
    switch (name) {
        case "name":
            if (!value.trim()) return "Name is required";
            if (value.trim().length < 2) return "Name must be at least 2 characters";
            if (!/^[a-zA-Z\s'-]+$/.test(value.trim())) return "Name can only contain letters";
            return null;
        case "email":
            if (!value.trim()) return "Email is required";
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Please enter a valid email";
            return null;
        case "subject":
            if (!value.trim()) return "Subject is required";
            if (value.trim().length < 5) return "Subject must be at least 5 characters";
            return null;
        case "message":
            if (!value.trim()) return "Message is required";
            if (value.trim().length < 20) return "Message must be at least 20 characters";
            return null;
        default:
            return null;
    }
};

const emptyForm: FormData = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
    const [formData, setFormData] = useState<FormData>(emptyForm);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touchedFields, setTouchedFields] = useState<TouchedFields>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const handleBlur = (fieldName: keyof FormData) => {
        setTouchedFields((prev) => ({ ...prev, [fieldName]: true }));
        const error = validateField(fieldName, formData[fieldName]);
        setErrors((prev) => ({ ...prev, [fieldName]: error || "" }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setTouchedFields({ name: true, email: true, subject: true, message: true });

        const newErrors: FormErrors = {};
        (Object.keys(formData) as (keyof FormData)[]).forEach((key) => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        setIsSubmitting(true);
        try {
            // Simulated send (no backend is wired up yet).
            await new Promise((resolve) => setTimeout(resolve, 2000));
            setShowSuccess(true);
            setFormData(emptyForm);
            setTouchedFields({});
            setErrors({});
            setTimeout(() => setShowSuccess(false), 5000);
        } catch (error) {
            console.error("Form submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="relative section-y overflow-hidden pt-36 md:pt-44">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-x-0 top-0 h-[40rem] bg-grid" />
                <div className="aurora-blob -top-40 -left-40 size-[30rem]" style={{ background: "var(--aurora-1)" }} />
                <div
                    className="aurora-blob top-40 -right-40 size-[26rem]"
                    style={{ background: "var(--aurora-2)", animationDelay: "-8s" }}
                />
            </div>

            <div className="container-wide grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
                {/* Intro + direct contact */}
                <div className="flex flex-col">
                    <SectionHeading
                        as="h1"
                        align="left"
                        eyebrow="Contact"
                        title="Let's start a"
                        accent="conversation"
                        description="Have a question, a project or just want to say hi? Drop a message and I'll get back to you within 24 hours."
                        className="mb-10 md:mb-12"
                    />

                    <Reveal delay={0.2} className="flex flex-col gap-3">
                        <a
                            href={`mailto:${SITE_CONFIG.author.email}`}
                            onPointerMove={trackSpotlight}
                            className="spotlight card-modern group flex items-center justify-between gap-4 rounded-2xl p-5"
                        >
                            <span className="relative z-10 flex items-center gap-4">
                                <span className="flex size-11 items-center justify-center rounded-xl bg-foreground text-background">
                                    <Mail className="size-4" />
                                </span>
                                <span className="flex flex-col">
                                    <span className="eyebrow text-[0.62rem]">Email me</span>
                                    <span className="text-sm font-medium break-all text-foreground">
                                        {SITE_CONFIG.author.email}
                                    </span>
                                </span>
                            </span>
                            <ArrowUpRight className="relative z-10 size-5 shrink-0 text-foreground-muted transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:text-foreground" />
                        </a>

                        <div className="grid grid-cols-2 gap-3">
                            {socialLinks
                                .filter((link) => link.name !== "Email")
                                .map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onPointerMove={trackSpotlight}
                                        className="spotlight card-modern group flex items-center gap-3 rounded-2xl p-4"
                                    >
                                        <link.icon className="relative z-10 size-4 text-foreground-secondary transition-colors group-hover:text-foreground" />
                                        <span className="relative z-10 text-sm font-medium text-foreground-secondary transition-colors group-hover:text-foreground">
                                            {link.name}
                                        </span>
                                        <ArrowUpRight className="relative z-10 ml-auto size-3.5 text-foreground-muted opacity-0 transition-all duration-300 group-hover:opacity-100" />
                                    </a>
                                ))}
                        </div>
                    </Reveal>
                </div>

                {/* Form */}
                <Reveal delay={0.1}>
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="card-modern flex flex-col gap-6 rounded-[1.75rem] p-6 sm:p-9"
                    >
                        <div className="flex flex-col gap-1.5">
                            <h2 className="heading-md">Send a message</h2>
                            <p className="caption">All fields are required.</p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <Input
                                name="name"
                                label="Name"
                                placeholder="Your name"
                                value={formData.name}
                                onChange={handleInputChange}
                                onBlur={() => handleBlur("name")}
                                error={errors.name}
                                touched={touchedFields.name}
                                icon={<User />}
                                required
                            />
                            <Input
                                name="email"
                                type="email"
                                label="Email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleInputChange}
                                onBlur={() => handleBlur("email")}
                                error={errors.email}
                                touched={touchedFields.email}
                                icon={<Mail />}
                                required
                            />
                        </div>

                        <Input
                            name="subject"
                            label="Subject"
                            placeholder="What's this about?"
                            value={formData.subject}
                            onChange={handleInputChange}
                            onBlur={() => handleBlur("subject")}
                            error={errors.subject}
                            touched={touchedFields.subject}
                            icon={<MessageSquare />}
                            required
                        />

                        <Textarea
                            name="message"
                            label="Message"
                            placeholder="Tell me about your project, timeline and goals…"
                            value={formData.message}
                            onChange={handleInputChange}
                            onBlur={() => handleBlur("message")}
                            error={errors.message}
                            touched={touchedFields.message}
                            maxLength={1000}
                            rows={6}
                            required
                        />

                        <Button
                            type="submit"
                            size="lg"
                            loading={isSubmitting}
                            className="w-full"
                            iconRight={!isSubmitting ? <Send className="size-4" /> : undefined}
                        >
                            {isSubmitting ? "Sending…" : "Send message"}
                        </Button>

                        <AnimatePresence>
                            {showSuccess && (
                                <motion.div
                                    role="status"
                                    className="flex items-center gap-3 rounded-2xl border border-green-500/30 bg-green-500/10 p-4"
                                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                                >
                                    <CheckCircle2 className="size-5 shrink-0 text-green-500" />
                                    <div>
                                        <p className="text-sm font-semibold text-green-700 dark:text-green-300">
                                            Message sent successfully!
                                        </p>
                                        <p className="text-xs text-green-700/80 dark:text-green-400/80">
                                            I'll get back to you within 24 hours.
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
