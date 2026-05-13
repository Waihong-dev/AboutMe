# 🎯 Pushing to GitHub from VS Code - Step by Step

## Step 1: Open Project in VS Code

1. Open **Visual Studio Code**
2. Go to **File** → **Open Folder**
3. Navigate to: `C:\Users\ahlin\OneDrive\桌面\AboutMe`
4. Click **Select Folder**

## Step 2: Initialize Git (if not already done)

1. In VS Code, click on the **Source Control** icon in the left sidebar (looks like a branch/fork icon) 🔀
   - Or press `Ctrl + Shift + G`

2. If you see "Initialize Repository" button at the top, click it
   - This creates a `.git` folder

## Step 3: Stage All Files

1. In the Source Control panel, you'll see "Changes" section
2. Click the **"+"** button next to "Changes" to stage all files
   - Or hover over "Changes" and click the "+" that appears
   - This adds all files to git

## Step 4: Commit

1. At the top of the Source Control panel, you'll see a message box
2. Type your commit message: `Initial commit: 3D portfolio website`
3. Press `Ctrl + Enter` (or click the checkmark ✓ icon)
   - This commits all your files

## Step 5: Connect to GitHub

1. Click the **"..."** menu at the top of Source Control panel
2. Select **"Publish Branch"** or **"Push to..."**
3. If asked, select **"GitHub"**
4. VS Code will open a browser - **sign in to GitHub** if needed
5. Choose to **"Publish to GitHub as public repository"** (or private if you prefer)
6. Enter repository name (e.g., `portfolio-yap` or `yap-wai-hong-portfolio`)
7. Click **"Publish to GitHub"**

That's it! 🎉

---

## Alternative: If you already have a GitHub repository

### Option A: Connect to existing repo
1. In Source Control panel, click the **"..."** menu
2. Select **"Remote"** → **"Add Remote"**
3. Enter remote name: `origin`
4. Enter your GitHub repo URL: `https://github.com/YOUR_USERNAME/YOUR_REPO.git`
5. Click the **"..."** menu again → **"Push"** → **"Push to origin"**

### Option B: Use Command Palette
1. Press `Ctrl + Shift + P`
2. Type: `Git: Push`
3. Follow the prompts

---

## Visual Guide

```
VS Code Interface:
┌─────────────────────────────────────┐
│ File Edit View ... Source Control 🔀│
├─────────────────────────────────────┤
│                                     │
│ 📁 Source Control                   │
│ ┌─────────────────────────────────┐ │
│ │ 📝 Message:                     │ │
│ │ Initial commit: 3D...           │ │
│ │                                 │ │
│ │ Changes                         │ │
│ │   + index.html                  │ │
│ │   + package.json                │ │
│ │   + src/                        │ │
│ │   ...                           │ │
│ │                                 │ │
│ │ [+ Stage All] [✓ Commit]        │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

---

## Troubleshooting

### "Git not found"
- Install Git: https://git-scm.com/download/win
- Restart VS Code after installing

### "Authentication failed"
- Go to GitHub → Settings → Developer settings → Personal access tokens
- Create a token with `repo` permissions
- Use the token as password when pushing

### "Repository already exists"
- You can either:
  - Delete the existing repo on GitHub and create new one
  - Or connect to the existing repo (see Option A above)

---

**Need help? Check the VS Code Git documentation or ask!**

