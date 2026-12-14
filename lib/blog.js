// Posts live in content/blog/*.json (editable in the /admin editor).
const ctx = require.context("../content/blog", false, /\.json$/);
// require.context lists each file under more than one key, so keep one entry per file.
const keys = ctx.keys().filter((key) => key.startsWith("./"));
const loaded = keys.map((key) => {
  const post = ctx(key);
  // New posts take their URL from the file name the editor creates.
  return { ...post, slug: post.slug || key.replace(/^\.\//, "").replace(/\.json$/, ""), service: post.service || null, topic: post.topic || null, faqs: (post.faqs || []).map((f) => [f.question, f.answer]) };
});

// Keep the original order; new posts (no order set) appear newest first after it.
export const posts = loaded.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || (b.date || "").localeCompare(a.date || ""));

export const getPost = (slug) => posts.find((p) => p.slug === slug);

// Posts that support a pillar service page (or the insurance hub when topic === "insurance").
export const postsForService = (slug) => posts.filter((p) => p.service === slug);
export const postsForTopic = (topic) => posts.filter((p) => p.topic === topic);

// Related: same cluster first, then posts linked from this post's body, then recent.
export function relatedPosts(post, limit = 3) {
  const linked = new Set([...JSON.stringify(post.sections).matchAll(/\(\/blog\/([a-z0-9-]+)\)/g)].map((m) => m[1]));
  const sameTopic = posts.filter((p) => p.slug !== post.slug && post.topic && p.topic === post.topic);
  const same = posts.filter((p) => p.slug !== post.slug && ((post.service && p.service === post.service) || (post.topic && p.topic === post.topic)));
  const linkedPosts = posts.filter((p) => linked.has(p.slug) && p.slug !== post.slug);
  const rest = posts.filter((p) => p.slug !== post.slug);
  return [...new Map([...sameTopic, ...same, ...linkedPosts, ...rest].map((p) => [p.slug, p])).values()].slice(0, limit);
}

export const clusterLabels = {
  "adult-counseling": "Adult Counseling",
  "child-teen-counseling": "Child & Teen Counseling",
  "targeted-case-management": "Case Management",
  "skills-training": "Skills Development",
  "psychosocial-rehabilitation": "Psychosocial Rehabilitation",
  insurance: "Insurance & Cost",
  telehealth: "Online Therapy",
};

export function formatPostDate(value) {
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
