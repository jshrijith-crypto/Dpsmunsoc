import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type DefaultValues, type FieldPath, type UseFormReturn } from "react-hook-form";
import { ArrowUpRight, CheckCircle2, ChevronLeft, Loader2 } from "lucide-react";
import { Link } from "wouter";
import {
  futureMunCommittees,
  futureMunInstitutionCategories,
  futureMunRegistrationSchema,
  type FutureMunRegistrationValues,
} from "@workspace/api-zod";
import futureMunLogo from "@assets/FMUN_logo_transparent_1781434850755.png";
import PageBackdrop from "@/components/layout/PageBackdrop";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const introPath = "/register/future-mun";
const formPath = "/register/future-mun/individual";
const fieldClass = "bg-black/20 border-white/10 h-12";
const labelClass = "text-xs uppercase tracking-widest text-muted-foreground";
const sectionClass = "text-xs uppercase tracking-widest text-primary";
const actionClass = "h-12 uppercase tracking-widest font-medium";
const preferenceNames = ["First", "Second", "Third"] as const;
const preferenceIndexes = [0, 1, 2] as const;
const committees = Object.entries(futureMunCommittees).map(([code, agenda]) => ({
  value: code, label: agenda ? `${code} — ${agenda}` : code,
}));

const steps = [
  { title: "Personal Information", fields: ["email", "name", "emailId", "phone", "age"] },
  { title: "Academic Information", fields: ["munExperience", "institutionCategory", "college"] },
  { title: "Committee & Portfolio Preferences", fields: ["preferences"] },
  { title: "Accommodation & Confirmation", fields: ["accommodation"] },
] satisfies { title: string; fields: FieldPath<FutureMunRegistrationValues>[] }[];

const emptyPreference = (): { portfolios: [string, string, string] } => ({ portfolios: ["", "", ""] });
const defaultValues: DefaultValues<FutureMunRegistrationValues> = {
  email: "",
  name: "",
  emailId: "",
  phone: "",
  munExperience: "",
  college: "",
  preferences: [emptyPreference(), emptyPreference(), emptyPreference()],
};

function RegistrationLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-32">
      <PageBackdrop />
      <div className="container mx-auto px-4 md:px-8">
        <Link href="/register" className="mb-8 flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Back to Event Selection
        </Link>
        <div className="mx-auto max-w-3xl">
          <header className="mb-12 text-center">
            <div className={`${sectionClass} mb-3 font-medium`}>Future Model United Nations</div>
            <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl">{title}</h1>
            <p className="font-light text-muted-foreground">{subtitle}</p>
          </header>
          <Card className="border-white/10 bg-white/[0.02] backdrop-blur-sm">
            <CardContent className="p-5 sm:p-8 md:p-12">{children}</CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function EarlyBirdFees() {
  return (
    <div className="space-y-5">
      <section>
        <h3 className={`${sectionClass} mb-2`}>Early Bird — Without Accommodation</h3>
        <ul className="space-y-1 text-sm leading-relaxed text-muted-foreground">
          <li>FMUN 2027 Christites — <strong className="text-foreground">₹1,400</strong></li>
          <li>FMUN 2027 External — <strong className="text-foreground">₹1,600</strong> (Including GST)</li>
        </ul>
      </section>
      <section>
        <h3 className={`${sectionClass} mb-2`}>Early Bird — With Accommodation</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          FMUN 2027 (Accommodation — Early Bird + 2 nights, 3 days) — <strong className="text-foreground">₹3,488</strong> (Including GST)
        </p>
      </section>
    </div>
  );
}

const resources = [
  ["Portfolio Matrix", "https://docs.google.com/spreadsheets/d/1fzkXxjbc6qWPJDH02tm_ywkonO0HyWk-9_cyOtk12J0/edit?usp=drivesdk"],
  ["Conference Brochure", "https://go.fliplink.me/view/61A2F3D3-7B8A-4BDF-87B2-7604F3641A97"],
] as const;

