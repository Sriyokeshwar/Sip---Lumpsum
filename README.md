# SIP & Lump-sum Calculator

A small static web app that helps estimate future value of Systematic Investment Plan (SIP) and Lump-sum investments. Built with plain HTML, CSS and JavaScript — easy to run locally and customize.

---

## 🔧 Features

- **SIP Calculator**: Computes future value for periodic investments.
- **Lump-sum Calculator**: Computes compound growth for a single investment.
- Smooth scrolling and anchor offset so fixed header doesn't hide section tops.
- Visual highlight for active navigation links and focused sections.
- Lightweight: no external dependencies.

## 📁 Project structure

```
index.html
style.css
README.md
```

## 🚀 Run locally

Options:

- Open `index.html` directly in a browser (double-click). This works but some browsers block local JS features.
- Use a simple static server (recommended):
  - With Python 3: `python -m http.server 8000` then open `http://localhost:8000`.
  - Using XAMPP: place the project folder inside `htdocs` (this project already resides in XAMPP `htdocs`), start Apache, and browse to `http://localhost/<path-to-folder>/`.
- In VS Code, use the Live Server extension for instant reloads.

## 🛠️ How to use

- Use left navigation to jump to **Details**, **SIP** or **LumpSum**.
- Enter values (years, months, amount, annual %), then click **Calculate**.
- Results appear below each form.

## 🔧 Notes for developers

- Fixed header offset is handled with `scroll-margin-top` in `style.css`:

```css
#home, #sip, #lumpsum { scroll-margin-top: 80px; }
```

Change the value if your header height differs.

- Smooth scrolling is enabled with `html { scroll-behavior: smooth; }`.

- Visual highlighting (nav active + section `.highlight`) is handled in CSS/JS in the project. Re-add or tweak it if you revert changes.

## ✅ Contributions

Small fixes and improvements welcome. Open an issue or submit a patch.

## 📜 License

MIT — feel free to reuse and adapt.

---

If you want, I can add a short demo GIF, or a Tiny unit-test page for the calculation functions. Which would you prefer next?