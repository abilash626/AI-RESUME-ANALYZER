/* ============================================================
   AI Resume Analyzer - JavaScript
   Handles: file upload (drag-drop + click), PDF/DOCX text
   extraction, skill matching, progress circle, suggestions,
   dark mode, and demo resume.
   ============================================================ */

/* ---------- 1. Predefined job roles and required skills ---------- */
const jobSkills = {
  "Data Analyst": ["Python", "SQL", "Excel", "Power BI", "Tableau", "Pandas", "NumPy", "Statistics"],
  "AI Engineer": ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "NumPy", "Pandas", "SQL"],
  "Web Developer": ["HTML", "CSS", "JavaScript", "React", "Git", "GitHub", "REST API"],
  "Python Developer": ["Python", "OOP", "SQL", "Git", "Django", "Flask", "APIs", "Pandas"],
  "Business Analyst": ["Excel", "SQL", "Power BI", "Tableau", "Communication", "Requirements Analysis", "Business Analysis"]
};

/* ---------- 2. Sample resume text (used by "Try Demo Resume") ---------- */
const sampleResume = `John Doe
Email: john.doe@email.com | Phone: +1-555-0192

PROFESSIONAL SUMMARY
Results-driven Data Analyst with 3+ years of experience turning data into
actionable insights. Skilled in Python, SQL, and data visualization.

SKILLS
- Programming: Python, SQL
- Libraries: Pandas, NumPy
- Visualization: Tableau
- Tools: Excel, Git, GitHub
- Concepts: Statistics, Data Cleaning, Reporting

EXPERIENCE
Data Analyst | XYZ Corp (2022 - Present)
- Built dashboards in Tableau to track KPIs.
- Automated reports using Python and Pandas.
- Queried large datasets with SQL.
- Performed statistical analysis using NumPy.

EDUCATION
B.Sc. in Statistics, University of Example (2021)`;

/* ---------- 3. Configure PDF.js worker ---------- */
/* PDF.js needs a separate "worker" script to parse PDFs in the background. */
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

/* ---------- 4. Grab DOM elements ---------- */
const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const fileInfo = document.getElementById("fileInfo");
const fileName = document.getElementById("fileName");
const fileMeta = document.getElementById("fileMeta");
const removeFileBtn = document.getElementById("removeFile");
const uploadError = document.getElementById("uploadError");
const previewSection = document.getElementById("previewSection");
const previewText = document.getElementById("previewText");
const jobRoleEl = document.getElementById("jobRole");
const analyzeBtn = document.getElementById("analyzeBtn");
const demoBtn = document.getElementById("demoBtn");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");

const resultsCard = document.getElementById("resultsCard");
const progressRing = document.getElementById("progressRing");
const progressValue = document.getElementById("progressValue");
const strengthMessage = document.getElementById("strengthMessage");
const matchSummary = document.getElementById("matchSummary");
const matchedSkillsEl = document.getElementById("matchedSkills");
const missingSkillsEl = document.getElementById("missingSkills");
const suggestionsList = document.getElementById("suggestionsList");

/* Circle geometry: radius = 70 → circumference = 2 * PI * 70 */
const CIRCUMFERENCE = 2 * Math.PI * 70;

/* Holds the extracted resume text (set after a file is processed) */
let extractedText = "";

/* ---------- 5. Dark mode toggle ---------- */
function initTheme() {
  /* Remember user's choice across page reloads */
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeIcon.textContent = "☀️";
  }
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

/* ---------- 6. Drag-and-drop + click to browse ---------- */
/* A counter helps handle the dragenter/dragleave flicker when moving
   the cursor over child elements inside the drop zone. */
let dragCounter = 0;

/* Click anywhere on the drop zone → open the file picker */
dropZone.addEventListener("click", () => {
  fileInput.click();
});

/* User starts dragging a file over the drop zone */
dropZone.addEventListener("dragenter", (e) => {
  e.preventDefault();
  dragCounter++;
  dropZone.classList.add("drag-over");
});

/* Necessary to allow a drop (prevent default) */
dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
});

/* User moves the file out of the drop zone */
dropZone.addEventListener("dragleave", (e) => {
  e.preventDefault();
  dragCounter--;
  if (dragCounter === 0) {
    dropZone.classList.remove("drag-over");
  }
});

/* User drops the file */
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dragCounter = 0;
  dropZone.classList.remove("drag-over");

  const files = e.dataTransfer.files;
  if (files.length > 0) {
    handleFile(files[0]);
  }
});

/* User selects a file via the file picker */
fileInput.addEventListener("change", (e) => {
  if (e.target.files.length > 0) {
    const file = e.target.files[0];
    /* Reset input so the same file can be selected again later */
    fileInput.value = "";
    handleFile(file);
  }
});

