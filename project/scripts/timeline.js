// ---------- Data ----------

const milestones = [
    {
        year: 1981,
        title: "Printing in layers is described",
        description: "Hideo Kodama, a researcher in Nagoya, Japan, published a way to build solid models by hardening thin layers of light-sensitive resin with UV light. It is often called the first description of 3D printing.",
        image: "images/timeline-1981.webp",
        alt: "Diagram of a printer that cures liquid resin with light, one layer at a time",
        category: "Research"
    },
    {
        year: 1984,
        title: "Stereolithography is patented",
        description: "Chuck Hull filed a patent for stereolithography (SLA), which uses a UV laser to cure liquid resin one layer at a time. It was granted in 1986, the same year he co-founded 3D Systems.",
        image: "images/timeline-1984.webp",
        alt: "A clear gear housing made by stereolithography",
        category: "Industrial"
    },
    {
        year: 1986,
        title: "Laser sintering is invented",
        description: "Carl Deckard, then a graduate student at the University of Texas at Austin, filed a patent for selective laser sintering (SLS). A laser fuses powder, and the loose powder around the part holds it up while it prints.",
        image: "images/timeline-1986.webp",
        alt: "An EOS Formiga P 110 laser sintering printer",
        category: "Industrial"
    },
    {
        year: 1989,
        title: "Fused deposition modeling is patented",
        description: "Scott Crump filed a patent for fused deposition modeling (FDM), which pushes melted plastic through a hot nozzle, and co-founded Stratasys the same year. Most desktop printers use this method today.",
        image: "images/timeline-1989.webp",
        alt: "A Stratasys FDM 2000 printer",
        category: "Industrial"
    },
    {
        year: 1993,
        title: "MIT patents binder jetting",
        description: "MIT researchers led by Emanuel Sachs patented a process that sprays liquid binder from an inkjet-style print head onto thin layers of powder. MIT credits Sachs with coining the term “3D printing.”",
        image: "images/timeline-1993.webp",
        alt: "A Z Corporation ZPrinter 650 binder jetting printer",
        category: "Research"
    },
    {
        year: 2005,
        title: "RepRap starts the open-source movement",
        description: "Adrian Bowyer at the University of Bath started RepRap, an open-source printer designed to print about 70% of its own parts. Anyone could copy and improve the designs.",
        image: "images/timeline-2005.webp",
        alt: "A green and blue RepRap Darwin part printed by another RepRap",
        category: "Hobby"
    },
    {
        year: 2008,
        title: "Thingiverse opens",
        description: "Thingiverse launched as a free site for sharing printable designs. People without CAD skills could now download a model and print it.",
        image: "images/timeline-2008.webp",
        alt: "3DBenchy, a free test model people download and print",
        category: "Hobby"
    },
    {
        year: 2009,
        title: "The FDM patent expires",
        description: "Crump's FDM patent expired, so anyone could sell printers that used the process. MakerBot was founded the same year and sold its first printer, the Cupcake CNC, as a $750 kit.",
        image: "images/timeline-2009.webp",
        alt: "A MakerBot Cupcake CNC in its laser-cut wooden frame",
        category: "Hobby"
    },
    {
        year: 2012,
        title: "Resin printing reaches the desktop",
        description: "Formlabs raised nearly $3 million on Kickstarter for the Form 1, a desktop stereolithography printer. Until then, resin printing had been mostly limited to industrial machines.",
        image: "images/timeline-2012.webp",
        alt: "A Formlabs Form 1 resin printer with its orange cover",
        category: "Hobby"
    },
    {
        year: 2015,
        title: "The first 3D-printed drug is approved",
        description: "The U.S. Food and Drug Administration approved Spritam, an epilepsy medication made by 3D printing. Its porous structure lets a high-dose tablet break apart quickly with a sip of liquid.",
        image: "images/timeline-2015.webp",
        alt: "Tablets on a white plate",
        category: "Medical"
    },
    {
        year: 2018,
        title: "A complete printer for about $200",
        description: "Low-cost printers such as the Creality Ender 3 sold for around $200, putting 3D printing within reach of students and hobbyists.",
        image: "images/timeline-2018.webp",
        alt: "A Creality Ender 3 desktop printer",
        category: "Hobby"
    },
    {
        year: 2020,
        title: "Makers respond to COVID-19",
        description: "When hospitals ran short of protective gear, hobbyists and companies around the world printed face shield frames and other parts for health care workers.",
        image: "images/timeline-2020.webp",
        alt: "A row of printers making green face shield frames",
        category: "Medical"
    }
];

const eraNames = {
    origins: "Origins",
    "open-source": "Open source",
    mainstream: "Mainstream"
};

// ---------- Functions ----------

function eraOf(year) {
    if (year < 2000) {
        return "origins";
    } else if (year < 2013) {
        return "open-source";
    } else {
        return "mainstream";
    }
}

const timeline = document.querySelector("#timeline");
const count = document.querySelector("#count");
const filterButtons = document.querySelectorAll(".filters button");

function fadeIn(img) {
    img.classList.add("loaded");
}

function renderMilestones(items) {
    timeline.innerHTML = items.map(milestone => `
    <li class="milestone">
      <img src="${milestone.image}" alt="${milestone.alt}" width="400" height="267" loading="lazy">
      <div>
        <time datetime="${milestone.year}">${milestone.year}</time>
        <h2>${milestone.title}</h2>
        <span class="tag">${eraNames[eraOf(milestone.year)]} · ${milestone.category}</span>
        <p>${milestone.description}</p>
      </div>
    </li>`).join("");

    count.textContent = `Showing ${items.length} of ${milestones.length} milestones`;

    // Fade each image in once it has loaded.
    timeline.querySelectorAll("img").forEach(img => {
        if (img.complete) {
            fadeIn(img);
        } else {
            img.addEventListener("load", () => fadeIn(img));
        }
    });
}

function filterByEra(event) {
    const clicked = event.currentTarget;
    const era = clicked.dataset.era;

    filterButtons.forEach(button => button.setAttribute("aria-pressed", button === clicked));

    const items = era === "all"
        ? milestones
        : milestones.filter(milestone => eraOf(milestone.year) === era);

    renderMilestones(items);
}

filterButtons.forEach(button => button.addEventListener("click", filterByEra));

renderMilestones(milestones);