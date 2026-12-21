# Diwali Gift Finder

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

An interactive festive e-commerce frontend concept designed to help users discover, filter, and shortlist Diwali gifts for kids, family, and friends.

---

## Features

- **Categorized Gifting:** Organizes gifts across three audiences—**Kids**, **Family**, and **Friends**.
- **Dual Filtering:** Narrow gift options by **Category** and **Budget** (`Under ₹500`, `₹500 – ₹1,000`, `Over ₹1,000`).
- **Persistent Wishlist / Cart:** Uses `localStorage` to retain shortlisted items across pages with:
  - Dynamic quantity controls (`+` / `-`)
  - Real-time Grand Total calculation
  - One-click **Clear All** reset
- **Festive Countdown Timer:** Displays a live countdown of days remaining until Diwali.
- **Simulated Checkout Flow:** Resets the stored wishlist on confirmation and redirects to a dedicated confirmation screen.

---

## Project Structure

```text
diwali-gift-finder/
└── Diwali_Gift_Finder/
    ├── index.html       # Gift discovery & filtering catalog
    ├── Wishlist.html    # Persistent cart & quantity management
    ├── thankyou.html    # Checkout confirmation page
    ├── script.js        # Filtering, countdown timer & localStorage cart logic
    ├── style.css        # Festive responsive styling
    └── Images/          # Product & festive assets
```

---

## Getting Started

No build step or package installation is required:

1. Clone the repository:
   ```bash
   git clone https://github.com/ItzYoha/diwali-gift-finder.git
   ```
2. Open `Diwali_Gift_Finder/index.html` directly in your web browser (or serve via VS Code Live Server).

---

## License

Licensed under the [MIT License](./LICENSE).
