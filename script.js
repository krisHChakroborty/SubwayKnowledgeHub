/* ==========================================
   SUBWAY KNOWLEDGE HUB
   MAIN RESOURCE DATA
========================================== */


/* HOME CATEGORIES */

const resources = [

    {
        id: "rev",
        title: "REV 2027",
        description: "Restaurant Excellence Visit 2027 documents and audit preparation.",
        icon: "📘",
        type: "folder"
    },

    {
        id: "rev_comparison",
        title: "REV 2027 vs 2026",
        description: "Q3 FY27 vs Q1 2026 comparative overview, scoring, and auto-fail rules.",
        icon: "📊",
        type: "folder"
    },

    {
        id: "sandwich",
        title: "Sandwich Making Process",
        description: "Sandwich preparation SOP, training and videos.",
        icon: "🥪",
        type: "folder"
    },

    {
        id: "certifications",
        title: "My Certifications",
        description: "Your training and certification records.",
        icon: "🏅",
        type: "folder"
    },

    {
        id: "documents",
        title: "My Documents",
        description: "Your personal work-related documents.",
        icon: "📂",
        type: "folder"
    }

];


/* ==========================================
   FOLDER DOCUMENTS
========================================== */


const folders = {

    /* REV 2027 */

    rev: [

        {
            title: "REV 2027 EMEA Guidebook",

            description: "Complete Restaurant Excellence Visit 2027 guidebook.",

            icon: "📕",

            file: "pdfs/REV-2027/REV 2027 EMEA GUIDEBOOK (1).pdf"
        },

        {
            title: "11 REV Auto-Fail Posters",

            description: "Important automatic fail conditions and posters.",

            icon: "🚨",

            file: "pdfs/11-REV-Auto-Fail-Posters.pdf"
        },

        {
            title: "Mandatory Store Documents & Checklist",

            description: "Documents and checklists required at store level.",

            icon: "📋",

            file: "pdfs/Mandatory-Store-Documents-Checklist.pdf"
        },

        {
            title: "REV 2026 vs REV 2027",

            description: "Comparison of REV 2026 and REV 2027 changes.",

            icon: "📊",

            file: "pdfs/REV 2027 vs 2026.pdf"
        },

        {
            title: "Revised SOC 1 till 5 + MOC",

            description: "Store Operations Checklists (SOC 1–5) and Management Observation Checklist.",

            icon: "📚",

            file: "pdfs/Revised SOC 1 till 5 + MOC.pdf"
        },

        {
            title: "MIT Training Plan",

            description: "30-day Manager in Training learning plan, SOCs, and assessments.",

            icon: "🎓",

            file: "pdfs/MIT Training Plan.pdf"
        },

        {
            title: "New OJT Plan (SA)",

            description: "On-the-job training plan for Sandwich Artist.",

            icon: "👨‍🍳",

            file: "pdfs/New-OJT-Plan-SA.pdf"
        }

    ],


    /* REV 2027 vs 2026 */

    rev_comparison: [

        {
            title: "REV 2027 vs 2026 Comparison Guide",

            description: "45 questions, 85 max points, A–F grading thresholds, and 11 auto-fail rules.",

            icon: "📊",

            file: "pdfs/REV 2027 vs 2026.pdf"
        }

    ],


    /* SANDWICH MAKING PROCESS */

    sandwich: [

        {
            title: "Sandwich Making SOP",

            description: "Open the Subway GuideBook 2027 web SOP for sandwich preparation.",

            icon: "🥪",

            url: "https://krishchakroborty.github.io/SubwayGuideBook2027/"
        },

        {
            title: "Revised SOC 1 till 5 + MOC",

            description: "Station Observation Checklists including Sandwich Making & MOC.",

            icon: "📚",

            file: "pdfs/Revised SOC 1 till 5 + MOC.pdf"
        },

        {
            title: "Sandwich Making Training Video",

            description: "Watch the sandwich making training video.",

            icon: "🎬",

            video: "videos/sandwich-making.mp4"
        }

    ],


    /* MY CERTIFICATIONS */

    certifications: [

        {
            title: "MIT Training Plan",

            description: "Manager in Training 30-day training plan & assessment tracker.",

            icon: "🎓",

            file: "pdfs/MIT Training Plan.pdf"
        },

        {
            title: "My Certifications",

            description: "Your personal training and certification document.",

            icon: "🏅",

            file: "pdfs/My-Certifications.pdf"
        }

    ],


    /* MY DOCUMENTS */

    documents: [

        {
            title: "My Documents",

            description: "Your personal documents and records.",

            icon: "📁",

            file: "pdfs/My-Documents.pdf"
        }

    ]

};


/* ==========================================
   HTML ELEMENTS
========================================== */


const resourceGrid = document.getElementById("resourceGrid");

const pageTitle = document.getElementById("pageTitle");

const backButton = document.getElementById("backButton");

const searchInput = document.getElementById("searchInput");

const clearSearch = document.getElementById("clearSearch");


/* CURRENT PAGE */

