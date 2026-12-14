import data from "@/content/settings/approaches.json";

// Therapy approaches requested by the practice owner (Dec 2026).
// Which approaches a client receives depends on the matched clinician's training.
export const therapyApproaches = data.approaches;

export const approachFaqs = data.faqs.map((f) => [f.question, f.answer]);
