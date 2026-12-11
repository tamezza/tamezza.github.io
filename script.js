/* =========================================================
   1. YOUR PROJECTS
   To add a project, copy one { ... } block, paste it in the
   list and change the text. Nothing else needs editing.

   categories: one or more of "quant", "data", "dev"
               (the first one sets the colour of the card)
   tags:       any words you like; identical tags are linked
   link:       leave as "" if there is nothing to link to
   ========================================================= */
const projects = [
  {
    title: "EasyBjets",
    summary:
      "C++/ROOT framework for the in-situ calibration of large-radius b-jets in ATLAS, using Z(bb)+photon and Z(bb)+jets events. Its results were approved as public ATLAS plots.",
    categories: ["dev", "data"],
    tags: ["C++", "ROOT", "Statistics", "Uncertainties"],
    link: "https://github.com/tamezza/EasyBjets",
    linkLabel: "View code on GitHub",
  },
  {
    title: "FastPostez",
    summary:
      "Compiled C++ tool for post-processing analysis datasets, built with CMake and multithreaded RDataFrame and configured through JSON files. I am one of its contributors.",
    categories: ["dev"],
    tags: ["C++", "CMake", "RDataFrame", "Multithreading"],
    link: "https://github.com/tamezza/FastPostez",
    linkLabel: "View code on GitHub",
  },
  {
    title: "TaskBoard",
    summary:
      "Task-tracking API written from scratch in Python with FastAPI, used to run a complete DevOps chain: version control, automated tests, CI/CD and containers.",
    categories: ["dev"],
    tags: ["Python", "FastAPI", "CI/CD", "Docker"],
    link: "https://github.com/tamezza/TaskBoard",
    linkLabel: "View code on GitHub",
  },
  {
    title: "Sales reporting automation",
    summary:
      "Automated sales reporting pipeline: data cleaning and loading in Python and SQL, transformation in Power Query and a Power BI dashboard.",
    categories: ["data"],
    tags: ["Python", "SQL", "Power BI", "Power Query"],
    link: "https://github.com/tamezza/sales-reporting-automation",
    linkLabel: "View code on GitHub",
  },
  {
    title: "Global markets sales and trading",
    summary:
      "Sales and trading analysis project built around the Bank of America Global Markets job simulation.",
    categories: ["quant"],
    tags: ["Python", "Markets", "Trading"],
    link: "https://github.com/tamezza/Global-Markets-Sales-and-Trading-Analyst",
    linkLabel: "View code on GitHub",
  },
  {
    title: "LHC integrated luminosity optimisation",
    summary:
      "Master's thesis at CERN: a model to optimise the integrated luminosity delivered by the Large Hadron Collider.",
    categories: ["quant"],
    tags: ["Modelling", "Optimisation", "Accelerator physics"],
    link: "https://amslaurea.unibo.it/id/eprint/30109/",
    linkLabel: "Read the thesis",
  },
  {
    title: "Signal region optimisation for an EFT search",
    summary:
      "Optimisation of the event selection for an effective field theory search in Higgs boson pair production.",
    categories: ["quant", "data"],
    tags: ["Statistics", "Optimisation", "Python"],
    link: "https://www.malt.fr/profile/thiziriamezza",
    linkLabel: "Read the case study on Malt",
  },
  {
    title: "Geomagnetic field model",
    summary:
      "Model of the Earth's magnetic field built from observatory and ESA Swarm satellite time series with spherical harmonics, submitted as a candidate for IGRF-14.",
    categories: ["data", "quant"],
    tags: ["Time series", "Modelling", "Spherical harmonics"],
    link: "https://github.com/tamezza/Earth-Magnetic-Field",
    linkLabel: "View code on GitHub",
  },
];

/* =========================================================
   2. PROJECT FILTER
   ========================================================= */
const categoryNames = { quant: "Quant", data: "Data", dev: "Dev" };

// what is currently selected
const state = { category: "all", tag: null };