let currentFolder = null;


/* ==========================================
   CREATE FOLDER CARD
========================================== */


function createFolderCard(item) {

    const card = document.createElement("article");

    card.className = "resource-card";


    const icon = document.createElement("div");

    icon.className = "card-icon";

    icon.textContent = item.icon;


    const heading = document.createElement("h3");

    heading.textContent = item.title;


    const description = document.createElement("p");

    description.textContent = item.description;


    const button = document.createElement("button");

    button.className = "card-action";

    button.textContent = "Open Folder →";

    button.type = "button";


    button.addEventListener("click", function () {

        openFolder(item.id, item.title);

    });


    card.append(
        icon,
        heading,
        description,
        button
    );


    return card;

}


/* ==========================================
   CREATE FILE CARD
========================================== */


function createFileCard(item) {

    const card = document.createElement("article");

    card.className = "resource-card";


    const icon = document.createElement("div");

    icon.className = "card-icon";

    icon.textContent = item.icon;


    const heading = document.createElement("h3");

    heading.textContent = item.title;


    const description = document.createElement("p");

    description.textContent = item.description;


    const actions = document.createElement("div");

    actions.className = "file-actions";


    /* EXTERNAL LINK BUTTON */

    if (item.url) {

        const openLink = document.createElement("a");

        openLink.className = "open-link";

        openLink.href = item.url;

        openLink.target = "_blank";

        openLink.rel = "noopener noreferrer";

        openLink.textContent = "Open SOP Guide";


        actions.append(openLink);

    }


    /* PDF BUTTONS */

    if (item.file) {

        const openButton = document.createElement("a");

        openButton.className = "open-link";

        openButton.href = item.file;

        openButton.target = "_blank";

        openButton.rel = "noopener";

        openButton.textContent = "Open PDF";


        const downloadButton = document.createElement("a");

        downloadButton.className = "download-link";

        downloadButton.href = item.file;

        downloadButton.download = "";

        downloadButton.textContent = "Download";


        actions.append(
            openButton,
            downloadButton
        );

    }


    /* VIDEO BUTTONS */

    if (item.video) {

        const playButton = document.createElement("a");

        playButton.className = "open-link";

        playButton.href = item.video;

        playButton.target = "_blank";

        playButton.rel = "noopener";

        playButton.textContent = "Play Video";


        const downloadButton = document.createElement("a");

        downloadButton.className = "download-link";

        downloadButton.href = item.video;

        downloadButton.download = "";

        downloadButton.textContent = "Download";


        actions.append(
            playButton,
            downloadButton
        );

    }


    card.append(
        icon,
        heading,
        description,
        actions
    );


    return card;

}


/* ==========================================
   RENDER RESOURCES
========================================== */


function render(items) {

    resourceGrid.replaceChildren();


    if (!items.length) {

        const empty = document.createElement("div");

        empty.className = "empty";

        empty.textContent = "No matching resources found.";

        resourceGrid.appendChild(empty);

        return;

    }


    items.forEach(function (item) {

        let card;


        if (item.type === "folder") {

            card = createFolderCard(item);

        } else {

            card = createFileCard(item);

        }


        resourceGrid.appendChild(card);

    });

}


/* ==========================================
   OPEN FOLDER
========================================== */


function openFolder(id, title) {

    if (!folders[id]) return;


    currentFolder = id;


    pageTitle.textContent = title;


    backButton.hidden = false;


    searchInput.value = "";

    clearSearch.style.display = "none";


    render(folders[id]);

}


/* ==========================================
   GO BACK HOME
========================================== */


function goHome() {

    currentFolder = null;


    pageTitle.textContent = "Learning Categories";


    backButton.hidden = true;


    searchInput.value = "";

    clearSearch.style.display = "none";


    render(resources);

}


backButton.addEventListener("click", goHome);


/* ==========================================
   SEARCH
========================================== */


function searchResources() {

    const query = searchInput.value
        .toLowerCase()
        .trim();


    clearSearch.style.display = query ? "block" : "none";


    if (!query) {

        pageTitle.textContent = currentFolder
            ? getFolderTitle(currentFolder)
            : "Learning Categories";


        render(
            currentFolder
                ? folders[currentFolder]
                : resources
        );


        return;

    }


    const allItems = [

        ...resources,

        ...Object.values(folders).flat()

    ];


    const filtered = allItems.filter(function (item) {

        return (

            item.title.toLowerCase().includes(query) ||

            item.description.toLowerCase().includes(query)

        );

    });


    pageTitle.textContent = "Search Results";


    render(filtered);

}


function getFolderTitle(id) {

    const folder = resources.find(function (item) {

        return item.id === id;

    });


    return folder ? folder.title : "Learning Categories";

}


searchInput.addEventListener("input", searchResources);


/* ==========================================
   CLEAR SEARCH
========================================== */


clearSearch.addEventListener("click", function () {

    searchInput.value = "";

    searchResources();

    searchInput.focus();

});


/* ==========================================
   INITIAL LOAD
========================================== */


render(resources);