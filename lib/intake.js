import { site } from "@/lib/site";

// JotForm pre-fill: keys are our field names, values are the JotForm field "Unique Name"
// (Form Builder → field → Advanced → Field Details). Update these to match the live form.
export const jotformPrefill = {
  "first-name": "name[first]",
  "last-name": "name[last]",
  email: "email",
  phone: "phoneNumber[full]",
  "support-for": "supportFor",
  service: "service",
  insurance: "insurance",
};

export function intakeUrlFrom(data) {
  const url = new URL(site.intakeUrl);
  for (const [ours, theirs] of Object.entries(jotformPrefill)) {
    const value = data.get(ours);
    if (value) url.searchParams.set(theirs, String(value));
  }
  return url.toString();
}

// 1) Save the lead to Netlify Forms. 2) Send the visitor to JotForm with their answers pre-filled.
// The redirect still happens if saving fails, so no one is blocked from intake.
export async function saveLeadThenOpenIntake(form) {
  const data = new FormData(form);
  data.set("source-page", window.location.pathname);
  try {
    await fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data).toString(),
    });
    window.dataLayer?.push({ event: "lead_form_submit", form_name: data.get("form-name") });
  } catch {
    // Continue to intake regardless.
  }
  window.location.href = intakeUrlFrom(data);
}
