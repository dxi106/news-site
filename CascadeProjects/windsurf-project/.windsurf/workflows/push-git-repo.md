---
description: pushing oce
auto_execution_mode: 3
---

- name: Generate code for new feature
  description: Generate or update files for the News Site app with new changes.
  run: |
    # Use Cascade to add or modify the code as per the feature request.
    # For example, add new article sections, improve layout, or fix styling.
    # This step interacts with Windsurf AI to produce or update code files like index.html, styles.css, and app.js.
    # Example prompt (to be adapted as needed):
    # "Add code to integrate a latest news widget with Tailwind styling into the News Site app."

- name: Stage changed files
  description: Stage all modified and new files to git.
  run: |
    git add .

- name: Commit changes to git repository
  description: Commit the staged changes with a clear message.
  run: |
    git commit -m "Add new features and updates to News Site app"

- name: Push to remote repository
  description: Push the committed changes upstream.
  run: |
    git push origin main

- name: Verify repository
  description: Ensure correct remote repository is configured.
  run: |
    git remote set-url origin https://github.com/dxi106/news-site.git
    git remote -v