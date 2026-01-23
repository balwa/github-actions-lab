# 🧪 GitHub Actions Lab Exercises

Hands-on exercises for each workflow. Complete them in order!

---

## Exercise 1: Hello Actions 👋

**Goal:** Understand basic workflow structure

### Steps:
1. Push any file to the repository
2. Go to **Actions** tab and watch the workflow run
3. Click on the job to see the logs
4. Find your "Hello GitHub Actions!" message

### Challenge:
- Edit `.github/workflows/01-hello-actions.yml`
- Change the echo message to include your name
- Push and verify it worked

### Quiz:
- What does `runs-on: ubuntu-latest` mean?
- What triggers this workflow?

---

## Exercise 2: PR Gatekeeper 🔒

**Goal:** Understand PR triggers and parallel jobs

### Steps:
1. Create a new branch: `git checkout -b my-feature`
2. Make any change and commit
3. Push and create a Pull Request
4. Watch both lint and test jobs run **in parallel**

### Challenge:
- Break a test intentionally (edit `backend/src/index.test.js`)
- Push and see the PR get blocked!
- Fix the test and watch it pass

### Discussion:
- Why run lint and test in parallel?
- What does `needs: [lint, test]` do?

---

## Exercise 3: Nightly Reporter 📊

**Goal:** Understand scheduled workflows

### Steps:
1. Go to **Actions** → select "03 - Nightly Reporter"
2. Click **Run workflow** to trigger manually
3. Check **Issues** tab for the generated report

### Cron Quiz:
Fill in the cron expressions:
- Run at midnight UTC: `0 0 * * *`
- Run every Monday at 9am: `___ ___ * * ___`
- Run every hour: `___ * * * *`

### Discussion:
- When would you use scheduled workflows?
- What happens if the schedule fires while another run is active?

---

## Exercise 4: Manual Deploy 🚀

**Goal:** Understand workflow_dispatch and inputs

### Steps:
1. Go to **Actions** → select "04 - Manual Deploy"
2. Click **Run workflow**
3. Select environment: `staging`
4. Leave other options defaults
5. Watch the deployment simulation

### Challenge:
- Run again with `production` selected
- Run with "Skip tests" enabled
- Compare the job graphs

### Discussion:
- When would you skip tests?
- How would you add a "confirmation" input?

---

## Exercise 5: Matrix Testing 🧬

**Goal:** Understand matrix strategy

### Steps:
1. Make a change to `backend/` and push to main
2. Watch 6 jobs spin up (3 Node versions × 2 OS)
3. Observe the matrix visualization in Actions UI

### Challenge:
Add Node.js 16 to the matrix:
```yaml
node-version: [16, 18, 20, 22]
```

### Discussion:
- What is `fail-fast: true`?
- When would you set `fail-fast: false`?
- How many jobs would run with 4 versions × 3 OS?

---

## Exercise 6: Build Pipeline 🔧

**Goal:** Understand artifacts and sequential jobs

### Steps:
1. Push a change to `frontend/`
2. Watch the pipeline: Build → Test → Deploy
3. Click on the build job → download artifact

### Challenge:
Draw the job dependency diagram on paper:
```
     ┌─────────┐
     │  BUILD  │
     └────┬────┘
          │
          ▼
     ┌─────────┐
     │  TEST   │
     └────┬────┘
          │
          ▼
     ┌─────────┐
     │ DEPLOY  │
     └─────────┘
```

### Discussion:
- Why pass artifacts instead of rebuilding?
- What is `retention-days: 7`?

---

## Exercise 7: Secrets Demo 🔐

**Goal:** Understand secrets and environment variables

### Setup Required:
1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Add secret: `DEMO_API_KEY` = `sk-demo-12345`
3. Add secret: `DEMO_DATABASE_URL` = `postgres://demo`

### Steps:
1. Go to **Actions** → select "07 - Secrets Demo"
2. Run the workflow
3. Observe how secrets are masked in logs

### Challenge:
- Try to find the actual secret value in logs (you can't!)
- Add a new secret and use it in the workflow

### Security Quiz:
Which is correct?
- [ ] `echo ${{ secrets.API_KEY }}`
- [ ] `echo "Key is: ${API_KEY}"`
- [x] Both are safe - secrets are always masked

---

## Exercise 8: Self-Hosted Runners 🏠

**Goal:** Understand when to use self-hosted runners

### Steps:
1. View the workflow file
2. Go to **Settings** → **Actions** → **Runners**
3. Click "New self-hosted runner" (don't actually set up)
4. Review the setup instructions

### Discussion:
When would you use a self-hosted runner?
- [ ] Access to internal databases
- [ ] Need for GPU acceleration
- [ ] Custom software requirements
- [ ] Cost savings for heavy usage
- [x] All of the above!

---

## 🏆 Bonus Challenges

### Challenge A: Branch Protection
1. Go to **Settings** → **Branches**
2. Add rule for `main`
3. Require status checks: lint, test
4. Try pushing directly to main (blocked!)

### Challenge B: Create Your Own Workflow
Create a workflow that:
- Runs on `issues` event
- Comments "Thanks for the issue!" automatically
- Uses `github-script` action

### Challenge C: Reusable Workflows
- Extract common steps into a reusable workflow
- Call it from multiple other workflows

---

## 📋 Checklist

- [ ] Completed Exercise 1: Hello Actions
- [ ] Completed Exercise 2: PR Gatekeeper
- [ ] Completed Exercise 3: Nightly Reporter
- [ ] Completed Exercise 4: Manual Deploy
- [ ] Completed Exercise 5: Matrix Testing
- [ ] Completed Exercise 6: Build Pipeline
- [ ] Completed Exercise 7: Secrets Demo
- [ ] Completed Exercise 8: Self-Hosted Runners
- [ ] Attempted a Bonus Challenge

---

*Happy Automating! 🤖*