/* ---------- 7. Handle the uploaded file ---------- */
async function handleFile(file) {
  /* Reset previous state */
  hideError();
  hideResults();
  extractedText = "";

  /* Check file type by extension and MIME type */
  const lowerName = file.name.toLowerCase();
  const isPdf =
    lowerName.endsWith(".pdf") || file.type === "application/pdf";
  const isDocx =
    lowerName.endsWith(".docx") ||
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  if (!isPdf && !isDocx) {
    showError("Unsupported file type. Please upload a PDF or DOCX file.");
    return;
  }

  /* Show loading state on the drop zone */
  dropZone.classList.add("loading");

  try {
    /* Read the file as an ArrayBuffer (needed by both libraries) */
    const arrayBuffer = await file.arrayBuffer();

    /* Extract text depending on file type */
    let text = "";
    if (isPdf) {
      text = await extractPdfText(arrayBuffer);
    } else {
      text = await extractDocxText(arrayBuffer);
    }

    /* Make sure we actually got some text */
    if (!text || text.trim().length === 0) {
      showError(
        "Could not extract any text from this file. It may be a scanned image PDF."
      );
      dropZone.classList.remove("loading");
      return;
    }

    /* Store the extracted text for analysis */
    extractedText = text;

    /* Show file info (name, type, size) */
    fileName.textContent = file.name;
    fileMeta.textContent = `${isPdf ? "PDF" : "DOCX"} • ${formatFileSize(file.size)}`;
    fileInfo.classList.remove("hidden");

    /* Show extracted text preview */
    previewText.textContent = text;
    previewSection.classList.remove("hidden");

    /* Hide the drop zone (file is loaded) */
    dropZone.classList.remove("loading");
    dropZone.classList.add("hidden");

  } catch (err) {
    console.error("File read error:", err);
    showError("Could not read the file. Please try a different file.");
    dropZone.classList.remove("loading");
  }
}

/* ---------- 8. Extract text from PDF using PDF.js ---------- */
async function extractPdfText(arrayBuffer) {
  if (!window.pdfjsLib) {
    throw new Error("PDF.js library not loaded.");
  }

  /* Load the PDF document */
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = "";

  /* Loop through every page and grab its text content */
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    /* Each item has a .str property — join them with spaces */
    const pageText = content.items.map((item) => item.str).join(" ");
    fullText += pageText + "\n";
  }

  return fullText;
}

