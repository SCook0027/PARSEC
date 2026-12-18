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
          var sub = document.createElement("ul");
          sub.className = "nav-sub";
          sub.setAttribute("role", "menu");
          sub.setAttribute("aria-label", item.label);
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
      build();
      setupToggle();
      setupPrepGuards();
    });
  } else {
    build();
    setupToggle();
    setupPrepGuards();
  }
})();
