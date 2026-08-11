import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { courses } from "@/data/courses";
import { cn } from "@/lib/utils";

const phoneRegex = /^[+]?[0-9\s-]{10,15}$/;

const baseSchema = {
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address").max(120),
  course: z.string().min(1, "Please select a course"),
  message: z.string().trim().max(800, "Message is too long").optional().or(z.literal("")),
};

const contactSchema = z.object(baseSchema);

const applySchema = z.object({
  ...baseSchema,
  age: z
    .string()
    .trim()
    .regex(/^\d{2}$/, "Enter a valid age")
    .refine((v) => Number(v) >= 15 && Number(v) <= 45, "Age must be between 15 and 45"),
  qualification: z.string().trim().min(2, "Please enter your qualification").max(80),
  city: z.string().trim().min(2, "Please enter your city").max(60),
});

export type EnquiryVariant = "contact" | "apply";

type FormValues = {
  name: string;
  phone: string;
  email: string;
  course: string;
  message?: string;
  age?: string;
  qualification?: string;
  city?: string;
};

/**
 * Frontend-only submission. Replace `submitEnquiry` with a real API/email
 * service call when a backend is connected.
 */
async function submitEnquiry(payload: Record<string, unknown>) {
  console.info("Enquiry submitted", payload);
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { ok: true };
}

export function EnquiryForm({
  variant = "contact",
  defaultCourse = "",
  className,
}: {
  variant?: EnquiryVariant;
  defaultCourse?: string;
  className?: string;
}) {
  const isApply = variant === "apply";
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const form = useForm<FormValues>({
    resolver: zodResolver((isApply ? applySchema : contactSchema) as never),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      course: defaultCourse,
      message: "",
      ...(isApply ? { age: "", qualification: "", city: "" } : {}),
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    try {
      await submitEnquiry({ ...values, type: variant });
      setStatus("success");
      reset({ name: "", phone: "", email: "", course: defaultCourse, message: "" });
    } catch {
      setStatus("error");
    }
  });

  if (status === "success") {
    return (
      <div
        className={cn(
          "border-border/70 shadow-soft rounded-3xl border bg-card p-10 text-center",
          className,
        )}
        role="status"
      >
        <CheckCircle2 className="text-primary mx-auto size-12" />
        <h3 className="mt-5 text-xl font-extrabold">Thank you — we&apos;ve received your details</h3>
        <p className="text-muted-foreground mx-auto mt-3 max-w-sm text-sm">
          Our admission team will get in touch with you shortly during office hours.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Submit another response
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn(
        "border-border/70 shadow-soft space-y-5 rounded-3xl border bg-card p-6 sm:p-8",
        className,
      )}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name?.message}>
          <Input placeholder="Your full name" {...register("name")} />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <Input type="tel" placeholder="+91 00000 00000" {...register("phone")} />
        </Field>
        <Field label="Email" error={errors.email?.message} className={isApply ? "" : "sm:col-span-2"}>
          <Input type="email" placeholder="you@example.com" {...register("email")} />
        </Field>
        {isApply ? (
          <>
            <Field label="Age" error={errors.age?.message}>
              <Input inputMode="numeric" placeholder="18" {...register("age")} />
            </Field>
            <Field label="Qualification" error={errors.qualification?.message}>
              <Input placeholder="e.g. 10+2 / Graduate" {...register("qualification")} />
            </Field>
            <Field label="City" error={errors.city?.message}>
              <Input placeholder="Your city" {...register("city")} />
            </Field>
          </>
        ) : null}
        <Field
          label="Course Interested In"
          error={errors.course?.message}
          className={isApply ? "sm:col-span-2" : "sm:col-span-2"}
        >
          <select
            {...register("course")}
            className="border-input focus-visible:ring-ring h-11 w-full rounded-xl border bg-background px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
          >
            <option value="">Select a course</option>
            {courses.map((course) => (
              <option key={course.slug} value={course.title}>
                {course.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet — need guidance</option>
          </select>
        </Field>
        <Field label="Message" error={errors.message?.message} className="sm:col-span-2" optional>
          <Textarea rows={4} placeholder="Tell us how we can help" {...register("message")} />
        </Field>
      </div>

      {status === "error" ? (
        <p className="text-destructive text-sm font-medium" role="alert">
          Something went wrong. Please try again or call us directly.
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
        {isApply ? "Submit Application Enquiry" : "Send Enquiry"}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
  className,
  optional,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
  className?: string | undefined;
  optional?: boolean | undefined;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label className="text-xs font-bold tracking-wide uppercase">
        {label}
        {optional ? <span className="text-muted-foreground ml-1 font-medium">(optional)</span> : null}
      </Label>
      {children}
      {error ? (
        <p className="text-destructive text-xs font-medium" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
