# 🤖 AI Resume Analyzer

> **Analyze your resume. Discover your skills. Improve your career.**

AI Resume Analyzer is a modern web application that allows users to **upload their resume in PDF or DOCX format** and analyze it against different job roles.

The application automatically extracts the resume content, identifies relevant skills, calculates a **Skill Match Percentage**, highlights missing skills, and provides suggestions for improvement.

---

## 🚀 Live Demo

### 🔗 [Open AI Resume Analyzer](https://abilash626.github.io/AI-RESUME-ANALYZER/)

> Upload your resume and instantly check your skill match for your target job role.

---

## ✨ Features

### 📄 Resume Upload

* Upload your resume directly.
* Supports **PDF** and **DOCX** files.
* Drag & drop support.
* Automatically extracts text from the uploaded resume.
* Displays uploaded file information.

### 🎯 Job Role Selection

Choose from different career paths:

* 📊 Data Analyst
* 🤖 AI Engineer
* 🌐 Web Developer
* 🐍 Python Developer
* 💼 Business Analyst

### 📊 Skill Match Analysis

The application compares the skills detected in your resume with the required skills for the selected job role.

It calculates:

```text
Skill Match % =
(Matched Skills ÷ Required Skills) × 100
```

Example:

```text
Required Skills = 8
Matched Skills = 6

Skill Match = 75%
```

### ✅ Matched Skills

Displays the skills already present in your resume.

Example:

```text
✓ Python
✓ SQL
✓ Excel
✓ Power BI
```

### ❌ Missing Skills

Shows skills that are required for the selected job role but were not detected in the resume.

Example:

```text
✗ Tableau
✗ Statistics
```

### 💡 Improvement Suggestions

Provides suggestions based on missing skills.

Example:

> Consider learning Tableau to improve your Data Analyst profile.

> Add a Power BI project to strengthen your resume.

### 📈 Resume Strength

The application categorizes your resume based on the skill match percentage.

| Match     | Result               |
| --------- | -------------------- |
| 80–100%   | 🚀 Excellent Match   |
| 60–79%    | 👍 Good Match        |
| 40–59%    | 📈 Average Match     |
| Below 40% | 💪 Needs Improvement |

---

## 🛠️ Technologies Used

| Technology   | Purpose                       |
| ------------ | ----------------------------- |
| HTML5        | Website structure             |
| CSS3         | Styling and responsive design |
| JavaScript   | Application logic             |
| PDF.js       | PDF text extraction           |
| Mammoth.js   | DOCX text extraction          |
| Google Fonts | Typography                    |
| GitHub Pages | Deployment                    |

---

## 📂 Project Structure

```text
AI-RESUME-ANALYZER/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ How It Works

```text
        📄 Upload Resume
               │
               ▼
       🔍 Extract Resume Text
               │
               ▼
        🎯 Select Job Role
               │
               ▼
        🧠 Analyze Skills
               │
               ▼
      📊 Compare Required Skills
               │
               ▼
        📈 Calculate Match %
               │
        ┌──────┴──────┐
        ▼             ▼
   ✅ Matched      ❌ Missing
     Skills          Skills
        │             │
        └──────┬──────┘
               ▼
       💡 Suggestions
```

---

## 📊 Supported Job Roles & Skills

### 📊 Data Analyst

```text
Python
SQL
Excel
Power BI
Tableau
Pandas
NumPy
Statistics
```

### 🤖 AI Engineer

```text
Python
Machine Learning
Deep Learning
TensorFlow
PyTorch
NumPy
Pandas
SQL
```

### 🌐 Web Developer

```text
HTML
CSS
JavaScript
React
Git
GitHub
REST API
```

### 🐍 Python Developer

```text
Python
OOP
SQL
Git
Django
Flask
APIs
Pandas
```

### 💼 Business Analyst

```text
Excel
SQL
Power BI
Tableau
Communication
Requirements Analysis
Business Analysis
```

---

## 💻 How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/abilash626/AI-RESUME-ANALYZER.git
```

### 2. Open the project

```bash
cd AI-RESUME-ANALYZER
```

### 3. Open in VS Code

```bash
code .
```

### 4. Run the application

Open:

```text
index.html
```

in your browser.

You can also use the **Live Server** extension in VS Code for a better development experience.

---

## 🌐 Deployment

This project is deployed using **GitHub Pages**.

### Live Website

🔗 https://abilash626.github.io/AI-RESUME-ANALYZER/

---

## 🔐 Privacy

The application is designed as a **client-side web application**.

Resume processing happens in the browser and no backend database is required for the basic analysis.

**Important:** Avoid uploading resumes containing highly sensitive personal information to websites you do not trust.

---

## 🎯 Project Goal

The goal of this project is to help students and job seekers quickly understand:

* What skills they already have
* What skills they are missing
* How closely their resume matches a target role
* What skills they should learn next

---

## 🔮 Future Improvements

The project can be extended with more advanced features:

* 🤖 AI-powered resume analysis
* 📑 ATS score calculation
* 🎯 Job description matching
* 🔍 Keyword optimization
* 💬 AI resume feedback
* 📝 Resume improvement suggestions
* 📊 Resume analytics dashboard
* 🔗 LinkedIn profile analysis
* 🧠 NLP-based skill extraction
* 📈 Experience-level analysis
* 📄 AI-generated resume sections
* 🌍 Multi-language resume support

---

## 📸 Screenshots

Add screenshots of your application here:

```markdown
![Home Page](screenshots/home.png)

![Resume Analysis](screenshots/analysis.png)

![Skill Match](screenshots/skills.png)
```

---

## 🤝 Contributing

Contributions are welcome!

If you have an idea to improve this project:

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/new-feature
```

3. Make your changes
4. Commit your changes

```bash
git commit -m "Add new feature"
```

5. Push the branch

```bash
git push origin feature/new-feature
```

6. Create a Pull Request

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

Your support is appreciated!

---

## 👨‍💻 Author

### Abilash

**B.Tech Artificial Intelligence and Data Science**

Interested in:

* 🤖 Artificial Intelligence
* 📊 Data Science
* 💻 Web Development
* 🧠 Machine Learning
* 🚀 Building practical projects

---

## 📌 Project Links

🔗 **GitHub Repository**

https://github.com/abilash626/AI-RESUME-ANALYZER/

🚀 **Live Demo**

https://abilash626.github.io/AI-RESUME-ANALYZER/

---

## 📜 License

This project is open-source and available for educational and personal use.

---

### 🚀 Built with HTML, CSS & JavaScript

**AI Resume Analyzer — Turn your resume into actionable career insights.**
