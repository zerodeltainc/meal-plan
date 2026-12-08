# 7-Day Meal Plan

An iPhone-friendly static site for a 7-day vegetarian meal plan. Pick a day to see its breakfast, lunch, snack and dinner, with ingredients and calories. The Week view shows all 7 days at a glance.

You need no build step, framework or dependencies. It runs as plain HTML, CSS and JS.

## Files
| File | Purpose |
|---|---|
| `index.html` | Page shell |
| `styles.css` | Styling (light and dark mode, iPhone safe areas) |
| `app.js` | Day picker, Week view, swipe between days |
| `data.js` | **The meal plan.** Edit this to change meals, ingredients or calories. Each ingredient is `[name, quantity, calories, flag]` |
| `manifest.webmanifest`, `icon.svg`, `icon-180.png` | Home Screen app icon |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Deploy to GitHub Pages
```bash
cd meal-plan
git init
git add .
git commit -m "7-day meal plan site"
git branch -M main
git remote add origin https://github.com/<your-username>/meal-plan.git
git push -u origin main
```
Then on GitHub, go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, Branch to `main`, folder `/ (root)`, and click **Save**.
After about a minute the site is live at `https://<your-username>.github.io/meal-plan/`.

## Use on iPhone
Open the URL in Safari, tap **Share**, then tap **Add to Home Screen**. It opens full-screen like an app.

- Tap a day button (Day 1–7) to open that day. Swipe left or right to go to the next or previous day.
- Tap a meal card to collapse or expand its ingredients.
- Tick **Show ingredient calories** (on the day summary card) to see an approximate calorie count next to each ingredient. The setting is remembered.
- The app reopens on the last day you viewed. Use the **All Day / Breakfast / Lunch / Snack / Dinner** buttons to show a single meal; your choice stays as you switch days.
- Links can point to a specific day, e.g. `.../meal-plan/#day=3` or `#view=week`.

## Preview locally
```bash
python -m http.server 8000
# open http://localhost:8000
```

Calories are estimates (±10–15%). This is not medical advice.
