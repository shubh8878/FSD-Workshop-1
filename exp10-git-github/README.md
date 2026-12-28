# Experiment 10: Version Control and GitHub Submission

- **Course Outcome:** CO5
- **Knowledge Level:** K6

## Aim

Push the MongoDB and Express project (`exp09-student-api`) and workshop repository to GitHub with a proper `README.md`, `.gitignore`, and clean folder structure without exposing secrets or `node_modules/`.

## Verification Checklist

- [x] Root `.gitignore` excludes `node_modules/`, `.env`, `.env.*` (while keeping `.env.example`), `dist/`, `build/`, and `*.log`
- [x] Root `README.md` includes student details, folder structure, and experiment index
- [x] `exp09-student-api/` includes `server.js`, `models/Student.js`, `package.json`, `package-lock.json`, `.env.example`, and `README.md`
- [x] No `.env` files, database passwords, API keys, or `node_modules/` directories are tracked by Git
- [x] Commit history shows experiment-by-experiment commits on `main`

## Git Commands Used

```bash
git status
git add .gitignore README.md exp09-student-api output/exp09.png
git commit -m "Experiment 09: REST API using Express and MongoDB"
git remote -v
git log --oneline -n 10
git push -u origin main
```

## Security Verification Command

```bash
# Confirm neither node_modules nor .env is tracked in Git:
git ls-files | grep -E '(node_modules|/\.env$)' || echo "Clean: no node_modules or .env tracked"
```

## Result

The repository maintains a clean experiment-by-experiment structure, `.gitignore` properly ignores dependencies and secrets, and `git ls-files` confirms no `.env` or `node_modules/` files are committed.

Output screenshot: [`../output/exp10.png`](../output/exp10.png)
