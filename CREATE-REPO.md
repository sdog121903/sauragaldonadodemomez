# Create a new repo for this app

The project is already a **local Git repo**: it’s initialized and all files are staged. You just need to commit and then create the remote repo.

---

## 1. Make the first commit (on your machine)

In Terminal, from the project folder:

```bash
cd /Users/santiagogomez/Downloads/snake-game
git commit -m "Initial commit: Snake of Love game"
```

If you see an error about `trailer`, you may have a global Git hook or config adding it. Try:

```bash
git commit --no-verify -m "Initial commit: Snake of Love game"
```

Or use a message file:

```bash
echo "Initial commit: Snake of Love game" > msg.txt
git commit -F msg.txt
```

---

## 2. Create the repo on GitHub

**Option A: Using GitHub CLI (if you use `gh`)**

```bash
cd /Users/santiagogomez/Downloads/snake-game
gh repo create sauragaldonadodemomez --private --source=. --remote=origin --push
```

Change `--private` to `--public` if you want a public repo. Use any repo name you like instead of `sauragaldonadodemomez`.

**Option B: Using the GitHub website**

1. Go to [github.com/new](https://github.com/new).
2. **Repository name:** e.g. `sauragaldonadodemomez` (or `snake-game`, `snake-of-love`, etc.).
3. Choose **Public** or **Private**.
4. Do **not** add a README, .gitignore, or license (this project already has them).
5. Click **Create repository**.

---

## 3. Connect and push

After creating the empty repo on GitHub, run (replace `YOUR_USERNAME` and `REPO_NAME` with your GitHub username and repo name):

```bash
cd /Users/santiagogomez/Downloads/snake-game
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

Example:

```bash
git remote add origin https://github.com/sdog121903/sauragaldonadodemomez.git
git branch -M main
git push -u origin main
```

---

## Summary

- **Local repo:** Already created; all files are staged.
- **You do:** Run `git commit` (step 1), create the repo on GitHub (step 2), then add `origin` and `git push` (step 3).

After that, you can deploy from this repo to Vercel (see README “Deploy to Vercel” section).