export function FutureMUNRegistrationIntro() {
  return (
    <RegistrationLayout title="Future MUN 2027 — Early Bird Registration" subtitle="Future Model United Nations — 11th Edition">
      <div className="space-y-8">
        <section className="space-y-4">
          <img src={futureMunLogo} alt="Future MUN" className="mx-auto h-auto w-44 object-contain sm:w-52" />
          <h2 className={sectionClass}>Conference Information</h2>
          <p className="text-sm leading-relaxed text-foreground">
            January 27–29, 2027<br />Organised by the Department of Professional Studies, CHRIST (Deemed to be University).
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The eleventh edition of Future Model United Nations (FutureMUN'27), the flagship conference organised by the Department of Professional Studies, CHRIST (Deemed to be University), is scheduled to take place from January 27th to 29th, 2027. Recognized as one of the largest Model United Nations conferences in the South Indian circuit, FutureMUN brings together delegates from across the country, providing a dynamic platform for diplomatic engagement, intellectual discourse, and meaningful deliberation. The conference aims to cultivate essential skills in diplomacy, critical thinking, negotiation, and global awareness, empowering young minds to engage with contemporary international issues.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {resources.map(([label, url]) => (
              <Button key={url} asChild variant="outline" className={`${actionClass} gap-2 border-primary/25 bg-black/20`}>
                <a href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
              </Button>
            ))}
          </div>
        </section>
        <div className="border-t border-white/10 pt-8"><EarlyBirdFees /></div>
        <section className="space-y-2 border-t border-white/10 pt-8">
          <h2 className={sectionClass}>Registration Enquiries</h2>
          <p className="text-sm">Pranav Menon — <a className="text-primary hover:underline" href="tel:+917019600331">+91 70196 00331</a></p>
          <p className="text-sm">Adharsh Arjun — <a className="text-primary hover:underline" href="tel:+919606178928">+91 96061 78928</a></p>
        </section>
        <Button asChild className={`${actionClass} w-full`}><Link href={formPath}>Begin Registration</Link></Button>
      </div>
    </RegistrationLayout>
  );
}

type RegistrationForm = UseFormReturn<FutureMunRegistrationValues>;
type RegistrationField = FieldPath<FutureMunRegistrationValues>;

function TextField({ form, name, label, type = "text", hint }: {
  form: RegistrationForm; name: RegistrationField; label: string;
  type?: "text" | "email" | "tel" | "number" | "textarea"; hint?: string;
}) {
  return (
    <FormField control={form.control} name={name} render={({ field }) => {
      const value = typeof field.value === "string" || (typeof field.value === "number" && Number.isFinite(field.value))
        ? field.value : "";
      return (
        <FormItem className="min-w-0">
          <FormLabel className={labelClass}>{label}</FormLabel>
          <FormControl>
            {type === "textarea" ? (
              <Textarea {...field} value={value} required className="min-h-[100px] resize-y border-white/10 bg-black/20" />
            ) : type === "number" ? (
              <Input {...field} value={value} type="number" min={0} step="any" required className={fieldClass}
                onChange={(event) => field.onChange(event.target.valueAsNumber)} />
            ) : (
              <Input {...field} value={value} type={type} required className={fieldClass} />
            )}
          </FormControl>
          {hint && <FormDescription>{hint}</FormDescription>}
          <FormMessage />
        </FormItem>
      );
    }} />
  );
}

