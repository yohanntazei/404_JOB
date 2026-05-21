# 404Job / FRONTEND

This folder contains the frontend part of the **Job Aggregator** project, in partnership with **WeLoveDevs**.

---

## Project objective

Design and deliver a job and internship aggregation platform that collects external offers, standardizes data and helps users make better decisions in their job search.

---

## Folder structure

```
.
├── Dockerfile
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
├── docs/
│   ├── 00_Accessibility/
│   ├── 01_Research/
│   ├── 02_Personas/
│   ├── 03_User-Journey/
│   ├── 04_Wireframes/
│   ├── 05_Mockups/
│   ├── 06_FeedBack/
│   ├── 07_Prioritization/
│   └── 08_Pitch/
│   
├── public/
│
└── src
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    ├── components/
    │   ├── admin/
    │   │   ├── admin-stats.jsx
    │   │   ├── offer-modal.jsx
    │   │   ├── offer-table.jsx
    │   │   └── user-table.jsx
    │   ├── dashboard/
    │   │   ├── card-label.jsx
    │   │   ├── contract-badges.jsx
    │   │   └── salary-chart.jsx
    │   ├── home/
    │   │   ├── carousel.jsx
    │   │   ├── cta.jsx
    │   │   ├── footer.jsx
    │   │   ├── navbar.jsx
    │   │   ├── profile-modal.jsx
    │   │   └── selector.jsx
    │   └── search/
    │       ├── date-range-dropdown.jsx
    │       ├── offer-detail-view.jsx
    │       ├── search-bar.jsx
    │       ├── search-filter-bar.jsx
    │       └── search-offer-card.jsx
    ├── context/
    │   ├── AuthContext.jsx
    │   └── ThemeContext.jsx
    ├── pages/
    │   ├── Admin.jsx
    │   ├── Blog.jsx
    │   ├── Dashboard.jsx
    │   ├── Entreprises.jsx
    │   ├── Home.jsx
    │   ├── Login.jsx
    │   ├── NotFound.jsx
    │   ├── OfferDetail.jsx
    │   ├── Register.jsx
    │   ├── Search.jsx
    │   ├── admin.css
    │   ├── blog.css
    │   ├── dashboard.css
    │   ├── home.css
    │   └── search.css
    └── services
        └── api.js
```

---

## Technical stack

### Basis of the project
- **Language** : JavaScript + JSX
- **Package Manager** : npm (`package-lock.json`)

### Framework & Runtime UI

- **React** | Modern and fluid framework - Broad compatibility with accessibility features
- **React DOM** | ROfficial React renderer for the web (Customer lifecycle management / Update optimization) - Reliable and high-performing
- **React Helmet Sync** | Head and metadata management / SEO optimization
- **Routing** : `react-roouter-dom`| Enables declarative route management - Page protection based on user role (admin/user)
- **Local state management** : `Hooks React` + `Context API` | Standard - State management adapted to each need - No external dependencies - Use for accessibility

### Build / Dev Server

- **Vite** | Speed / Minimum configuration / Optimized final build
- **Available scripts** : `npm run dev`, `npm run preview`, `npm run build`

### Styling

- **CSS Custom** | Maximum and unrestricted customization of each element and/or component
- **Tailwind** | Certain classes may be present to optimize styling using predefined configurations.

### API / Data communication

- **Javascript** | Security and session management, requests, APIs, data normalization.

### UI/Third-Party Components

- **react-slick** / **react-carousel** | Necessary for certain elements and their rendering.

## Main features

- Registration, Login, Session Management (Users / Companies / Admins)
- Dashboard with data visualization (Data Feature) and AI Output
- Advanced search and filtering of offers
- Detailed page for a complete offer
- Admin interface (moderation, user management)
- Accessibility across 3 key feeds
- Status management

> Other features are available.

---

# Accessibility

- Compliance with WCAG 2.1 AA criteria for the following flows: Registration, Search, Offer Details.
- Automated audit via Lighthouse --- [see docs/](./docs)

 ---

 # Launch

To launch the platform and make the most of what it offers, from the repository root with Docker Compose you can initialize and launch frontend/backend/db... **in a single command**.
