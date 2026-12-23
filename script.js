
const resources = [

    {
        id: 1,
        title: "REV 2027",
        description: "Revised REV 2027 audit standards, scoring system, grade thresholds and audit requirements.",
        type: "PDF",
        icon: "📕",
        file: "pdfs/REV-2027.pdf",
        keywords: "rev 2027 audit scoring grade"
    },

    {
        id: 2,
        title: "11 REV Auto-Fail Posters",
        description: "Collection of 11 important REV automatic-fail posters for store reference.",
        type: "PDF",
        icon: "⚠️",
        file: "pdfs/11-REV-Auto-Fail-Posters.pdf",
        keywords: "rev auto fail posters"
    },

    {
        id: 3,
        title: "Mandatory Store Documents & Checklist",
        description: "Mandatory documents and checklists required at store level for FDA visits and the new REV 2027 audit.",
        type: "PDF",
        icon: "📋",
        file: "pdfs/Mandatory-Store-Documents-Checklist.pdf",
        keywords: "mandatory documents checklist FDA"
    },

    {
        id: 4,
        title: "REV 2026 vs REV 2027",
        description: "Comparison of REV 2026 and REV 2027, including important changes and updated requirements.",
        type: "PDF",
        icon: "📊",
        file: "pdfs/REV-2026-vs-REV-2027.pdf",
        keywords: "rev 2026 2027 comparison"
    },

    {
        id: 5,
        title: "SOC 1 to 5 + MOC",
        description: "Complete SOC 1, SOC 2, SOC 3, SOC 4, SOC 5 and MOC training reference.",
        type: "PDF",
        icon: "📘",
        file: "pdfs/SOC-1-to-5-MOC.pdf",
        keywords: "SOC MOC training"
    },

    {
        id: 6,
        title: "MIT Training Plan",
        description: "Manager in Training programme and training plan.",
        type: "PDF",
        icon: "🎓",
        file: "pdfs/MIT-Training-Plan.pdf",
        keywords: "MIT manager training plan"
    },

    {
        id: 7,
        title: "New OJT Plan (SA)",
        description: "New On-the-Job Training plan for SA.",
        type: "PDF",
        icon: "📝",
        file: "pdfs/New-OJT-Plan-SA.pdf",
        keywords: "new OJT plan SA"
    },

    {
        id: 8,
        title: "My Certifications",
        description: "Your personal Subway training certificates and completed course certifications.",
        type: "My Certificates",
        icon: "🏆",
        action: "certifications",
        keywords: "my certifications certificates training"
    },

    {
        id: 9,
        title: "My Documents",
        description: "Your personal documents and additional Subway reference files.",
        type: "Personal Documents",
        icon: "📁",
        action: "documents",
        keywords: "my documents personal files"
    }

];


/* PERSONAL CERTIFICATIONS */

const myCertifications = [

    {
        id: 101,
        title: "My Certification 1",
        description: "Add your certificate PDF here.",
        type: "PDF",
        icon: "🏅",
        file: "my-certifications/certificate-1.pdf",
        keywords: "certificate certification"
    },

    {
        id: 102,
        title: "My Certification 2",
        description: "Add another certificate PDF here.",
        type: "PDF",
        icon: "🏅",
        file: "my-certifications/certificate-2.pdf",
        keywords: "certificate certification"
    }

];


/* MY DOCUMENTS */

const myDocuments = [

    {
        id: 201,
        title: "My Document 1",
        description: "Your personal Subway document.",
        type: "PDF",
        icon: "📄",
        file: "my-documents/document-1.pdf",
        keywords: "my document"
    },

    {
        id: 202,
        title: "My Document 2",
        description: "Additional personal reference document.",
        type: "PDF",
        icon: "📄",
        file: "my-documents/document-2.pdf",
        keywords: "my document"
    }

];


const resourceList = document.getElementById("resourceList");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const sectionHeading = document.getElementById("sectionHeading");
const backBtn = document.getElementById("backBtn");

let currentSection = "home";


/* DISPLAY CARDS */

function displayResources(data) {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredResources = data.filter(resource => {

        const searchableText = (
            resource.title + " " +
            resource.description + " " +
            resource.keywords
        ).toLowerCase();

        return searchableText.includes(searchText);

    });

    resourceList.innerHTML = "";

    filteredResources.forEach(resource => {

        const card = document.createElement("div");
        card.className = "resource-card";

        const icon = document.createElement("div");
        icon.className = "resource-icon";
        icon.textContent = resource.icon;

        const type = document.createElement("span");
        type.className = "resource-type";
        type.textContent = resource.type;

        const title = document.createElement("h3");
        title.textContent = resource.title;

        const description = document.createElement("p");
        description.textContent = resource.description;

        const link = document.createElement("a");
        link.className = "resource-link";
        link.textContent = resource.action ? "Open" : "Open PDF";

        if (resource.action) {

            link.href = "#";
            link.addEventListener("click", function(event) {
                event.preventDefault();
                openSection(resource.action);
            });

        } else {

            link.href = resource.file;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

        }

        card.appendChild(icon);
        card.appendChild(type);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(link);

        resourceList.appendChild(card);

    });

    noResults.hidden = filteredResources.length > 0;

}


/* OPEN PERSONAL SECTION */

function openSection(section) {

    currentSection = section;

    searchInput.value = "";

    if (section === "certifications") {

        sectionHeading.textContent = "My Certifications";
        displayResources(myCertifications);

    } else if (section === "documents") {

        sectionHeading.textContent = "My Documents";
        displayResources(myDocuments);

    }

    backBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* BACK TO HOME */

function goHome() {

    currentSection = "home";

    sectionHeading.textContent = "Documents & Resources";

    searchInput.value = "";

    displayResources(resources);

    backBtn.hidden = true;

}


/* BACK BUTTON EVENT */

backBtn.addEventListener("click", goHome);


/* SEARCH */

searchInput.addEventListener("input", function() {

    if (currentSection === "certifications") {

        displayResources(myCertifications);

    } else if (currentSection === "documents") {

        displayResources(myDocuments);

    } else {

        displayResources(resources);

    }

});


/* INITIAL DISPLAY */

displayResources(resources);
