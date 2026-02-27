const cards = document.querySelectorAll(".card");
const uploadPanel = document.getElementById("uploadPanel");
const uploadBox = document.getElementById("uploadBox");
const fileInput = document.getElementById("fileInput");
const previewGrid = document.getElementById("previewGrid");
const analyzeBtn = document.querySelector(".analyze-btn");

const dashPage = document.getElementById("page-dashboard");
const reportsPage = document.getElementById("page-reports");
const navDash = document.getElementById("nav-dash");
const navReports = document.getElementById("nav-reports");

let filesArray = [];

/* SHOW UPLOAD PANEL */
cards.forEach(card => {
  card.addEventListener("click", () => {
    uploadPanel.classList.add("active");
  });
});

/* FILE UPLOAD LOGIC */
uploadBox.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", e => {
  handleFiles(e.target.files);
});

function handleFiles(files) {
  [...files].forEach(file => {
    filesArray.push(file);
  });
  renderPreview();
}

/* RENDER PREVIEW WITH INDIVIDUAL DELETE BUTTON */
function renderPreview() {
  previewGrid.innerHTML = "";
  filesArray.forEach((file, index) => {
    const div = document.createElement("div");
    div.classList.add("preview-item");
    div.innerHTML = `
        <div style="flex: 1">
            <p style="font-size: 12px; font-weight: 600;">${file.name}</p>
            <div style="width: 100%; height: 4px; background: #eee; border-radius: 2px; margin-top: 5px;">
                <div style="width: 100%; height: 100%; background: #4f7df3; border-radius: 2px;"></div>
            </div>
        </div>
        <span class="delete-file" onclick="removeFile(${index})">✕</span>
    `;
    previewGrid.appendChild(div);
  });
}

/* DELETE SINGLE FILE */
function removeFile(index) {
    filesArray.splice(index, 1);
    renderPreview();
    if (filesArray.length === 0) {
        uploadPanel.classList.remove("active");
    }
}

/* ANALYZE & SWITCH TO REPORTS */
analyzeBtn.addEventListener("click", () => {
    if (filesArray.length === 0) {
        alert("Please upload some reports first!");
        return;
    }

    analyzeBtn.textContent = "Analyzing...";
    
    setTimeout(() => {
        showReportsPage();
    }, 1200);
});

/* SIDEBAR NAVIGATION */
navDash.addEventListener("click", () => {
    reportsPage.style.display = "none";
    dashPage.style.display = "block";
    navReports.classList.remove("active");
    navDash.classList.add("active");
    analyzeBtn.textContent = "Analyze";
});

navReports.addEventListener("click", () => {
    if (filesArray.length > 0) {
        showReportsPage();
    } else {
        alert("Please upload and analyze reports first to view this page.");
    }
});

function showReportsPage() {
    dashPage.style.display = "none";
    reportsPage.style.display = "block";
    navDash.classList.remove("active");
    navReports.classList.add("active");
}

/* CLEAR ALL */
document.getElementById("clearAll").addEventListener("click", (e) => {
    e.preventDefault();
    filesArray = [];
    renderPreview();
    uploadPanel.classList.remove("active");
});