/* ---------- 9. Extract text from DOCX using Mammoth.js ---------- */
async function extractDocxText(arrayBuffer) {
  if (!window.mammoth) {
    throw new Error("Mammoth.js library not loaded.");
  }

  /* extractRawText returns { value: string, messages: [] } */
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

/* ---------- 10. Helper: format file size ---------- */
function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

/* ---------- 11. Helper: show / hide error ---------- */
function showError(message) {
  uploadError.textContent = message;
  uploadError.classList.remove("hidden");
}

function hideError() {
  uploadError.classList.add("hidden");
  uploadError.textContent = "";
}

/* ---------- 12. Helper: hide results card ---------- */
function hideResults() {
  resultsCard.classList.add("hidden");
}

/* ---------- 13. Remove uploaded file ---------- */
removeFileBtn.addEventListener("click", () => {
  /* Reset everything back to the initial upload state */
  extractedText = "";
  fileInput.value = "";
  fileInfo.classList.add("hidden");
  previewSection.classList.add("hidden");
  previewText.textContent = "";
  hideError();
  hideResults();
  dropZone.classList.remove("hidden", "loading", "drag-over");
});

/* ---------- 14. Analyze resume ---------- */
analyzeBtn.addEventListener("click", () => {
  /* Check that a resume has been uploaded (or demo loaded) */
  if (!extractedText || extractedText.trim() === "") {
    showError("Please upload a resume file first.");
    return;
  }

  /* Check that a job role has been selected */
  const jobRole = jobRoleEl.value;
  if (jobRole === "") {
    alert("Please select a target job role.");
    jobRoleEl.focus();
    return;
  }

  hideError();

  /* Get the required skills for the chosen role */
  const requiredSkills = jobSkills[jobRole];

  /* Convert resume text to lowercase for case-insensitive matching */
  const resumeLower = extractedText.toLowerCase();

  /* Check each required skill against the resume */
  const matchedSkills = [];
  const missingSkills = [];

  requiredSkills.forEach((skill) => {
    if (resumeLower.includes(skill.toLowerCase())) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  /* Calculate match percentage */
  const matchPercentage = Math.round(
    (matchedSkills.length / requiredSkills.length) * 100
  );

  /* Show the results card */
  resultsCard.classList.remove("hidden");

  /* Animate the circular progress + counting number */
  animateProgress(matchPercentage);

  /* Show strength message (e.g. "Excellent Match 🚀") */
  strengthMessage.textContent = getStrengthMessage(matchPercentage);
  strengthMessage.style.color = getStrengthColor(matchPercentage);

  /* Show a one-line summary */
  matchSummary.textContent =
    `${matchedSkills.length} of ${requiredSkills.length} required skills matched for ${jobRole}.`;

  /* Render matched & missing skill badges */
  renderBadges(matchedSkillsEl, matchedSkills, "matched");
  renderBadges(missingSkillsEl, missingSkills, "missing");

  /* Generate suggestions based on missing skills */
  renderSuggestions(missingSkills, jobRole);

  /* Smoothly scroll to the results */
  resultsCard.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------- 15. Animate the circular progress ---------- */
function animateProgress(percentage) {
  /* The ring "fills" by reducing the dash offset from full to partial */
  const offset = CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE;

  /* Reset first so the animation replays every time */
  progressRing.style.strokeDashoffset = CIRCUMFERENCE;
  progressValue.textContent = "0";

  /* Small delay lets the reset take effect before animating */
  setTimeout(() => {
    progressRing.style.strokeDashoffset = offset;
    progressRing.style.stroke = getStrengthColor(percentage);
  }, 50);

  /* Count the number up from 0 to the target percentage */
  let current = 0;
  const step = Math.max(1, Math.ceil(percentage / 30));
  const counter = setInterval(() => {
    current += step;
    if (current >= percentage) {
      current = percentage;
      clearInterval(counter);
    }
    progressValue.textContent = current;
  }, 30);
}

/* ---------- 16. Strength message + color ---------- */
function getStrengthMessage(percentage) {
  if (percentage >= 80) return "Excellent Match 🚀";
  if (percentage >= 60) return "Good Match 👍";
  if (percentage >= 40) return "Average Match 📈";
  return "Needs Improvement 💪";
}

function getStrengthColor(percentage) {
  if (percentage >= 80) return "#10b981"; /* green  */
  if (percentage >= 60) return "#6366f1"; /* indigo */
  if (percentage >= 40) return "#f59e0b"; /* amber  */
  return "#ef4444";                       /* red    */
}

/* ---------- 17. Render skill badges ---------- */
function renderBadges(container, skills, type) {
  container.innerHTML = "";

  if (skills.length === 0) {
    const empty = document.createElement("span");
    empty.className = "match-summary";
    empty.textContent =
      type === "matched"
        ? "No matching skills found."
        : "Great! You have all required skills. 🎉";
    container.appendChild(empty);
    return;
  }

  skills.forEach((skill) => {
    const badge = document.createElement("span");
    badge.className = `badge badge-${type}`;
    badge.textContent = type === "matched" ? `✓ ${skill}` : `✗ ${skill}`;
    container.appendChild(badge);
  });
}

/* ---------- 18. Generate suggestions ---------- */
function renderSuggestions(missingSkills, jobRole) {
  suggestionsList.innerHTML = "";

  if (missingSkills.length === 0) {
    const li = document.createElement("li");
    li.textContent =
      "Your resume covers all required skills for this role. Consider adding more projects to stand out further!";
    suggestionsList.appendChild(li);
    return;
  }

  missingSkills.forEach((skill) => {
    const li = document.createElement("li");

    /* Build a helpful suggestion — vary the wording for a natural feel.
       These are inside the loop so ${skill} and ${jobRole} are in scope. */
    const templates = [
      `Consider learning ${skill} to improve your ${jobRole} profile.`,
      `Add ${skill} projects to strengthen your resume.`,
      `Highlight any experience with ${skill} — it's important for a ${jobRole}.`,
      `Practice ${skill} and mention it in your skills section.`
    ];

    /* Pick a template deterministically based on skill name length */
    const pick = templates[skill.length % templates.length];
    li.textContent = pick;
    suggestionsList.appendChild(li);
  });

  /* Add a general closing tip if many skills are missing */
  if (missingSkills.length >= 4) {
    const li = document.createElement("li");
    li.textContent =
      "Tip: Focus on the most in-demand skills first, then build small projects to demonstrate them.";
    suggestionsList.appendChild(li);
  }
}

/* ---------- 19. "Try Demo Resume" button ---------- */
demoBtn.addEventListener("click", () => {
  /* Use the predefined sample resume internally (no upload needed) */
  extractedText = sampleResume;

  /* Show file info as a demo entry */
  fileName.textContent = "Demo Resume (sample)";
  fileMeta.textContent = "Sample • Data Analyst";
  fileInfo.classList.remove("hidden");

  /* Show the preview text */
  previewText.textContent = sampleResume;
  previewSection.classList.remove("hidden");

  /* Hide the drop zone since a "file" is loaded */
  dropZone.classList.add("hidden");

  /* Clear any errors and previous results */
  hideError();
  hideResults();

  /* Auto-select Data Analyst (the sample resume is tailored to it) */
  jobRoleEl.value = "Data Analyst";

  /* Auto-run the analysis so the user sees results immediately */
  analyzeBtn.click();
});

/* ---------- 20. Initialize on page load ---------- */
initTheme();