function ChoiceField({ form, name, label, placeholder, options, compact = false }: {
  form: RegistrationForm; name: RegistrationField; label: string; placeholder: string;
  options: readonly { value: string; label: string }[]; compact?: boolean;
}) {
  return (
    <FormField control={form.control} name={name} render={({ field }) => (
      <FormItem className="min-w-0">
        <FormLabel className={labelClass}>{label}</FormLabel>
        <Select onValueChange={field.onChange} value={typeof field.value === "string" ? field.value : ""} required>
          <FormControl>
            <SelectTrigger ref={field.ref} onBlur={field.onBlur} className={fieldClass}>
              <SelectValue placeholder={placeholder}>{compact ? field.value as string : undefined}</SelectValue>
            </SelectTrigger>
          </FormControl>
          <SelectContent className="w-[var(--radix-select-trigger-width)] min-w-0 max-w-[calc(100vw-2rem)]">
            {options.map(({ value, label }) => (
              <SelectItem key={value} value={value} className="whitespace-normal break-words py-2 leading-snug">{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {compact && typeof field.value === "string" && futureMunCommittees[field.value as keyof typeof futureMunCommittees] && (
          <FormDescription>{futureMunCommittees[field.value as keyof typeof futureMunCommittees]}</FormDescription>
        )}
        <FormMessage />
      </FormItem>
    )} />
  );
}

function ReviewSection({ label, lines, onEdit }: {
  label: string; lines: [string, ReactNode][]; onEdit?: () => void;
}) {
  return (
    <section className="space-y-3 border-t border-white/10 pt-4">
      <div className="flex items-center justify-between gap-3">
        <h4 className={sectionClass}>{label}</h4>
        {onEdit && <Button type="button" variant="ghost" size="sm" onClick={onEdit} aria-label={`Edit ${label}`}>Edit</Button>}
      </div>
      <dl className="space-y-2 text-sm">
        {lines.map(([name, value]) => (
          <div key={name} className="grid gap-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
            <dt className="text-muted-foreground">{name}</dt>
            <dd className="break-words">{value || "—"}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function RegistrationReview({ values, changeStep }: {
  values: FutureMunRegistrationValues; changeStep: (step: number) => void;
}) {
  return (
    <div className="space-y-5">
      <h3 className="font-serif text-xl">Review Your Registration</h3>
      <ReviewSection label="Personal Information" onEdit={() => changeStep(0)} lines={[
        ["Email", values.email], ["Full Name", values.name], ["Email ID", values.emailId],
        ["Contact Number (WhatsApp Enabled)", values.phone], ["Age", values.age],
      ]} />
      <ReviewSection label="Academic Information" onEdit={() => changeStep(1)} lines={[
        ["MUN Experience (EB + Delegate)", values.munExperience],
        ["School/University/Institute", values.institutionCategory], ["Name of the Institution", values.college],
      ]} />
      <ReviewSection label="Committee & Portfolio Preferences" onEdit={() => changeStep(2)} lines={
        values.preferences.flatMap(({ committee, portfolios }, index): [string, ReactNode][] => [
          [`Committee Preference ${index + 1}`, committee],
          [`Portfolios for Preference ${index + 1}`, <ol className="list-decimal space-y-1 pl-5">{portfolios.map((value, i) => <li key={i}>{value}</li>)}</ol>],
        ])
      } />
      <ReviewSection label="Accommodation" lines={[["Do you require Accommodation (2 nights, 3 days)?", values.accommodation]]} />
    </div>
  );
}

export function FutureMUNRegistrationForm() {
  const [step, setStep] = useState(0);
  const [reference, setReference] = useState("");
  const [submitError, setSubmitError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const submitting = useRef(false);
  const form = useForm<FutureMunRegistrationValues>({
    defaultValues,
    resolver: zodResolver(futureMunRegistrationSchema),
    shouldUnregister: false,
    mode: "onChange",
  });
  const current = steps[step];
  const final = step === steps.length - 1;

  function changeStep(next: number) {
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    });
  }

  async function advance() {
    if (await form.trigger(current.fields, { shouldFocus: true })) changeStep(step + 1);
  }

  async function submit(values: FutureMunRegistrationValues) {
    if (submitting.current) return;
    submitting.current = true;
    setSubmitError("");
    try {
      const response = await fetch("/api/register/future-mun", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values),
      });
      const result = await response.json() as {
        success?: boolean; id?: string; error?: string; details?: { field: string; message: string }[];
      };
      if (!response.ok || !result.success || typeof result.id !== "string" || !result.id) {
        let firstInvalidStep = steps.length;
        if (response.status === 400 && Array.isArray(result.details)) {
          for (const detail of result.details) {
            const topLevel = detail.field.split(".")[0];
            const index = steps.findIndex(({ fields }) => fields.some((field) => field === topLevel));
            if (index < 0) continue;
            form.setError(detail.field as RegistrationField, { type: "server", message: detail.message });
            firstInvalidStep = Math.min(firstInvalidStep, index);
          }
        }
        if (firstInvalidStep < steps.length) changeStep(firstInvalidStep);
        setSubmitError(result.error ?? "Registration could not be submitted. Please try again.");
        return;
      }
      setReference(result.id);
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch {
      setSubmitError("Registration could not be submitted. Please try again.");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <RegistrationLayout title="Future MUN 2027" subtitle="Early Bird Individual Registration">
      {reference ? (
        <div role="status" className="flex flex-col items-center gap-4 py-10 text-center sm:py-16">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/20">
            <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-primary" />
          </div>
          <h2 className="font-serif text-3xl">Registration Received</h2>
          <p className="text-muted-foreground">Your Future MUN 2027 registration has been submitted.</p>
          <p className="break-all font-mono text-xs text-muted-foreground">Reference ID: {reference}</p>
          <Button asChild variant="outline" className="mt-4 border-white/20"><Link href={introPath}>Back to Conference Information</Link></Button>
        </div>
      ) : (
        <Form {...form}>
          <form noValidate className="space-y-8" onSubmit={final ? form.handleSubmit(submit) : (event) => {
            event.preventDefault();
            void advance();
          }}>
            <div className="space-y-3 border-b border-white/10 pb-6">
              <div className={labelClass}>Step {step + 1} of {steps.length}</div>
              <div role="progressbar" aria-label="Registration progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={step + 1}
                className="grid grid-cols-4 gap-2">
                {steps.map(({ title }, i) => <div key={title} className={`h-1 rounded-full ${i <= step ? "bg-primary" : "bg-white/10"}`} />)}
              </div>
            </div>
            <h2 ref={heading} tabIndex={-1} className={`${sectionClass} scroll-mt-28 focus:outline-none`}>{current.title}</h2>
            {step === 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                <TextField form={form} name="email" label="Email" type="email" hint="Email recorded with this registration." />
                <TextField form={form} name="name" label="Full Name" />
                <TextField form={form} name="emailId" label="Email ID" type="email" />
                <TextField form={form} name="phone" label="Contact Number (WhatsApp Enabled)" type="tel" />
                <TextField form={form} name="age" label="Age" type="number" />
              </div>
            )}
            {step === 1 && (
              <div className="space-y-6">
                <TextField form={form} name="munExperience" label="MUN Experience (EB + Delegate)" type="textarea" />
                <div className="grid gap-6 md:grid-cols-2">
                  <ChoiceField form={form} name="institutionCategory" label="School/University/Institute" placeholder="Select category"
                    options={futureMunInstitutionCategories.map((value) => ({ value, label: value }))} />
                  <TextField form={form} name="college" label="Name of the Institution" />
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                {preferenceNames.map((label, position) => {
                  const index = preferenceIndexes[position];
                  return (
                    <fieldset key={label} className="min-w-0 space-y-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-6">
                      <legend className={`${sectionClass} px-2`}>{label} Preference</legend>
                      <ChoiceField form={form} name={`preferences.${index}.committee`} label={`Committee Preference ${index + 1}`}
                        placeholder="Select committee" options={committees} compact />
                      <div className="grid gap-4 md:grid-cols-3">
                        {preferenceIndexes.map((portfolio) => <TextField key={portfolio} form={form}
                          name={`preferences.${index}.portfolios.${portfolio}`} label={`Portfolio Preference ${portfolio + 1}`} />)}
                      </div>
                    </fieldset>
                  );
                })}
              </div>
            )}
            {final && (
              <div className="space-y-8">
                <ChoiceField form={form} name="accommodation" label="Do you require Accommodation (2 nights, 3 days)?"
                  placeholder="Select Yes or No" options={[{ value: "Yes", label: "Yes" }, { value: "No", label: "No" }]} />
                <div className="space-y-3 border-y border-white/10 py-6">
                  <EarlyBirdFees />
                  <p className="text-sm text-muted-foreground">The applicable registration fee will be verified by the organising team.</p>
                </div>
                <RegistrationReview values={form.watch()} changeStep={changeStep} />
              </div>
            )}
            {submitError && <p role="alert" className="text-sm text-destructive">{submitError}</p>}
            <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-between">
              {step === 0 ? <Button asChild variant="outline" className={`${actionClass} border-white/20`}><Link href={introPath}>Back</Link></Button> :
                <Button type="button" variant="outline" disabled={form.formState.isSubmitting}
                  className={`${actionClass} border-white/20`} onClick={() => changeStep(step - 1)}>Back</Button>}
              <Button type="submit" disabled={form.formState.isSubmitting} className={`${actionClass} min-w-40`}>
                {form.formState.isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />Submitting…</>
                  : final ? "Submit Registration" : "Continue"}
              </Button>
            </div>
          </form>
        </Form>
      )}
    </RegistrationLayout>
  );
}
