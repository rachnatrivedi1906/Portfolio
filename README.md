# Premium React Project Showcase Portfolio

A responsive, single-page React portfolio showcase that allows developers and designers to display their projects, search and filter them dynamically, and add new ones on the fly. Project data is persisted locally in the browser as JSON, and can be exported or imported as standard `.json` files.

## 🚀 Key Features

*   **Responsive Showcase Grid**: A modern CSS Grid layout that scales from 1 column on mobile to 2 columns on tablets, and 3 columns on desktop.
*   **Dual-Theme Premium Styling**: Interactive Dark/Light mode switch with smooth HSL color transitions, customized typography (Inter/Outfit), and glassmorphism.
*   **Live Search & Dynamic Filtering**: Instant search by project title, description, or category, combined with category selection pills.
*   **Dynamic Project Form**: Controlled inputs with validation checks and helpful guidance to dynamically insert new projects.
*   **Custom Category Input**: Select "Other" in the form to dynamically input custom category tags.
*   **Fallback Gradient Generator**: Missing or broken image URLs automatically degrade into CSS gradients based on project initials.
*   **JSON Persistence (localStorage)**: The project list is saved inside browser local storage as a JSON string and retrieved on page loads.
*   **JSON Export & Import**:
    *   **Export JSON**: Instantly download the current portfolio layout database as a `portfolio-projects.json` file.
    *   **Import JSON**: Upload a JSON array of projects to merge them into the active list.
*   **Robust Test Suite**: Automated unit and integration tests covering filters, form submissions, validation errors, and JSON import/export mechanics.

---

## 🛠️ Technology Stack

*   **Framework**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite](https://vite.dev/)
*   **Styling**: Vanilla CSS (CSS Custom Properties, Flexbox, Grid, transitions, HSL color space)
*   **Testing**: [Vitest](https://vitest.dev/) & [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
*   **DOM Environment**: [jsdom](https://github.com/jsdom/jsdom)

---

## 📁 Folder Structure

```text
Portfolio/
├── src/
│   ├── __tests__/
│   │   └── App.test.jsx       # Complete unit and integration test suite
│   ├── components/
│   │   ├── Header.jsx         # Hero section & theme toggling
│   │   ├── SearchBar.jsx      # Text filters & category selector
│   │   ├── ProjectForm.jsx    # Add project form & validation
│   │   ├── ProjectList.jsx    # Project grid shell & empty state
│   │   └── ProjectCard.jsx    # Individual project card & fallback gradients
│   ├── App.jsx                # Main application component & JSON state sync
│   ├── index.css              # Custom Vanilla CSS theme system
│   ├── main.jsx               # React entrypoint
│   └── setupTests.js          # RTL / Jest-DOM matchers initialization
├── vite.config.js             # Vite & Vitest configuration
├── package.json               # Scripts & dependencies definition
└── README.md                  # System documentation
```

---

## ⚙️ Getting Started

### 1. Prerequisites
Ensure you have Node.js (v18+) and npm installed. Check versions using:
```bash
node -v
npm -v
```

### 2. Installation
Install all base dependencies and test runner utilities:
```bash
npm install
```

### 3. Run Locally in Development Mode
Start the local Vite server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
Bundle the assets for optimized static hosting:
```bash
npm run build
```

---

## 🧪 Running Automated Tests

We use Vitest to execute our unit and integration tests. Run the test suite using:

```bash
# Run tests once (ideal for CI/CD or verification)
npm run test

# Run tests in live watch mode
npx vitest
```

The test suite covers:
*   Initial project card rendering
*   Live search filtering
*   Category filter selections
*   Form validation errors and field clearing
*   JSON serialization/deserialization to `localStorage`
*   Data Export and Import operations

---

## 📝 Known Limitations
*   **LocalStorage Size**: `localStorage` has a typical limit of 5MB per origin. If you add hundreds of projects with heavy embedded base64 images, you might run into quota limitations. It is recommended to use remote image URLs or download the backup file regularly.
