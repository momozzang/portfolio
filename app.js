/* Renders window.PORTFOLIO (data.js) into the current page (<body data-page>). No build step. */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO;
  var STORE_KEY = "moses-portfolio-lang";
  var lang = localStorage.getItem(STORE_KEY) || "en";
  var page = document.body.getAttribute("data-page");

  function t(v) {
    if (v == null) return "";
    if (typeof v === "object") return v[lang] != null ? v[lang] : v.en || "";
    return v;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Simple Icons (CC0) paths, 24x24 viewBox; keyed by link label in data.js.
  var ICONS = {
    LinkedIn: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    ORCID: "M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z",
    "Google Scholar": "M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z",
  };

  // One HTML file per key (about.html, ...); key order = menu order. "home" (index.html) is the landing page.
  var PAGES = {
    about: ["intro", "education"],
    experience: ["experience", "skills"],
    projects: ["projects"],
    publications: ["publications"],
    hobbies: ["hobbies"],
    contact: ["contact"],
  };

  // Heading is optional: the first block of a page is already named by the menu.
  function section(key, label, inner) {
    return (
      '<section id="' + key + '" class="sec">' + (label ? "<h2>" + esc(label) + "</h2>" : "") + inner + "</section>"
    );
  }

  function iconLinks(links) {
    return links
      .map(function (l) {
        return (
          '<a class="icon-link" href="' +
          esc(l.url) +
          '" target="_blank" rel="noopener" aria-label="' +
          esc(l.label) +
          '" title="' +
          esc(l.label) +
          '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
          ICONS[l.label] +
          '"/></svg></a>'
        );
      })
      .join("");
  }

  function interests() {
    var u = DATA.ui[lang];
    return (
      '<p class="interests"><span>' +
      esc(u.interests) +
      "</span>" +
      DATA.interests.map(function (i) { return esc(t(i)); }).join(" / ") +
      "</p>"
    );
  }

  function rows(list, label, body) {
    return list
      .map(function (e) {
        return (
          '<div class="row"><div class="row-label">' +
          label(e) +
          '</div><div class="row-body">' +
          body(e) +
          "</div></div>"
        );
      })
      .join("");
  }

  function timeline(list) {
    return rows(
      list,
      function (e) {
        return esc(e.period);
      },
      function (e) {
        var org = e.company || e.school;
        return (
          "<h3>" +
          esc(t(e.role || e.degree)) +
          "</h3>" +
          (org ? '<div class="sub">' + esc(t(org)) + "</div>" : "") +
          (e.summary || e.detail ? "<p>" + esc(t(e.summary || e.detail)) + "</p>" : "")
        );
      }
    );
  }

  var BLOCKS = {
    intro: function () {
      return section(
        "intro",
        "",
        '<div class="about">' +
          DATA.about
            .map(function (p) {
              return "<p>" + esc(t(p)) + "</p>";
            })
            .join("") +
          "</div>" +
          interests()
      );
    },

    education: function () {
      return section("education", DATA.ui[lang].education, timeline(DATA.education));
    },

    experience: function () {
      return section("experience", "", timeline(DATA.experience));
    },

    skills: function () {
      return section(
        "skills",
        DATA.ui[lang].skills,
        rows(
          DATA.skills,
          function (g) {
            return "<strong>" + esc(t(g.title)) + "</strong>";
          },
          function (g) {
            return (
              "<ul>" +
              g.items
                .map(function (i) {
                  var s = t(i);
                  var k = s.indexOf(": ");
                  return (
                    "<li><strong>" +
                    esc(k < 0 ? s : s.slice(0, k)) +
                    "</strong>" +
                    (k < 0 ? "" : esc(s.slice(k))) +
                    "</li>"
                  );
                })
                .join("") +
              "</ul>"
            );
          }
        )
      );
    },

    projects: function () {
      var list = DATA.projects
        .slice()
        .sort(function (a, b) {
          return (b.year || 0) - (a.year || 0);
        })
        .map(function (p) {
          return (
            '<article class="project"><div class="project-head"><h3>' +
            esc(t(p.title)) +
            '</h3><span class="period">' +
            esc(p.period) +
            '</span></div><div class="sub">' +
            esc(t(p.role)) +
            "</div><p>" +
            esc(t(p.description)) +
            '</p><div class="tech">' +
            esc((p.tech || []).join(" · ")) +
            "</div></article>"
          );
        })
        .join("");
      return section("projects", "", list);
    },

    publications: function () {
      return section(
        "publications",
        "",
        rows(
          DATA.publications,
          function (p) {
            return esc(p.year);
          },
          function (p) {
            var doi = p.doi
              ? ' · <a href="https://doi.org/' +
                esc(p.doi) +
                '" target="_blank" rel="noopener">doi:' +
                esc(p.doi) +
                "</a>"
              : "";
            return (
              "<h3>" +
              esc(p.title) +
              '</h3><div class="sub">' +
              esc(p.authors) +
              '</div><div class="sub"><em>' +
              esc(p.venue) +
              "</em>" +
              doi +
              "</div>"
            );
          }
        )
      );
    },

    hobbies: function () {
      return section(
        "hobbies",
        "",
        rows(
          DATA.hobbies,
          function (h) {
            return "<strong>" + esc(t(h.name)) + "</strong>";
          },
          function (h) {
            return "<p>" + esc(t(h.note)) + "</p>";
          }
        )
      );
    },

    contact: function () {
      var p = DATA.profile;
      return section(
        "contact",
        "",
        '<div class="contact"><a class="mail" href="mailto:' +
          esc(p.email) +
          '">' +
          esc(p.email) +
          '</a><div class="links">' +
          iconLinks(p.links) +
          "</div></div>"
      );
    },
  };

  function masthead() {
    var u = DATA.ui[lang];
    var nav = Object.keys(PAGES)
      .map(function (k) {
        return (
          '<a class="item"' +
          (k === page ? ' aria-current="page"' : "") +
          ' href="' +
          k +
          '.html">' +
          esc(u[k]) +
          "</a>"
        );
      })
      .join("");
    return (
      '<header class="masthead"><a class="name" href="index.html">' +
      esc(t(DATA.profile.name)) +
      '</a><div class="rule"></div><nav class="nav" aria-label="Pages">' +
      nav +
      "</nav></header>"
    );
  }

  function home() {
    return (
      '<div class="home-extra"><p class="lead">' +
      esc(t(DATA.profile.title)) +
      "</p>" +
      interests() +
      '<div class="links">' +
      iconLinks(DATA.profile.links) +
      "</div></div>"
    );
  }

  function render() {
    var u = DATA.ui[lang];
    var isHome = page === "home";
    document.documentElement.lang = lang === "ko" ? "ko" : "en";
    document.title = (isHome ? t(DATA.profile.title) : u[page]) + " — " + t(DATA.profile.name);
    document.getElementById("app").innerHTML =
      '<div class="shell' +
      (isHome ? " is-home" : "") +
      '"><button class="lang-toggle" id="langToggle" type="button">' +
      esc(u.toggle) +
      "</button>" +
      masthead() +
      "<main>" +
      (isHome
        ? home()
        : PAGES[page]
            .map(function (k) {
              return BLOCKS[k]();
            })
            .join("")) +
      "</main>" +
      (isHome ? "" : '<footer class="site-footer">© ' + new Date().getFullYear() + " " + esc(t(DATA.profile.name)) + ".</footer>") +
      "</div>";
    document.getElementById("langToggle").addEventListener("click", function () {
      lang = lang === "en" ? "ko" : "en";
      localStorage.setItem(STORE_KEY, lang);
      render();
    });
  }

  render();
})();
