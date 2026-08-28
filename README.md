# 🔐 NexusAuth - Modern Authentication & Login Interface

A modern, responsive, and interactive Authentication UI designed with glassmorphism, dynamic ambient glow, dark/light theme switching, and real-time form validation.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## ✨ Features

- 🌓 **Dark & Light Mode**: Auto-detects system preference with manual toggle and `localStorage` persistence.
- 📱 **Fully Responsive**: Seamless experience across mobile, tablet, and widescreen displays.
- 🔀 **Tab Navigation**: Effortless switching between **Sign In**, **Sign Up**, and **Forgot Password**.
- 🛡️ **Interactive Form Validation**: Real-time validation on email formats, password matching, and required fields.
- 📊 **Dynamic Password Strength Meter**: Live calculation of password strength (Weak, Fair, Good, Strong).
- 👁️ **Password Visibility Toggle**: Easily show and hide password characters.
- ⚡ **Autofill Demo Account**: One-click quick fill button for effortless testing.
- 🔔 **Toast Notification System**: Animated feedback messages for loading, success, and error states.
- 🎨 **Aesthetic Styling**: Pure CSS backdrop blur, floating ambient glow background, and subtle hover animations.

---

## 📁 Project Structure

```text
login-page/
├── index.html       # Semantic HTML5 markup with auth views
├── style.css        # CSS variables, glassmorphism & responsive styles
├── app.js           # Interactive state management, validation & feedback
├── .gitignore       # Git ignore configuration
└── README.md        # Documentation and Git setup instructions
```

---

## 🚀 How to Run Locally

No build tools or package managers required. Simply:

1. Clone or download the repository.
2. Double-click **`index.html`** or open it with your favorite browser (Chrome, Edge, Firefox, Safari).
3. (Optional) Use a local development server like VS Code *Live Server* or:
   ```bash
   npx serve .
   ```

---

## 📤 Step-by-Step Instructions to Push to GitHub

### Prerequisites
Make sure you have [Git installed](https://git-scm.com/) on your computer.

### Step 1: Open Terminal in Project Directory
Open your terminal (PowerShell, Command Prompt, or Git Bash) inside the project folder:
```bash
cd C:\Users\pooja\.gemini\antigravity\scratch\login-page
```

### Step 2: Initialize Git Repository
```bash
git init
```

### Step 3: Add Files and Commit
```bash
git add .
git commit -m "feat: initial commit of modern login and authentication page"
```

### Step 4: Create a New GitHub Repository
1. Go to [GitHub.com](https://github.com/) and log in.
2. Click the **`+`** icon at the top right and choose **New repository**.
3. Name your repository (e.g., `modern-login-page` or `nexus-auth`).
4. Keep it **Public** or **Private** as desired.
5. **Do NOT** check "Initialize with README" (since we already have one).
6. Click **Create repository**.

### Step 5: Link and Push to GitHub
Copy the commands shown on GitHub or run:
```bash
# Rename branch to main (if not already main)
git branch -M main

# Link remote repository (replace YOUR-USERNAME and REPO-NAME with yours)
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push the code
git push -u origin main
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
