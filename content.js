/* =========================================================
   CONTENT OF THE SITE
   Everything listed on the site lives in this file.
   To add an item, copy one { ... } block inside the right
   list, paste it at the TOP of that list and change the text.

   tags: any words you like. Items sharing a tag are grouped
         on the Tags page automatically.
   A section with an empty list is hidden from the menu.
   ========================================================= */

/* ---------- POSTS ----------
   Each post is its own page in the "posts" folder.
   To write a new one: copy posts/earth-magnetic-field.html,
   rename the copy, change its text, then add a block here.
   date: year-month-day                                       */
const posts = [
  {
    title: "Drawing the Earth's magnetic field in the browser",
    date: "2026-12-11",
    summary:
      "How the 3D Earth on the home page is drawn from one short equation for dipole field lines.",
    url: "posts/earth-magnetic-field.html",
    tags: ["Geomagnetism", "JavaScript", "Visualisation"],
  },
];

/* ---------- PUBLICATIONS ----------
   This is your own selection, shown under "Selected work".
   The full record below it comes from ORCID automatically.
   image:  optional picture (a plot), saved in images/plots/
   credit: optional line shown under the picture             */
const orcidId = "0009-0008-5694-4752";

const publications = [
  {
    title: "In-situ calibration of large-radius b-jets with Z(bb)+photon and Z(bb)+jets events",
    kind: "ATLAS public plots",
    venue: "JETM-2026-02",
    year: 2026,
    url: "https://atlas.web.cern.ch/Atlas/GROUPS/PHYSICS/PLOTS/JETM-2026-02/",
    image: "",
    credit: "ATLAS Collaboration, CC BY 4.0",
    tags: ["Particle physics", "ATLAS", "Calibration", "Uncertainties"],
  },
  {
    title:
      "Study of di-Higgs production for new physics and upgrade of the tracker of the ATLAS experiment for the high-luminosity phase of the LHC",
    kind: "PhD thesis",
    venue: "Sorbonne Université",
    year: 2026,
    url: "https://indico.in2p3.fr/event/40918/contributions/178817/attachments/104320/162770/Defence.pdf",
    linkLabel: "Defence slides",
    tags: ["Particle physics", "ATLAS", "Higgs boson"],
  },
  {
    title: "International Geomagnetic Reference Field: the fourteenth generation",
    kind: "Journal article",
    venue: "Earth, Planets and Space 78, 127",
    year: 2026,
    url: "https://doi.org/10.1186/s40623-025-02360-0",
    linkLabel: "Read the article",
    tags: ["Geomagnetism", "IGRF", "Modelling"],
  },
  {
    title: "Geomagnetic field modelling and USTHB IGRF-14 candidates",
    kind: "Journal article",
    venue: "Earth, Planets and Space",
    year: 2026,
    url: "https://doi.org/10.1186/s40623-026-02479-8",
    linkLabel: "Read the article",
    tags: ["Geomagnetism", "IGRF", "Modelling", "Spherical harmonics"],
  },
  {
    title: "Dynamic Aperture Model for LHC Integrated Luminosity Optimisation",
    kind: "Master's thesis",
    venue: "Università di Bologna and CERN",
    year: 2023,
    url: "https://amslaurea.unibo.it/id/eprint/30109/",
    linkLabel: "Read the thesis",
    tags: ["Accelerator physics", "Optimisation", "Modelling"],
  },
];

/* ---------- BOOKS ----------
   The list is empty, so "Books" is hidden from the menu.
   Remove the two slashes in front of each line of the example
   and change the text to add your first book.                */
const books = [
  // {
  //   title: "Title of the book",
  //   author: "Author name",
  //   note: "One or two sentences on what you took from it.",
  //   link: "",
  //   tags: ["Statistics"],
  // },
];

/* ---------- PROJECTS ----------
   categories: one or more of "quant", "data", "dev"
               (the first one sets the colour of the card)
   link:       leave as "" if there is nothing to link to    */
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
    link: "",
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
