/* Live previews for the StoneOak editor, styled with the site's own CSS. */
(function () {
  var h = window.h;

  function toJS(value) { return value && value.toJS ? value.toJS() : value; }

  // Turns "[text](/path)" into links and blank lines into paragraphs.
  function rich(text, key) {
    text = String(text || "").replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1");
    return text.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).map(function (para, n) {
      var parts = [], re = /\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g, last = 0, m;
      while ((m = re.exec(para))) {
        if (m.index > last) parts.push(para.slice(last, m.index));
        parts.push(h("a", { className: "inline-link", href: m[2] }, m[1]));
        last = re.lastIndex;
      }
      if (last < para.length) parts.push(para.slice(last));
      return h("p", { key: key + "-" + n }, parts);
    });
  }

  function formatDate(value) {
    if (!value) return "";
    var d = new Date(String(value).slice(0, 10) + "T00:00:00Z");
    return isNaN(d) ? "" : d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  }

  var BlogPreview = createClass({
    render: function () {
      var d = toJS(this.props.entry.get("data")) || {};
      return h("article", {},
        h("header", { className: "article-hero" },
          h("div", { className: "shell article-shell" },
            h("p", { className: "eyebrow" }, d.category),
            h("h1", {}, d.title || "Untitled post"),
            h("p", { className: "lede" }, d.description),
            h("div", { className: "post-meta" }, h("span", {}, formatDate(d.date)), h("span", {}, d.readTime)))),
        h("div", { className: "shell article-layout" },
          h("div", { className: "article-body" },
            h("p", { className: "article-intro" }, d.intro),
            (d.sections || []).map(function (s, i) {
              return h("section", { key: i }, h("h2", {}, s.heading), [].concat.apply([], (s.paragraphs || []).map(function (p, j) { return rich(p, i + "-" + j); })));
            }),
            (d.sources || []).length ? h("section", { className: "article-sources" }, h("h2", {}, "Sources"), h("ol", {}, d.sources.map(function (s, i) { return h("li", { key: i }, s); }))) : null,
            (d.faqs || []).length ? h("section", { className: "article-faqs" }, h("h2", {}, "Frequently Asked Questions"),
              h("div", { className: "accordion-list" }, d.faqs.map(function (f, i) { return h("details", { key: i, open: true }, h("summary", {}, h("h3", { className: "faq-q" }, f.question)), h("p", {}, f.answer)); }))) : null)));
    },
  });

  var PagesPreview = createClass({
    render: function () {
      var d = toJS(this.props.entry.get("data")) || {};
      return h("div", {}, Object.keys(d).map(function (key) {
        var p = d[key] || {};
        return h("section", { key: key, className: "page-hero", style: { borderBottom: "1px dashed #c9c2b4" } },
          h("div", { className: "shell narrow" }, h("p", { className: "eyebrow" }, p.eyebrow), h("h1", {}, p.title), h("p", { className: "lede" }, p.intro)));
      }));
    },
  });

  var PhotosPreview = createClass({
    render: function () {
      var self = this, d = toJS(this.props.entry.get("data")) || {};
      function card(label, item, key) {
        item = item || {};
        var src = item.image ? self.props.getAsset(item.image).toString() : "";
        return h("figure", { key: key, style: { margin: "0 0 28px" } },
          h("p", { className: "eyebrow small" }, label),
          src ? h("img", { src: src, alt: item.alt || "", style: { width: "100%", maxHeight: 360, objectFit: "cover", borderRadius: 14 } }) : h("p", {}, "No photo selected"),
          h("figcaption", { style: { fontSize: 14, color: "#5c6360", marginTop: 6 } }, item.alt ? "Description: " + item.alt : "No description"));
      }
      var services = d.services || {};
      return h("div", { className: "shell", style: { padding: "32px 0" } },
        card("Home page: main background photo", d.homeHero, "hero"),
        card("Home page: About StoneOak section", d.homeStory, "story"),
        card("About page", d.about, "about"),
        Object.keys(services).map(function (k) { return card("Service page: " + k.replace(/-/g, " "), services[k], k); }));
    },
  });

  var TeamPreview = createClass({
    render: function () {
      var self = this, d = toJS(this.props.entry.get("data")) || {};
      var list = d.members || [];
      if (!list.length) return h("section", { className: "section" }, h("div", { className: "shell" }, h("p", {}, "No clinician profiles yet. The site shows a 'coming soon' message until profiles are added.")));
      return h("section", { className: "section" }, h("div", { className: "shell cl-grid" },
        list.map(function (m, i) {
          var initials = String(m.name || "").split(",")[0].split(/\s+/).map(function (w) { return w[0] || ""; }).join("").slice(0, 2).toUpperCase();
          return h("article", { className: "cl-card", key: i },
            h("div", { className: "cl-photo" }, m.photo ? h("img", { src: self.props.getAsset(m.photo).toString(), alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : h("span", {}, initials)),
            h("div", { className: "cl-body" },
              h("h3", { className: "cl-name" }, m.name),
              m.title ? h("p", { className: "cl-title" }, m.title) : null,
              m.license ? h("p", { className: "cl-license" }, m.license) : null,
              m.workingWithMe ? h("blockquote", { className: "cl-quote" }, h("p", {}, m.workingWithMe)) : null,
              h("ul", { className: "cl-chips" }, (m.specialties || []).map(function (c, j) { return h("li", { key: j }, c); }))));
        })));
    },
  });

  window.registerStoneOakPreviews = function (CMS) {
    CMS.registerPreviewTemplate("blog", BlogPreview);
    CMS.registerPreviewTemplate("pages", PagesPreview);
    CMS.registerPreviewTemplate("photos", PhotosPreview);
    CMS.registerPreviewTemplate("team", TeamPreview);
  };
})();
