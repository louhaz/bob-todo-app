# GitHub Setup Instructions

## Create and Push to GitHub Repository

Follow these steps to create a GitHub repository and push your code:

### Option 1: Using GitHub CLI (gh)

If you have GitHub CLI installed:

```bash
# Create the repository on GitHub
gh repo create bob-todo-app --public --source=. --remote=origin

# Push the code
git push -u origin master
```

### Option 2: Using GitHub Web Interface

1. **Create Repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `bob-todo-app`
   - Description: "Full-stack todo application with Flask backend and JavaScript frontend"
   - Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
   - Click "Create repository"

2. **Add Remote and Push:**
   ```bash
   # Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
   git remote add origin https://github.com/YOUR_USERNAME/bob-todo-app.git
   
   # Push the code
   git branch -M main  # Optional: rename master to main
   git push -u origin main
   ```

### Option 3: Using SSH

If you have SSH keys set up:

```bash
# Add remote with SSH
git remote add origin git@github.com:YOUR_USERNAME/bob-todo-app.git

# Push the code
git branch -M main
git push -u origin main
```

## Verify Push

After pushing, verify your repository at:
```
https://github.com/YOUR_USERNAME/bob-todo-app
```

## Repository Description

Use this description for your GitHub repository:

**Title:** Bob Todo App

**Description:**
```
Full-stack todo application with Flask backend and JavaScript frontend. 
Features comprehensive unit tests (90%+ coverage), RESTful API, 
responsive UI, and extensive documentation.
```

**Topics/Tags:**
- flask
- python
- javascript
- rest-api
- todo-app
- sqlite
- pytest
- full-stack

## README.md

The repository already includes a comprehensive README.md with:
- Project overview
- Features list
- Technology stack
- Setup instructions
- API documentation
- Testing guide
- Usage examples

## Next Steps

After pushing to GitHub:

1. **Add Repository Topics** (on GitHub web interface)
2. **Enable GitHub Pages** (optional, for frontend demo)
3. **Set up GitHub Actions** (optional, for CI/CD)
4. **Add License** (optional, e.g., MIT License)
5. **Create Issues/Projects** (optional, for task tracking)

## Troubleshooting

### Authentication Issues

If you get authentication errors:

```bash
# For HTTPS, you may need a Personal Access Token
# Go to: Settings > Developer settings > Personal access tokens
# Generate a token with 'repo' scope

# For SSH, ensure your SSH key is added to GitHub
ssh -T git@github.com
```

### Remote Already Exists

If you get "remote origin already exists":

```bash
# Remove existing remote
git remote remove origin

# Add the correct remote
git remote add origin https://github.com/YOUR_USERNAME/bob-todo-app.git
```

### Branch Name Issues

If you want to use 'main' instead of 'master':

```bash
# Rename local branch
git branch -M main

# Push to main
git push -u origin main