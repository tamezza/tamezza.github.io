/* =========================================================
   SITE BEHAVIOUR
   Reads the lists in content.js and builds the pages.
   You should not need to edit this file to add content.
   ========================================================= */

const page = document.body.dataset.page; // set on <body> in each HTML file
const root = page === "post" ? "../" : ""; // posts live one folder down

const sections = { posts: posts, publications: publications, books: books, projects: projects };
const categoryNames = { quant: "Quant", data: "Data", dev: "Dev" };

/* ---------- small helpers ---------- */

// "C++" -> "cpp", "Power BI" -> "power-bi" (used in links to the Tags page)
function slug(text) {
  return text
    .toLowerCase()
    .replace(/\+/g, "p")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function formatDate(isoDate) {
  return new Date(isoDate + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function tagList(tags) {
  const list = element("ul", "tags");
  tags.forEach(function (tag) {
    const item = element("li");
    const link = element("a", "tag", tag);
    link.href = root + "tags.html#tag-" + slug(tag);
    item.appendChild(link);
    list.appendChild(item);
  });
  return list;
}

/* ---------- hide menu links of empty sections ---------- */
document.querySelectorAll("nav a[data-section]").forEach(function (link) {
  if (sections[link.dataset.section].length === 0) link.remove();
});

/* ---------- one row per post, publication or book ---------- */
function entryRow(item, type) {
  const row = element("article", "entry");

  let side = "";
  if (type === "posts") side = formatDate(item.date);
  if (type === "publications") side = String(item.year);
  if (type === "books") side = item.author;
  row.appendChild(element("p", "entry__side", side));

  const body = element("div");
  const title = element("h3");
  const target = item.url || item.link;
  if (target) {
    const link = element("a", "", item.title);
    link.href = /^https?:/.test(target) ? target : root + target;
    title.appendChild(link);
  } else {
    title.textContent = item.title;
  }
  body.appendChild(title);

  if (type === "publications") {
    body.appendChild(element("p", "entry__meta", item.kind + ", " + item.venue));
  }
  const text = item.summary || item.note;
  if (text) body.appendChild(element("p", "entry__text", text));
  if (item.tags && item.tags.length) body.appendChild(tagList(item.tags));

  row.appendChild(body);
  return row;
}

function fillList(holder, items, type, emptyText) {
  holder.textContent = "";
  if (items.length === 0) {
    holder.appendChild(element("p", "empty", emptyText));
    return;
  }
  items.forEach(function (item) {
    holder.appendChild(entryRow(item, type));
  });
}

const list = document.getElementById("list");

if (page === "posts") fillList(list, posts, "posts", "No posts yet.");
if (page === "publications") fillList(list, publications, "publications", "No publications yet.");
if (page === "books") fillList(list, books, "books", "No books yet.");

/* ---------- home: the newest posts ---------- */
if (page === "home") {
  const latest = document.getElementById("latest");
  const newest = posts.slice(0, 3);
  fillList(latest, newest, "posts", "The first post is on its way.");
  if (posts.length > newest.length) {
    const more = element("p", "more");
    const link = element("a", "", "All posts");
    link.href = "posts.html";
    more.appendChild(link);
    latest.appendChild(more);
  }
}

/* ---------- projects: cards with a field filter ---------- */
if (page === "projects") {
  const statusLine = document.getElementById("filter-status");
  const filterButtons = document.querySelectorAll(".filter");
  let selected = "all";
  list.className = "project-grid";

  const projectCard = function (project) {
    const card = element("article", "project project--" + project.categories[0]);

    const fields = element("p", "project__fields");
    project.categories.forEach(function (category, index) {
      fields.appendChild(element("span", "is-" + category, categoryNames[category]));
      if (index < project.categories.length - 1) {
        fields.appendChild(document.createTextNode(" and "));
      }
    });

    card.append(
      fields,
      element("h3", "", project.title),
      element("p", "project__summary", project.summary),
      tagList(project.tags)
    );

    if (project.link) {
      const link = element("a", "project__link", project.linkLabel || "View project");
      link.href = project.link;
      card.appendChild(link);
    }
    return card;
  };

  const showProjects = function () {
    const visible = projects.filter(function (project) {
      return selected === "all" || project.categories.includes(selected);
    });

    list.textContent = "";
    visible.forEach(function (project) {
      list.appendChild(projectCard(project));
    });

    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.category === selected));
    });

    statusLine.textContent =
      "Showing " + visible.length + " of " + projects.length + " projects.";
  };

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selected = button.dataset.category;
      showProjects();
    });
  });

  showProjects();
}

/* ---------- tags: every item on the site, grouped by tag ---------- */
if (page === "tags") {
  const typeNames = { posts: "Post", publications: "Publication", books: "Book", projects: "Project" };
  const groups = {}; // tag -> list of { item, type }

  Object.keys(sections).forEach(function (type) {
    sections[type].forEach(function (item) {
      (item.tags || []).forEach(function (tag) {
        if (!groups[tag]) groups[tag] = [];
        groups[tag].push({ item: item, type: type });
      });
    });
  });

  // most used tags first, then alphabetical
  const tags = Object.keys(groups).sort(function (a, b) {
    return groups[b].length - groups[a].length || a.localeCompare(b);
  });

  const index = document.getElementById("tag-index");
  tags.forEach(function (tag) {
    const item = element("li");
    const link = element("a", "", tag);
    link.href = "#tag-" + slug(tag);
    item.append(link, element("span", "tag-index__count", String(groups[tag].length)));
    index.appendChild(item);

    const section = element("section", "tag-group");
    section.id = "tag-" + slug(tag);
    section.appendChild(element("h2", "", tag));

    const items = element("ul", "tag-group__items");
    groups[tag].forEach(function (entry) {
      const row = element("li");
      row.appendChild(element("span", "tag-group__type", typeNames[entry.type]));
      const target = entry.item.url || entry.item.link;
      if (target) {
        const link = element("a", "", entry.item.title);
        link.href = target;
        row.appendChild(link);
      } else {
        row.appendChild(element("span", "", entry.item.title));
      }
      items.appendChild(row);
    });
    section.appendChild(items);
    list.appendChild(section);
  });

  if (tags.length === 0) list.appendChild(element("p", "empty", "No tags yet."));
}

/* ---------- profile photo: hide the frame if the file is missing ---------- */
const portrait = document.querySelector(".portrait");
if (portrait) {
  const hidePortrait = function () {
    portrait.style.display = "none";
  };
  portrait.addEventListener("error", hidePortrait);
  if (portrait.complete && portrait.naturalWidth === 0) hidePortrait();
}
