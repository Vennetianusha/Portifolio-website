# DevMotion 🚀

DevMotion is a fully responsive, modern, and visually stunning personal portfolio website built with **React.js**, **Framer Motion**, and custom modern **CSS3 styling**. It features smooth animations, elegant glassmorphic components, light/dark theme persistence, and interactive user flows.

## 🎨 Key Features

- **Modern Dark & Light Theme**: Toggle seamlessly between dark and light modes with custom CSS variable mapping and local storage persistence.
- **Fluid Custom Cursor**: An animated mouse pointer tracking cursor movements with custom Framer Motion spring physics that morphs when hovering over interactive elements.
- **Glassmorphic UI Design**: Blur effects, gradient mesh backgrounds, and sleek borders designed for a premium award-winning aesthetics.
- **Interactive Sections**:
  - **Hero**: Floating particles, social integrations, and a simulated live code dashboard.
  - **About**: Profile insights, statistics counts, and an interactive education timeline.
  - **Skills**: Categorized skill tabs (Frontend, Backend, Databases, Cloud, DevOps) displaying linear progress loaders.
  - **Projects**: Clean browser card mockups showing code highlights, live demo linkages, and repository files.
  - **Experience**: Clean vertical responsive timeline showing internships and growth history.
  - **Services**: Floating grid cards depicting Web, React, UI/UX, and cloud solutions.
  - **Testimonials**: Autoplay client review slider.
  - **Contact**: Fluid contact form with submit simulation, error validation, and success pages.
- **Routing & Navigation**: Custom scroll progress indicator, return-to-top button, and a designed **Custom 404 Page** via `react-router-dom`.
- **Responsive Adaptability**: Fully optimized layouts adjusting for Mobile, Tablet, Desktop, and Ultra-wide monitors.

## 🛠️ Technology Stack

- **Framework**: [React.js](https://react.dev/) (Vite bundler)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Styling**: Modern CSS3 (Variables, Keyframes, Flexbox, CSS Grid)

## 📁 Folder Structure

```text
├── public/                 # Static assets (favicons, manifest)
├── src/
│   ├── assets/             # Images and local SVGs
│   ├── components/         # Global layout components (Navbar, Footer, Cursor, etc.)
│   ├── context/            # Context providers (ThemeContext)
│   ├── sections/           # Individual portfolio pages (Hero, About, Skills, etc.)
│   ├── App.css             # Page custom overrides
│   ├── App.jsx             # Root layout controller and Router configuration
│   ├── index.css           # Design tokens, variables, typography, and global resets
│   └── main.jsx            # React entry file
├── package.json            # Scripts & dependencies configuration
└── README.md               # Documentation
```

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v16.0.0 or higher is recommended).

### Installation

1. Clone or download the repository to your local directory.
2. Open your terminal in the root folder and install the dependencies:
   ```bash
   npm install
   ```

### Development Server

Start the local hot-rebuilding server:
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser to view the application.

### Production Build

Compile the application optimized for deployment:
```bash
npm run build
```
The production bundle will be exported to the `dist/` directory.

## 📄 License

This project is open-source and free to customize. Feel free to use it to showcase your work!
