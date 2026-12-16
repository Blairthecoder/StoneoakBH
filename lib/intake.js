import { services, site } from "@/lib/site";

// Pre-fill keys are each JotForm field's "Unique Name" (Form Builder → field → Advanced → Field Details).
// Checked against the live forms on Dec 16, 2026. Radio and checkbox values must match the option text exactly.
const communityServiceOption = { "Targeted Case Management": "TCM", "Skills Development Training": "Skills Training" };

const prefill = {
  counseling: (data) => {
    const supportFor = String(data.get("support-for") || "");
    const insurance = String(data.get("insurance") || "");
    const namedPlan = insurance && !/medicaid|other|not sure|self-pay/i.test(insurance);
    return {
      "yourFull[first]": data.get("first-name"),
      "yourFull[last]": data.get("last-name"),
      "phoneNumber[full]": data.get("phone"),
      emailAddress: data.get("email"),
      whoAre: supportFor === "Myself" ? "Myself" : /child|teen/i.test(supportFor) ? "Child or Adolescent" : supportFor ? "Another Individual" : "",
      howDo: namedPlan ? "Private or employer-sponsored insurance" : /medicaid/i.test(insurance) ? "Medicaid" : insurance ? "Not Sure" : "",
      whatIs11: namedPlan ? insurance : "",
    };
  },
  // The insurance provider and Medicaid ID are left for the family to enter on the secure form.
  community: (data) => {
    return {
      "name[first]": data.get("first-name"),
      "name[last]": data.get("last-name"),
      "phoneNumber[full]": data.get("phone"),
      email: data.get("email"),
      servicesRequested: communityServiceOption[String(data.get("service") || "")] || "",
    };
  },
};

// Community services (Medicaid) go to the community intake form; everything else goes to the counseling inquiry form.
export function intakeProgramFrom(data) {
  const fixed = data.get("program");
  if (fixed === "community" || fixed === "counseling") return fixed;
  const service = services.find((s) => s.title === data.get("service"));
  if (service) return service.program;
  return /medicaid/i.test(String(data.get("insurance") || "")) ? "community" : "counseling";
}

export function intakeUrlFrom(data) {
  const program = intakeProgramFrom(data);
  const url = new URL(site.intakeForms[program].url);
  for (const [field, value] of Object.entries(prefill[program](data))) {
    if (value) url.searchParams.set(field, String(value));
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
