import type { ChangeEvent, ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/clsx/cn";

const fieldBase =
    "w-full rounded-2xl border bg-background/60 text-sm text-foreground placeholder:text-foreground-muted/70 transition-[border-color,box-shadow,background-color] duration-300 outline-none disabled:cursor-not-allowed disabled:opacity-60";

const fieldState = (hasError: boolean, isSuccess: boolean) =>
    cn(
        hasError
            ? "border-red-500/60 focus:shadow-[0_0_0_4px_rgba(239,68,68,0.12)]"
            : isSuccess
              ? "border-green-500/50 focus:shadow-[0_0_0_4px_rgba(34,197,94,0.12)]"
              : "border-border hover:border-border-strong focus:border-primary/60 focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_14%,transparent)]",
        "focus:bg-background",
    );

function Label({ name, label, required, aside }: { name: string; label: string; required?: boolean; aside?: ReactNode }) {
    return (
        <div className="flex items-center justify-between">
            <label htmlFor={name} className="eyebrow text-[0.68rem] text-foreground-secondary">
                {label}
                {required && <span className="ml-1 text-primary">*</span>}
            </label>
            {aside}
        </div>
    );
}

function ErrorMessage({ show, message }: { show: boolean; message?: string }) {
    return (
        <AnimatePresence initial={false}>
            {show && message && (
                <motion.p

                    className="flex items-center gap-1.5 overflow-hidden pl-1 text-xs font-medium text-red-500"
                    initial={{ opacity: 0, height: 0, y: -4 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                >
                    <AlertCircle className="size-3.5 shrink-0" />
                    {message}
                </motion.p>
            )}
        </AnimatePresence>
    );
}

function StatusIcon({ hasError, isSuccess, className }: { hasError: boolean; isSuccess: boolean; className?: string }) {
    return (
        <AnimatePresence>
            {(hasError || isSuccess) && (
                <motion.span
                    key={hasError ? "error" : "ok"}
                    className={cn("pointer-events-none absolute right-4", className)}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                >
                    {hasError ? (
                        <AlertCircle className="size-4 text-red-500" />
                    ) : (
                        <CheckCircle2 className="size-4 text-green-500" />
                    )}
                </motion.span>
            )}
        </AnimatePresence>
    );
}

interface InputProps {
    name: string;
    label?: string;
    placeholder?: string;
    type?: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    onBlur?: () => void;
    error?: string;
    touched?: boolean;
    icon?: ReactNode;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

export function Input({
    name,
    label,
    placeholder,
    type = "text",
    value,
    onChange,
    onBlur,
    error,
    touched,
    icon,
    required,
    disabled,
    className,
}: InputProps) {
    const hasError = Boolean(error && touched);
    const isSuccess = Boolean(!error && touched && value);

    return (
        <div className="flex w-full flex-col gap-2.5">
            {label && <Label name={name} label={label} required={required} />}

            <div className="group relative flex items-center">
                {icon && (
                    <span className="pointer-events-none absolute left-4 text-foreground-muted transition-colors duration-300 group-focus-within:text-primary [&>svg]:size-4">
                        {icon}
                    </span>
                )}
                <input
                    type={type}
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    disabled={disabled}
                    aria-invalid={hasError}
                    className={cn(fieldBase, fieldState(hasError, isSuccess), "py-3.5 pr-11", icon ? "pl-11" : "pl-4", className)}
                />
                <StatusIcon hasError={hasError} isSuccess={isSuccess} />
            </div>

            <ErrorMessage show={hasError} message={error} />
        </div>
    );
}

interface TextareaProps {
    name: string;
    label?: string;
    placeholder?: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    onBlur?: () => void;
    error?: string;
    touched?: boolean;
    required?: boolean;
    disabled?: boolean;
    maxLength?: number;
    rows?: number;
    className?: string;
}

export function Textarea({
    name,
    label,
    placeholder,
    value,
    onChange,
    onBlur,
    error,
    touched,
    required,
    disabled,
    maxLength = 1000,
    rows = 6,
    className,
}: TextareaProps) {
    const hasError = Boolean(error && touched);
    const isSuccess = Boolean(!error && touched && value);
    const ratio = value.length / maxLength;

    return (
        <div className="flex w-full flex-col gap-2.5">
            {label && (
                <Label
                    name={name}
                    label={label}
                    required={required}
                    aside={
                        <span
                            className={cn(
                                "font-mono text-[0.68rem] tabular-nums",
                                ratio > 0.95 ? "text-red-500" : ratio > 0.8 ? "text-orange-500" : "text-foreground-muted",
                            )}
                        >
                            {value.length}/{maxLength}
                        </span>
                    }
                />
            )}

            <div className="relative">
                <textarea
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    disabled={disabled}
                    maxLength={maxLength}
                    rows={rows}
                    aria-invalid={hasError}
                    className={cn(fieldBase, fieldState(hasError, isSuccess), "resize-none px-4 py-3.5 pr-11", className)}
                />
                <StatusIcon hasError={hasError} isSuccess={isSuccess} className="top-4" />
            </div>

            <ErrorMessage show={hasError} message={error} />
        </div>
    );
}
