(function () {
  "use strict";

  var TABLEAU_SCRIPT = "https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js";
  var CHARTJS_SCRIPT = "https://cdn.jsdelivr.net/npm/chart.js@4";

  var loaded = {};
  function loadScript(src, asModule) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      if (asModule) s.type = "module";
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
    return loaded[src];
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildViz(viz) {
    if (!viz) return null;
    var box = el("div", "viz");

    if (viz.type === "placeholder") {
      box.className = "viz viz-placeholder";
      box.textContent = viz.note || "Dashboard coming soon";
      return box;
    }

    if (viz.type === "tableau") {
      var tv = document.createElement("tableau-viz");
      tv.setAttribute("src", viz.src);
      tv.setAttribute("toolbar", "bottom");
      tv.setAttribute("hide-tabs", "");
      tv.style.width = "100%";
      tv.style.height = (viz.height || 700) + "px";
      box.appendChild(tv);
      loadScript(TABLEAU_SCRIPT, true);
      return box;
    }

    if (viz.type === "image") {
      var img = document.createElement("img");
      img.src = viz.src;
      img.alt = viz.alt || "";
      img.loading = "lazy";
      box.appendChild(img);
      return box;
    }

    if (viz.type === "iframe") {
      var f = document.createElement("iframe");
      f.src = viz.src;
      f.height = viz.height || 600;
      f.loading = "lazy";
      f.title = viz.title || "Embedded visualization";
      box.appendChild(f);
      return box;
    }

    if (viz.type === "chart") {
      var canvas = document.createElement("canvas");
      box.appendChild(canvas);
      loadScript(CHARTJS_SCRIPT).then(function () {
        new Chart(canvas, {
          type: viz.kind === "line" ? "line" : "bar",
          data: {
            labels: viz.labels,
            datasets: [{
              label: viz.yLabel || "",
              data: viz.values,
              backgroundColor: "#0a0a0a",
              borderColor: "#0a0a0a",
              borderWidth: 2,
              tension: 0.25,
              pointRadius: viz.kind === "line" ? 3 : 0
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { display: false },
              title: { display: !!viz.title, text: viz.title, color: "#0a0a0a", font: { family: "Inter", size: 14, weight: "600" } }
            },
            scales: {
              x: { grid: { display: false }, ticks: { font: { family: "Inter" } } },
              y: {
                beginAtZero: true,
                grid: { color: "#eee" },
                title: { display: !!viz.yLabel, text: viz.yLabel, font: { family: "Inter" } },
                ticks: { font: { family: "Inter" } }
              }
            }
          }
        });
      });
      return box;
    }

    return null;
  }

  function buildProject(p, i) {
    var wrap = el("article", "project");

    var head = el("div", "project-head");
    head.appendChild(el("span", "project-num", String(i + 1).padStart(2, "0")));
    head.appendChild(el("h3", null, p.title));
    head.appendChild(el("span", "tag" + (p.status === "Complete" ? " done" : ""), p.status));
    wrap.appendChild(head);

    wrap.appendChild(el("p", "project-summary", p.summary));

    var meta = el("dl", "meta");
    [["Question", p.question], ["Data", p.data], ["Tools", (p.tools || []).join(", ")]].forEach(function (row) {
      if (!row[1]) return;
      meta.appendChild(el("dt", null, row[0]));
      meta.appendChild(el("dd", null, row[1]));
    });
    wrap.appendChild(meta);

    var viz = buildViz(p.viz);
    if (viz) wrap.appendChild(viz);

    if (p.findings && p.findings.length) {
      wrap.appendChild(el("p", "findings-label", "Key findings"));
      var ul = el("ul", "findings");
      p.findings.forEach(function (f) { ul.appendChild(el("li", null, f)); });
      wrap.appendChild(ul);
    }

    if (p.links && p.links.length) {
      var links = el("div", "project-links");
      p.links.forEach(function (l) {
        var a = el("a", null, l.label + " ↗");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener";
        links.appendChild(a);
      });
      wrap.appendChild(links);
    }

    return wrap;
  }

  var list = document.getElementById("project-list");
  if (list && typeof PROJECTS !== "undefined") {
    PROJECTS.forEach(function (p, i) { list.appendChild(buildProject(p, i)); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
