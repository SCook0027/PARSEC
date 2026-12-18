/* Shared PARSEC family menu. Built in JS so new pages are added in one place.
   Works over file:// — no fetch(), no partials. */
(function () {
  "use strict";

  var MENU = [
    {
      id: "quick-reference",
      label: "Quick Reference",
      items: [
        { href: "quick-reference/history-and-setting.html", label: "History and Setting" },
        { href: "quick-reference/the-hominids-of-sol.html", label: "The Hominids of Sol" },
        { href: "quick-reference/hcl-origins.html", label: "HCL Origins" },
        { href: "quick-reference/ipc-origins.html", label: "IPC Origins" },
        { href: "quick-reference/crc-origin.html", label: "CRC Origin" },
        { href: "quick-reference/oea-origin.html", label: "OEA Origin" },
        { href: "quick-reference/attributes.html", label: "Attributes" },
        { href: "quick-reference/skills.html", label: "Skills" },
        { href: "quick-reference/careers.html", label: "Careers" }
      ]
    },
    {
      id: "detailed-reference",
      label: "Detailed Reference",
      items: [
        { href: "detailed-reference/skills.html", label: "Skills" },
        { href: "detailed-reference/careers.html", label: "Careers" },
        { href: "detailed-reference/hcl-origins.html", label: "HCL Origins" },
        { href: "detailed-reference/ipc-origins.html", label: "IPC Origins" },
        { href: "detailed-reference/oea-true-human.html", label: "OEA True Human" },
        { href: "detailed-reference/vaacci-origin.html", label: "Vaacci Origin" }
      ]
    },
    {
      id: "operations",
      label: "Operations",
      items: [
        { href: "operations/introduction-to-the-rules.html", label: "Introduction to the rules" },
        { href: "operations/skills-and-assisting.html", label: "Skills and assisting" },
        {
          href: "operations/combat-operations-ground.html",
          label: "Combat Operations - Ground",
          children: [
            { href: "operations/combat-operations-ground.html#combat-round-and-phases", label: "Combat Round and Phases" },
            { href: "operations/combat-operations-ground.html#movement", label: "Movement" },
            { href: "operations/combat-operations-ground.html#tactical-skills", label: "Tactical Skills" },
            { href: "operations/combat-operations-ground.html#melee", label: "Melee" },
            { href: "operations/combat-operations-ground.html#stun-and-emp", label: "Stun and EMP" },
            { href: "operations/combat-operations-ground.html#ranged", label: "Ranged" },
            { href: "operations/combat-operations-ground.html#damage-wounds-and-armor", label: "Damage, Wounds and Armor" }
          ]
        },
        {
          href: "operations/medical-care.html",
          label: "Medical Care",
          children: [
            { href: "operations/medical-care.html#facilities-and-treatment", label: "Facilities and Treatment" },
            { href: "operations/medical-care.html#triage-in-combat", label: "Triage in Combat" },
            { href: "operations/medical-care.html#injury-vit-and-bleeding", label: "Injury, VIT and Bleeding" },
            { href: "operations/medical-care.html#stasis-and-the-medlocker", label: "Stasis and the Medlocker" },
            { href: "operations/medical-care.html#limb-and-organ-loss", label: "Limb and Organ Loss" },
            { href: "operations/medical-care.html#recovery-and-old-injury", label: "Recovery and Old Injury" },
            { href: "operations/medical-care.html#radiation-and-toxins", label: "Radiation and Toxins" },
            { href: "operations/medical-care.html#hypoxia-vacuum-and-pressure", label: "Hypoxia, Vacuum and Pressure" },
            { href: "operations/medical-care.html#medical-costs-and-financing", label: "Medical Costs and Financing" },
            { href: "operations/medical-care.html#blue-psychosis", label: "Blue Psychosis" }
          ]
        },
        { href: "operations/close-vehicle-combat.html", label: "Close Vehicle Combat" },
        { href: "operations/distant-space-combat.html", label: "Distant Space Combat" },
        { href: "operations/downtime-income.html", label: "Downtime income" }
      ]
    },
    {
      id: "operator-builder",
      label: "PARSEC Operator Builder",
      items: [
        { href: "operator-builder/introduction-to-the-tool.html", label: "Introduction to the tool" },
        { href: "operator-builder/the-workflow.html", label: "The Workflow" },
        { href: "HTMLV2/parsec-operator-builder.html", label: "parsec-operator-builder.html" }
      ]
    }
  ];

  /* Collapsible menu styles. Injected here so only js/menu.js needs updating.
     Appended after the page stylesheets, so these rules win over parsec.css
     (which opens desktop dropdowns on :hover / :focus-within) without !important. */
  var COLLAPSIBLE_CSS = [
    "/* Groups open only by click (class is-open), never by hover or keyboard focus alone. */",
    "@media (min-width: 880px) {",
    "  .nav-group:hover:not(.is-open) > .nav-dropdown,",
    "  .nav-group:focus-within:not(.is-open) > .nav-dropdown { display: none; }",
    "}",
    "/* Page items with children (e.g. Combat Operations - Ground, Medical Care) */",
    ".nav-dropdown li.has-sub > a { font-weight: 600; }",
    ".nav-sub-row { display: flex; align-items: stretch; }",
    ".nav-sub-row > a { flex: 1 1 auto; min-width: 0; }",
    ".nav-sub-toggle {",
    "  appearance: none; flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center;",
    "  min-width: 36px; padding: 0 10px; margin: 0; border: 0; border-left: 1px solid var(--line, rgba(255,255,255,0.08));",
    "  background: transparent; color: var(--muted, #8fa3bf); font: inherit; font-size: 13px; line-height: 1; cursor: pointer;",
    "}",
    ".nav-sub-toggle:hover, .nav-sub-toggle:focus-visible { color: var(--cyan, #3ad7f0); background: rgba(58, 215, 240, 0.08); }",
    ".nav-sub-caret { display: inline-block; transition: transform 0.15s ease; }",
    ".nav-sub-toggle[aria-expanded=\"true\"] { color: var(--cyan, #3ad7f0); }",
    ".nav-sub-toggle[aria-expanded=\"true\"] .nav-sub-caret { transform: rotate(90deg); }",
    ".nav-sub { list-style: none; margin: 0; padding: 0 0 4px 14px; }",
    ".nav-dropdown .nav-sub a { font-size: 13px; color: var(--muted, #8fa3bf); padding: 5px 12px; }",
    ".nav-dropdown .nav-sub a:hover { color: var(--cyan, #3ad7f0); }",
    ".nav-dropdown li.has-sub > .nav-sub { display: none; }",
    ".nav-dropdown li.has-sub.is-sub-open > .nav-sub { display: block; }",
    "@media (max-width: 879px) {",
    "  .nav-sub-row { justify-content: center; }",
    "  .nav-sub-row > a { flex: 0 1 auto; }",
    "  .nav-dropdown .nav-sub a { text-align: center; }",
    "}"
  ].join("\n");

  function injectStyles() {
    if (document.getElementById("parsec-menu-collapsible-styles")) return;
    var style = document.createElement("style");
    style.id = "parsec-menu-collapsible-styles";
    style.textContent = COLLAPSIBLE_CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  function slug(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function resolve(root, path) {
    if (!root || root === "." || root === "./") return path;
    return root.replace(/\/+$/, "") + "/" + path;
  }

  function currentHref() {
    var page = document.body.getAttribute("data-page") || "";
    return page.replace(/^\.\//, "");
  }

  function isCurrent(href, page) {
    if (!page) return false;
    return page === href || page.endsWith("/" + href) || page.endsWith(href);
  }

  function build() {
    var nav = document.getElementById("site-nav");
    if (!nav) return;

    var root = document.body.getAttribute("data-root") || ".";
    var page = currentHref();
    var list = document.createElement("ul");
    list.className = "nav-list";

    MENU.forEach(function (group, index) {
      var li = document.createElement("li");
      li.className = "nav-group";

      var groupCurrent = group.items.some(function (item) {
        return isCurrent(item.href, page);
      });
      if (groupCurrent) li.classList.add("is-current");

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-group-btn";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-haspopup", "true");
      btn.id = "nav-btn-" + group.id;
      btn.textContent = group.label;

      var dropdown = document.createElement("ul");
      dropdown.className = "nav-dropdown";
      dropdown.setAttribute("role", "menu");
      dropdown.setAttribute("aria-labelledby", btn.id);

      group.items.forEach(function (item) {
        var itemLi = document.createElement("li");
        itemLi.setAttribute("role", "none");
        var a = document.createElement("a");
        a.href = resolve(root, item.href);
        a.textContent = item.label;
        a.setAttribute("role", "menuitem");
        if (isCurrent(item.href, page)) a.setAttribute("aria-current", "page");
        if (item.prep) {
          itemLi.classList.add("is-prep");
          a.setAttribute("aria-disabled", "true");
          a.title = "Page in preparation";
          itemLi.appendChild(a);
          var kicker = document.createElement("span");
          kicker.className = "prep-kicker";
          kicker.textContent = "Page in preparation";
          itemLi.appendChild(kicker);
        } else {
          itemLi.appendChild(a);
        }
        if (item.children && item.children.length) {
          itemLi.classList.add("has-sub");
          /* Link opens the page; the caret button beside it shows/hides the section submenu. */
          var row = document.createElement("div");
          row.className = "nav-sub-row";
          row.setAttribute("role", "none");
          itemLi.removeChild(a);
          row.appendChild(a);

          var subToggle = document.createElement("button");
          subToggle.type = "button";
          subToggle.className = "nav-sub-toggle";
          subToggle.id = "nav-sub-btn-" + slug(item.label);
          subToggle.setAttribute("aria-expanded", "false");
          subToggle.setAttribute("aria-label", item.label + " sections");
          subToggle.title = "Show or hide " + item.label + " sections";
          var caret = document.createElement("span");
          caret.className = "nav-sub-caret";
          caret.setAttribute("aria-hidden", "true");
          caret.textContent = "\u25B8";
          subToggle.appendChild(caret);
          row.appendChild(subToggle);
          itemLi.appendChild(row);

          var sub = document.createElement("ul");
          sub.className = "nav-sub";
          sub.id = "nav-sub-" + slug(item.label);
          sub.setAttribute("role", "menu");
          sub.setAttribute("aria-label", item.label);
          subToggle.setAttribute("aria-controls", sub.id);

          (function (liEl, btnEl) {
            btnEl.addEventListener("click", function (event) {
              event.preventDefault();
              event.stopPropagation();
              setSubOpen(liEl, !liEl.classList.contains("is-sub-open"));
            });
          })(itemLi, subToggle);
          item.children.forEach(function (child) {
            var subLi = document.createElement("li");
            subLi.setAttribute("role", "none");
            var ca = document.createElement("a");
            ca.href = resolve(root, child.href);
            ca.textContent = child.label;
            ca.setAttribute("role", "menuitem");
            subLi.appendChild(ca);
            sub.appendChild(subLi);
          });
          itemLi.appendChild(sub);
        }
        dropdown.appendChild(itemLi);
      });

      btn.addEventListener("click", function (event) {
        event.stopPropagation();
        var open = li.classList.contains("is-open");
        closeAll();
        if (!open) {
          li.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });

      li.appendChild(btn);
      li.appendChild(dropdown);
      list.appendChild(li);
    });

    nav.innerHTML = "";
    nav.appendChild(list);
    nav.setAttribute("aria-label", "PARSEC family");
  }

  function closeAll() {
    var groups = document.querySelectorAll(".nav-group");
    groups.forEach(function (g) {
      g.classList.remove("is-open");
      var b = g.querySelector(".nav-group-btn");
      if (b) b.setAttribute("aria-expanded", "false");
    });
    var subs = document.querySelectorAll(".nav-dropdown li.has-sub");
    subs.forEach(function (liEl) {
      setSubOpen(liEl, false);
    });
  }

  function setSubOpen(liEl, open) {
    liEl.classList.toggle("is-sub-open", open);
    var b = liEl.querySelector(":scope > .nav-sub-row > .nav-sub-toggle");
    if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function setupToggle() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
      if (open) closeAll();
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".site-header")) {
        closeAll();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeAll();
        if (toggle.getAttribute("aria-expanded") === "true") {
          toggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
          document.body.classList.remove("nav-open");
          toggle.focus();
        }
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 880) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
      }
    });
  }

  function setupPrepGuards() {
    document.addEventListener("click", function (event) {
      var link = event.target.closest("a[aria-disabled='true']");
      if (link) event.preventDefault();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      injectStyles();
      build();
      setupToggle();
      setupPrepGuards();
    });
  } else {
    injectStyles();
    build();
    setupToggle();
    setupPrepGuards();
  }
})();