const grid = document.getElementById("project-grid");
const statusLine = document.getElementById("filter-status");
const filterButtons = document.querySelectorAll(".filter");

function matches(project) {
  const categoryOk =
    state.category === "all" || project.categories.includes(state.category);
  const tagOk = state.tag === null || project.tags.includes(state.tag);
  return categoryOk && tagOk;
}

function createCard(project) {
  const card = document.createElement("article");
  card.className = "project project--" + project.categories[0];

  const fields = document.createElement("p");
  fields.className = "project__fields";
  project.categories.forEach(function (category, index) {
    const span = document.createElement("span");
    span.className = "is-" + category;
    span.textContent = categoryNames[category];
    fields.appendChild(span);
    if (index < project.categories.length - 1) {
      fields.appendChild(document.createTextNode(" and "));
    }
  });

  const title = document.createElement("h3");
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.className = "project__summary";
  summary.textContent = project.summary;

  const tagList = document.createElement("ul");
  tagList.className = "tags";
  project.tags.forEach(function (tag) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tag";
    button.textContent = tag;
    button.setAttribute("aria-pressed", String(state.tag === tag));
    button.addEventListener("click", function () {
      state.tag = state.tag === tag ? null : tag; // click again to unselect
      render();
    });
    item.appendChild(button);
    tagList.appendChild(item);
  });

  card.append(fields, title, summary, tagList);

  if (project.link) {
    const link = document.createElement("a");
    link.className = "project__link";
    link.href = project.link;
    link.textContent = project.linkLabel || "View project";
    card.appendChild(link);
  }

  return card;
}

function updateStatus(shown) {
  statusLine.textContent = "";

  let text = "Showing " + shown + " of " + projects.length + " projects";
  if (state.tag !== null) {
    text += " tagged " + state.tag;
  }
  text += ". ";
  if (shown === 0) {
    text = "No projects match this filter. ";
  }
  statusLine.appendChild(document.createTextNode(text));

  if (state.category !== "all" || state.tag !== null) {
    const reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = "Show all projects";
    reset.addEventListener("click", function () {
      state.category = "all";
      state.tag = null;
      render();
    });
    statusLine.appendChild(reset);
  }
}

function render() {
  const visible = projects.filter(matches);

  grid.textContent = "";
  visible.forEach(function (project) {
    grid.appendChild(createCard(project));
  });

  filterButtons.forEach(function (button) {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.category === state.category)
    );
  });

  updateStatus(visible.length);
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    state.category = button.dataset.category;
    render();
  });
});

render();

/* =========================================================
   3. HOME DRAWING
   Field lines of a magnetic dipole, r = L sin²(θ), tilted
   like the Earth's field.
   ========================================================= */
function drawField() {
  const holder = document.getElementById("field-figure");
  if (!holder) return;

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "-170 -150 340 300");

  const group = document.createElementNS(svgNS, "g");
  group.setAttribute("transform", "rotate(-11)");

  const shells = [48, 78, 112, 150, 195, 250];

  shells.forEach(function (L, shellIndex) {
    [1, -1].forEach(function (side) {
      let d = "";
      for (let step = 0; step <= 60; step++) {
        const theta = 0.02 + (step / 60) * (Math.PI - 0.04);
        const r = L * Math.sin(theta) * Math.sin(theta);
        const x = side * r * Math.sin(theta);
        const y = -r * Math.cos(theta);
        d += (step === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
      }
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", d);
      path.setAttribute("pathLength", "1");
      path.setAttribute("class", "field-line");
      path.style.animationDelay = shellIndex * 0.12 + "s";
      path.style.opacity = String(1 - shellIndex * 0.13);
      group.appendChild(path);
    });
  });

  const core = document.createElementNS(svgNS, "circle");
  core.setAttribute("r", "17");
  core.setAttribute("class", "field-core");
  group.appendChild(core);

  svg.appendChild(group);
  holder.appendChild(svg);
}

drawField();
