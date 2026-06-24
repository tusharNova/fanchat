# 🚀 Team GitHub Workflow & Development Guidelines

Welcome to the project! 🎉

To keep our codebase clean, stable, and conflict-free, every developer **must follow these guidelines** before contributing.

---

# 📋 Prerequisites

Make sure you have the following installed:

- Git
- Python 3.10+
- pip
- Virtual Environment (venv)

---

# 🛠️ Initial Project Setup (New Team Members)

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/your-repository.git
```

## 2️⃣ Navigate into the Project Folder

```bash
cd your-repository
```

## 3️⃣ Create a Virtual Environment

```bash
python -m venv venv
```

## 4️⃣ Activate the Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

## 5️⃣ Install Project Dependencies

```bash
pip install -r requirements.txt
```

---

# 🔄 Daily Development Workflow

Follow this process every time you start working.

---

## Step 1: Update Your Local Main Branch

Always get the latest changes before starting development.

```bash
git checkout main
git pull origin main
```

---

## Step 2: Create a New Feature Branch

**Never work directly on `main`.**

Use the following naming convention:

```bash
git checkout -b feature/your-name-feature-title
```

Example:

```bash
git checkout -b feature/tushar-login-api
```

---

## Step 3: Make Your Changes

Write your code, test everything, and ensure it works correctly.

---

## Step 4: Stage Your Changes

```bash
git add .
```

---

## Step 5: Commit Your Work

Use short and meaningful commit messages.

```bash
git commit -m "feat: added login API"
```

Examples:

```bash
git commit -m "fix: resolved authentication bug"
git commit -m "refactor: improved user service"
git commit -m "docs: updated README"
```

---

## Step 6: Push Your Branch

```bash
git push origin feature/your-name-feature-title
```

---

## Step 7: Create a Pull Request (PR)

After pushing:

- Open GitHub
- Create a Pull Request
- Assign reviewers
- Wait for approval before merging

---

# 🌿 Branch Naming Convention

| Type | Example |
|------|---------|
| Feature | `feature/login-api` |
| Bug Fix | `fix/user-authentication` |
| Hotfix | `hotfix/payment-error` |
| Documentation | `docs/readme-update` |
| Refactor | `refactor/user-service` |

---

# ✅ Commit Message Convention

| Type | Example |
|------|---------|
| Feature | `feat: added user profile page` |
| Fix | `fix: corrected login validation` |
| Docs | `docs: updated installation guide` |
| Refactor | `refactor: optimized database queries` |
| Style | `style: formatted code` |
| Test | `test: added API unit tests` |

---

# 🚫 What NOT To Do

### ❌ Never push directly to the `main` branch.

All changes must go through a Pull Request.

---

### ❌ Never commit these files/folders

```
venv/
.env
db.sqlite3
__pycache__/
*.pyc
.idea/
.vscode/
```

---

### ❌ Never merge your own Pull Request

At least **one team member** must review and approve your PR.

---

### ❌ Never create migrations for shared models without informing the team.

Always notify the team before running:

```bash
python manage.py makemigrations
```

---

# ✅ What You MUST Do

✔️ Pull the latest changes every morning

```bash
git pull origin main
```

---

✔️ Store secrets in your local `.env`

Examples:

- SECRET_KEY
- Database credentials
- API Keys
- Email credentials

Never commit `.env`.

---

✔️ Keep commit messages short and descriptive.

Good examples:

```
feat: added JWT authentication
fix: updated URL routing
docs: improved README
```

---

✔️ Inform the team before modifying:

- `settings.py`
- Base templates
- Shared components
- Database models
- Common utilities

---

# 📁 Recommended Project Structure

```
project/
│
├── app/
├── media/
├── static/
├── templates/
├── requirements.txt
├── manage.py
├── .gitignore
├── README.md
└── .env
```

---

# 📄 .gitignore Recommendation

Make sure your `.gitignore` includes:

```gitignore
venv/
.env
db.sqlite3
__pycache__/
*.pyc
*.log
media/
.idea/
.vscode/
```

---

# 🔁 Typical Development Flow

```text
Pull latest code
        ↓
Create new feature branch
        ↓
Write code
        ↓
Test your changes
        ↓
git add .
        ↓
git commit
        ↓
git push
        ↓
Create Pull Request
        ↓
Code Review
        ↓
Merge into main
```

---

# 💬 Communication Guidelines

Please notify the team before making changes to:

- Database models
- Migrations
- `settings.py`
- Authentication
- Base templates
- Shared utilities
- API contracts

Good communication helps avoid merge conflicts and keeps everyone aligned.

---

# 🤝 Team Rules

- Be respectful during code reviews.
- Write clean, readable code.
- Test your changes before pushing.
- Keep Pull Requests focused on a single feature or fix.
- Ask questions if you're unsure—it's better to clarify than to guess.

---

# 🎯 Happy Coding!

Let's build great software together while keeping the repository clean, organized, and easy to maintain. 🚀