(function () {
  "use strict";

  function slugify(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function parseTags(raw) {
    if (!raw) return [];
    return raw
      .split(",")
      .map(function (t) {
        return t.trim();
      })
      .filter(Boolean);
  }


  // Venue-ranking filter (R02, 2026-12-17): data-core-rank and data-csrankings on each entry come from _data/venues.yml.
  var RANK_OPTIONS = [
    { key: "csrankings", label: "CSRankings venue", test: function (r) { return r.csr; } },
    { key: "core-a-star", label: "CORE A*", test: function (r) { return r.core === "A*"; } },
    { key: "core-a", label: "CORE A", test: function (r) { return r.core === "A"; } },
    { key: "core-b", label: "CORE B", test: function (r) { return r.core === "B"; } }
  ];

  // Publication-type filter (R01, 2026-12-18): data-pub-type on each entry is the venue category from _data/venues.yml.
  var TYPE_OPTIONS = [
    { key: "conference", label: "Conference" },
    { key: "journal", label: "Journal" },
    { key: "workshop", label: "Workshop" },
    { key: "preprint", label: "Preprint" },
    { key: "thesis", label: "Dissertation" }
  ];

  function typeOption(key) {
    for (var i = 0; i < TYPE_OPTIONS.length; i++) {
      if (TYPE_OPTIONS[i].key === key) return TYPE_OPTIONS[i];
    }
    return null;
  }

  function rankOption(key) {
    for (var i = 0; i < RANK_OPTIONS.length; i++) {
      if (RANK_OPTIONS[i].key === key) return RANK_OPTIONS[i];
    }
    return null;
  }

  function makeChip(name, label, count, kind, onClick) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pub-filter-chip";
    btn.setAttribute("data-filter-kind", kind);
    btn.setAttribute("data-filter-value", name);
    btn.setAttribute("aria-pressed", "false");
    var textSpan = document.createElement("span");
    textSpan.textContent = label;
    var countSpan = document.createElement("span");
    countSpan.className = "pub-filter-count";
    countSpan.textContent = String(count);
    btn.appendChild(textSpan);
    btn.appendChild(countSpan);
    btn.addEventListener("click", onClick);
    return btn;
  }

  function groupLabel(text) {
    var el = document.createElement("span");
    el.className = "pub-filter-group-label";
    el.textContent = text;
    return el;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var controls = document.getElementById("pub-controls");
    var toggleBtn = document.getElementById("pub-filter-toggle");
    var filterBar = document.getElementById("pub-filter-bar");
    var statusEl = document.getElementById("pub-filter-status");
    var searchInput = document.getElementById("pub-search-input");
    if (!filterBar) return;

    var items = Array.from(document.querySelectorAll(".jumbotron ol.bibliography > li"));
    if (!items.length) return;

    var records = items.map(function (li) {
      var card = li.querySelector(".bib-entry[data-venue], .bib-entry[data-tags]");
      var venue = card ? (card.getAttribute("data-venue") || "").trim() : "";
      var tags = card ? parseTags(card.getAttribute("data-tags") || "") : [];
      var searchText = (
        (li.textContent || "") +
        " " +
        venue +
        " " +
        tags.join(" ")
      ).toLowerCase();
      var core = card ? (card.getAttribute("data-core-rank") || "").trim() : "";
      var csr = card ? card.getAttribute("data-csrankings") === "1" : false;
      var type = card ? (card.getAttribute("data-pub-type") || "").trim() : "";
      return { li: li, tags: tags, searchText: searchText, core: core, csr: csr, type: type };
    });

    var tagCounts = new Map();
    records.forEach(function (rec) {
      rec.tags.forEach(function (tag) {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      });
    });

    var sortedTags = Array.from(tagCounts.entries()).sort(function (a, b) {
      return b[1] - a[1] || a[0].localeCompare(b[0]);
    });

    var rankCounts = RANK_OPTIONS.map(function (opt) {
      return { opt: opt, count: records.filter(opt.test).length };
    }).filter(function (pair) {
      return pair.count > 0;
    });

    var typeCounts = TYPE_OPTIONS.map(function (opt) {
      return {
        opt: opt,
        count: records.filter(function (r) { return r.type === opt.key; }).length
      };
    }).filter(function (pair) {
      return pair.count > 0;
    });

    // Totals on the legend pills: how many papers on this page carry each rank (static, not affected by filters).
    document.querySelectorAll(".pub-rank-legend .pub-rank-badge[data-pub-rank]").forEach(function (pill) {
      var opt = rankOption(pill.getAttribute("data-pub-rank") || "");
      if (!opt) return;
      var total = records.filter(opt.test).length;
      if (!total) {
        pill.hidden = true;
        return;
      }
      var countSpan = document.createElement("span");
      countSpan.className = "pub-rank-count";
      countSpan.textContent = String(total);
      pill.appendChild(countSpan);
      pill.setAttribute("title", pill.getAttribute("title") + " (" + total + (total === 1 ? " paper)" : " papers)"));
    });

    var state = { tag: "", query: "", rank: "", type: "" };

    function matchParam(candidates, paramValue) {
      if (!paramValue) return "";
      var target = paramValue.trim().toLowerCase();
      var targetSlug = slugify(paramValue);
      for (var i = 0; i < candidates.length; i++) {
        var name = candidates[i][0];
        if (name.toLowerCase() === target || slugify(name) === targetSlug) {
          return name;
        }
      }
      return "";
    }

    var params = new URLSearchParams(window.location.search);
    state.tag = matchParam(sortedTags, params.get("tag"));
    var rankParam = rankOption(params.get("rank") || "");
    state.rank = rankParam ? rankParam.key : "";
    var typeParam = typeOption(params.get("type") || "");
    state.type = typeParam ? typeParam.key : "";

    function setMenuOpen(open) {
      filterBar.hidden = !open;
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        setMenuOpen(filterBar.hidden);
      });
    }

    document.addEventListener("click", function (event) {
      if (!filterBar.hidden && controls && !controls.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !filterBar.hidden) {
        setMenuOpen(false);
        if (toggleBtn) toggleBtn.focus();
      }
    });

    if (sortedTags.length || rankCounts.length || typeCounts.length > 1) {
      var chips = document.createElement("div");
      chips.className = "pub-filter-chips";

      if (sortedTags.length) chips.appendChild(groupLabel("Topic"));
      sortedTags.forEach(function (pair) {
        var name = pair[0];
        chips.appendChild(
          makeChip(name, name, pair[1], "tag", function () {
            state.tag = state.tag === name ? "" : name;
            applyFilters(true);
            setMenuOpen(false);
          })
        );
      });

      // Type chips only when the page has more than one type.
      if (typeCounts.length > 1) {
        chips.appendChild(groupLabel("Type"));
        typeCounts.forEach(function (pair) {
          var key = pair.opt.key;
          chips.appendChild(
            makeChip(key, pair.opt.label, pair.count, "type", function () {
              state.type = state.type === key ? "" : key;
              applyFilters(true);
              setMenuOpen(false);
            })
          );
        });
      }

      if (rankCounts.length) chips.appendChild(groupLabel("Venue ranking"));
      rankCounts.forEach(function (pair) {
        var key = pair.opt.key;
        chips.appendChild(
          makeChip(key, pair.opt.label, pair.count, "rank", function () {
            state.rank = state.rank === key ? "" : key;
            applyFilters(true);
            setMenuOpen(false);
          })
        );
      });

      filterBar.innerHTML = "";
      filterBar.appendChild(chips);
    } else if (toggleBtn) {
      toggleBtn.hidden = true;
    }

    document.querySelectorAll(".pub-tag-pill[data-pub-tag]").forEach(function (pill) {
      pill.addEventListener("click", function () {
        var tagName = (pill.getAttribute("data-pub-tag") || "").trim();
        if (!tagName) return;
        state.tag = state.tag === tagName ? "" : tagName;
        applyFilters(true);
        setMenuOpen(false);
      });
    });

    // Rank pills on entries and in the legend (links to ?rank=<key>) filter in place on this page.
    document.querySelectorAll(".pub-rank-badge[data-pub-rank]").forEach(function (pill) {
      pill.addEventListener("click", function (event) {
        var key = pill.getAttribute("data-pub-rank") || "";
        if (!rankOption(key)) return;
        event.preventDefault();
        state.rank = state.rank === key ? "" : key;
        applyFilters(true);
        setMenuOpen(false);
      });
    });

    // Year jump bar (#pub-year-nav): one chip per year heading of the grouped list.
    var yearNav = document.getElementById("pub-year-nav");
    var yearLinks = [];
    if (yearNav) {
      var yearSection = yearNav.closest(".jumbotron");
      var headings = yearSection
        ? Array.from(yearSection.querySelectorAll("h2.bibliography"))
        : [];
      var label = document.createElement("span");
      label.className = "pub-year-nav-label";
      label.textContent = "Jump to";
      yearNav.appendChild(label);
      headings.forEach(function (heading) {
        var match = (heading.textContent || "").match(/\d{4}/);
        var list = heading.nextElementSibling;
        if (!match || !list || list.tagName !== "OL") return;
        var year = match[0];
        if (!heading.id) heading.id = "year-" + year;
        var link = document.createElement("a");
        link.className = "pub-year-chip";
        link.href = "#" + heading.id;
        link.textContent = year;
        link.addEventListener("click", function (event) {
          event.preventDefault();
          if (link.getAttribute("aria-disabled") === "true") return;
          var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          heading.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", window.location.pathname + window.location.search + "#" + heading.id);
          }
        });
        yearNav.appendChild(link);
        yearLinks.push({ link: link, list: list });
      });
      yearNav.hidden = yearLinks.length < 2;
    }

    function syncYearNav() {
      yearLinks.forEach(function (entry) {
        var visible = entry.list.querySelectorAll(":scope > li:not(.pub-filter-hidden)").length;
        entry.link.classList.toggle("is-empty", visible === 0);
        entry.link.setAttribute("aria-disabled", visible === 0 ? "true" : "false");
      });
    }

    function syncYearVisibility() {
      syncYearNav();
      document.querySelectorAll(".jumbotron ol.bibliography").forEach(function (ol) {
        var listItems = Array.from(ol.querySelectorAll(":scope > li"));
        if (!listItems.length) return;
        var hasVisible = listItems.some(function (li) {
          return !li.classList.contains("pub-filter-hidden");
        });
        ol.classList.toggle("pub-year-hidden", !hasVisible);
        var prev = ol.previousElementSibling;
        if (prev && /^H[23]$/.test(prev.tagName) && prev.classList.contains("bibliography")) {
          prev.classList.toggle("pub-year-hidden", !hasVisible);
        }
      });
    }

    function syncSectionVisibility() {
      syncYearVisibility();
      document.querySelectorAll(".jumbotron").forEach(function (section) {
        var sectionItems = Array.from(section.querySelectorAll("ol.bibliography > li"));
        if (!sectionItems.length) return;
        var hasVisible = sectionItems.some(function (li) {
          return !li.classList.contains("pub-filter-hidden");
        });
        section.classList.toggle("pub-section-hidden", !hasVisible);
      });
    }

    function updateUrl() {
      if (!window.history || !window.history.replaceState) return;
      var url = new URL(window.location.href);
      if (state.tag) {
        url.searchParams.set("tag", slugify(state.tag));
      } else {
        url.searchParams.delete("tag");
      }
      if (state.rank) {
        url.searchParams.set("rank", state.rank);
      } else {
        url.searchParams.delete("rank");
      }
      if (state.type) {
        url.searchParams.set("type", state.type);
      } else {
        url.searchParams.delete("type");
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }

    function updateStatus(visibleCount) {
      if (!statusEl) return;
      var active = Boolean(state.tag || state.query || state.rank || state.type);
      if (!active) {
        statusEl.hidden = true;
        statusEl.innerHTML = "";
        return;
      }
      statusEl.hidden = false;
      statusEl.innerHTML = "";

      var summary = document.createElement("span");
      var parts = [];
      if (state.tag) parts.push(state.tag);
      if (state.type) parts.push(typeOption(state.type).label);
      if (state.rank) parts.push(rankOption(state.rank).label);
      if (state.query) parts.push('"' + state.query + '"');
      summary.textContent =
        parts.join(" · ") + " (" + visibleCount + " of " + records.length + ")";

      var clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "pub-filter-clear";
      clearBtn.textContent = "Clear";
      clearBtn.addEventListener("click", function () {
        state.tag = "";
        state.query = "";
        state.rank = "";
        state.type = "";
        if (searchInput) searchInput.value = "";
        applyFilters(true);
        setMenuOpen(false);
      });

      statusEl.appendChild(summary);
      statusEl.appendChild(clearBtn);
    }

    function applyFilters(syncUrl) {
      var q = state.query.trim().toLowerCase();
      var visibleCount = 0;
      records.forEach(function (rec) {
        var matchesTag = !state.tag || rec.tags.indexOf(state.tag) !== -1;
        var matchesQuery = !q || rec.searchText.indexOf(q) !== -1;
        var rankOpt = state.rank ? rankOption(state.rank) : null;
        var matchesRank = !rankOpt || rankOpt.test(rec);
        var matchesType = !state.type || rec.type === state.type;
        var visible = matchesTag && matchesQuery && matchesRank && matchesType;
        rec.li.classList.toggle("pub-filter-hidden", !visible);
        if (visible) visibleCount += 1;
      });

      filterBar.querySelectorAll(".pub-filter-chip").forEach(function (chip) {
        var val = chip.getAttribute("data-filter-value");
        var kind = chip.getAttribute("data-filter-kind");
        var isActive = kind === "rank" ? state.rank === val : kind === "type" ? state.type === val : state.tag === val;
        chip.classList.toggle("is-active", isActive);
        chip.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      document.querySelectorAll(".pub-tag-pill[data-pub-tag]").forEach(function (pill) {
        var isActive = state.tag === pill.getAttribute("data-pub-tag");
        pill.classList.toggle("is-active", isActive);
        pill.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      document.querySelectorAll(".pub-rank-badge[data-pub-rank]").forEach(function (pill) {
        var isActive = state.rank === pill.getAttribute("data-pub-rank");
        pill.classList.toggle("is-active", isActive);
        pill.setAttribute("aria-current", isActive ? "true" : "false");
      });

      syncSectionVisibility();
      updateStatus(visibleCount);
      if (syncUrl) updateUrl();
    }

    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        state.query = e.target.value || "";
        applyFilters(false);
      });
    }

    setMenuOpen(false);
    applyFilters(false);
  });
})();
