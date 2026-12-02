<div align="center">

# 🎒 Little Learners School Website

**A responsive, single-page school website for an early-learning and kindergarten community.**

Programs, teachers, news, contact details, and an admission enquiry experience, in a warm teal-and-orange design.

<!-- Add your live demo badge here once deployed, for example:
[![Live Demo](https://img.shields.io/badge/Live_Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](YOUR_LIVE_DEMO_URL)
-->

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Create React App](https://img.shields.io/badge/Create_React_App-5-09D3AC?style=flat-square&logo=createreactapp&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Jest](https://img.shields.io/badge/Tests-Jest-C21325?style=flat-square&logo=jest&logoColor=white)
![Status](https://img.shields.io/badge/Status-Frontend_demo-orange?style=flat-square)
![License](https://img.shields.io/badge/License-Not_specified-lightgrey?style=flat-square)

[Features](#key-features) |
[Install](#installation-guide) |
[Scripts](#available-scripts) |
[Developer](#developer)

</div>

---

> [!NOTE]
> **Project status:** this is a **frontend-only** project. It has no backend, database, or environment-based API. Forms use frontend state and show confirmation messages for demonstration, and the teacher, program, and news content is dummy data.

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Pages](#pages)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Folder Structure](#folder-structure)
- [System Requirements](#system-requirements)
- [Installation Guide](#installation-guide)
- [Environment Configuration](#environment-configuration)
- [Database Setup](#database-setup)
- [Running the Project](#running-the-project)
- [Available Scripts](#available-scripts)
- [How to Use](#how-to-use)
- [Screenshots](#screenshots)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)
- [Developer](#developer)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

The **Little Learners School Website** presents an early-learning and kindergarten school to parents and visitors. It shows the school's programs, staff, news, and contact details, and offers an admission enquiry experience, while keeping the original warm teal-and-orange visual identity.

## Key Features

| Feature | Details |
| --- | --- |
| 📱 **Responsive design** | Navigation and layouts for desktop, tablet, and mobile |
| 🧭 **Multi-page navigation** | Home, About, Programs, Teachers, News, Contact, and Admission pages |
| 🎨 **Interactive program selector** | Browse the school's programs |
| ✉️ **Enquiry forms** | Contact and admission forms with confirmation feedback |
| ♿ **Accessible navigation** | Mobile-friendly layouts and accessible navigation labels |
| 🗂️ **Consistent dummy data** | Sample school, teacher, program, and news content |
| 👤 **Developer profile** | Developer section with social media links |

## Pages

| Page | Purpose |
| --- | --- |
| **Home** | Introduction to the school and its programs |
| **About** | Information about the school |
| **Programs** | The school's programs, with an interactive selector |
| **Teachers** | The school team |
| **News** | School news |
| **Contact** | Contact details and a sample message form |
| **Admission** | A demonstration admission enquiry form |

## Technology Stack

| Technology | Role |
| --- | --- |
| [React 18](https://react.dev/) | User interface |
| [React Router DOM 6](https://reactrouter.com/) | Page routing |
| [Create React App](https://create-react-app.dev/) / React Scripts 5 | Project tooling and build |
| CSS | Custom styling |
| [Font Awesome](https://fontawesome.com/) and [React Icons](https://react-icons.github.io/react-icons/) | Icons |
| [Testing Library](https://testing-library.com/) and [Jest](https://jestjs.io/) | Testing |

There is no backend, database, or environment-based API in the current project.

## Project Architecture

The site is a client-side single-page application. React Router switches between page components, and shared components such as the header and footer wrap them.

```mermaid
flowchart TD
    A["index.js"] --> B["App.js (routes)"]
    B --> H["Header"]
    B --> P["Pages"]
    B --> F["Footer"]
    P --> P1["Home"]
    P --> P2["About"]
    P --> P3["Programs"]
    P --> P4["Teachers"]
    P --> P5["News"]
    P --> P6["Contact"]
    P --> P7["Admission"]
    P -. "uses" .-> C["Card (shared component)"]
```

> This diagram is a simplified overview based on the folder structure. Check `src/App.js` for the exact routing.

## Folder Structure

```text
public/
src/
├── assets/
├── Components/
│   ├── Card.js
│   ├── Footer.js
│   └── Header.js
├── css/
├── pages/
│   ├── About.js
│   ├── Admission.js
│   ├── Contact.js
│   ├── Home.js
│   ├── News.js
│   ├── Programs.js
│   └── Teachers.js
├── App.js
├── App.css
├── index.js
└── index.css
```

| Path | Description |
| --- | --- |
| `public/` | Static files served as-is |
| `src/assets/` | Images and other assets |
| `src/Components/` | Shared components (Header, Footer, Card) |
| `src/css/` | Stylesheets |
| `src/pages/` | One component per page |
| `src/App.js` | Application component |
| `src/index.js` | React entry point |

## System Requirements

| Requirement | Version |
| --- | --- |
| [Node.js](https://nodejs.org/) | 16 or newer |
| npm | Included with Node.js |
| [Git](https://git-scm.com/downloads) | Any recent version |

Check your versions:

```bash
node --version
npm --version
```

## Installation Guide

**1. Clone the repository**

Replace `REPOSITORY_NAME` with this project's repository name:

```bash
git clone https://github.com/bheesham057/REPOSITORY_NAME.git
cd REPOSITORY_NAME
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the development server**

```bash
npm start
```

**4. Open the app**

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Configuration

**No environment variables are required** by the current application. No `.env` file is needed.

## Database Setup

**No database is configured.** Teacher, program, and news content is represented with frontend dummy data, so there is nothing to initialize.

## Running the Project

Only the frontend exists, so there is no separate backend to start.

```bash
npm start
```

or:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Create React App development server |
| `npm run dev` | Start the development server with an alternate command |
| `npm test` | Run the Jest and Testing Library test suite |
| `npm run build` | Create a production build in `build/` |
| `npm run eject` | Expose Create React App configuration (**not reversible**) |

Run the tests and a production build before publishing:

```bash
npm test
npm run build
```

## How to Use

1. **Browse programs** from the Home page or the Programs page.
2. **Meet the team** on the Teachers page.
3. **Send a sample message** using the Contact page.
4. **Try the admission form** on the Admission page to submit a demonstration enquiry.

> Form submissions are for demonstration only. They show a confirmation message and are not sent or stored anywhere.

## Screenshots

> Screenshots are not included yet. Add them after deployment using the steps below.

1. Create a folder such as `docs/screenshots/` and add your images.
2. Replace the placeholders below with the image links.

<table>
  <tr>
    <td align="center"><b>Home Page</b><br /><!-- <img src="docs/screenshots/home.png" alt="Home page" width="100%" /> --><i>Screenshot coming soon</i></td>
    <td align="center"><b>Programs Page</b><br /><!-- <img src="docs/screenshots/programs.png" alt="Programs page" width="100%" /> --><i>Screenshot coming soon</i></td>
  </tr>
  <tr>
    <td align="center"><b>Admission Page</b><br /><!-- <img src="docs/screenshots/admission.png" alt="Admission page" width="100%" /> --><i>Screenshot coming soon</i></td>
    <td align="center"><b>Mobile View</b><br /><!-- <img src="docs/screenshots/mobile.png" alt="Mobile view" width="100%" /> --><i>Screenshot coming soon</i></td>
  </tr>
</table>

## Troubleshooting

| Problem | Solution |
| --- | --- |
| Dependencies are missing | Run `npm install` |
| Port 3000 is busy | Accept the alternate port offered by Create React App, or stop the process using port 3000 |
| Compile or lint issues | Run `npm run build` to see the errors |
| An old stylesheet or route still shows | Clear the browser cache and reload |

## Future Improvements

These are suggestions and are **not implemented**:

- [ ] Connect forms to an email or admissions backend
- [ ] Add a CMS for news and staff content
- [ ] Add campus gallery and calendar pages
- [ ] Persist enquiries in a database
- [ ] Add automated end-to-end route and form tests
- [ ] Add analytics and deployment configuration

## Developer

<div align="center">

### Bheesham Shastri

**Full-stack developer and UI/UX designer** | `@bheesham057`

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bheesham057)
[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/bheesham057)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/bheesham057)
[![TikTok](https://img.shields.io/badge/TikTok-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@bheesham057)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@bheesham057)

</div>

## Contributing

Contributions should preserve the existing React architecture and responsive visual system.

1. Fork the repository and create a focused branch: `git checkout -b feature/your-feature-name`
2. Keep your changes accessible and responsive.
3. Add or update tests for changed behavior.
4. Run `npm test` and `npm run build`, and confirm both succeed.
5. Commit and push: `git commit -m "Describe your change"` then `git push origin feature/your-feature-name`
6. Open a pull request with a clear description of what changed and why.

## License

No license is specified by the repository. Use or redistribution should be discussed with the project owner.

---

<div align="center">

Made by [Bheesham Shastri](https://github.com/bheesham057)

</div>