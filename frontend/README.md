# 404Job / FRONTEND

This folder contains the frontend part of the **Job Aggregator** project, in partnership with **WeLoveDevs**.

---

## Project objective

Design and deliver a job and internship aggregation platform that collects external offers, standardizes data and helps users make better decisions in their job search.

---

## Folder structure

```
.
├── Dockerfile                                                  # Docker configuration file
├── README.md                                                   # Main Frontend Documentation
├── eslint.config.js                                            # Linter configuration file
├── index.html                                                  # Main HTML entry point
├── package.json                                                # Project dependencies, metadata, scripts
├── vite.config.js                                              # Vite configuration file
├── docs/                                                       # UI/UX, product research, and design documentation
│   ├── 00_Accessibility/                                 # Accessibility audits
│   ├── 01_Research/                                      # User research, benchmarks
│   ├── 02_Personas/                                      # Target User
│   ├── 03_User-Journey/                                  # User Journey
│   ├── 04_Wireframes/                                    # Wireframes
│   ├── 05_Mockups/                                       # Mockups
│   ├── 06_FeedBack/                                      # User testing feedback
│   ├── 07_Prioritization/                                # Features priritization
│   └── 08_Pitch/                                         # Presentation slides/.pdf
│   
├── public/                                                     # Static assets
│
└── src/                                                        # Core source code of the React App
    ├── App.css                                                 # Global app styles
    ├── App.jsx                                                 # Root component handling layout wrapping and React Router setup
    ├── index.css                                               # CSS Custom (variables)
    ├── main.jsx                                                # JavaScript entry point  
    ├── assets/                                                 # Local media assets
    ├── components/                                             # Reusable React components organized by modules
    │   ├── admin/                                        # Admin-specific components
    │   │   ├── admin-stats.jsx                     # Global Admiin metrics
    │   │   ├── offer-modal.jsx                     # Modal window for offer
    │   │   ├── offer-table.jsx                     # Data table for offers
    │   │   └── user-table.jsx                      # Data table for users
    │   ├── dashboard/                                    # Dashboard-specific components
    │   │   ├── card-label.jsx                      # Dynamic card for data visualisation and kpis
    │   │   ├── contract-badges.jsx                 # Badges for contract types
    │   │   └── salary-chart.jsx                    # Data visualisation for salary chart
    │   ├── home/                                         # Home-specific components
    │   │   ├── carousel.jsx                        # Carousel
    │   │   ├── cta.jsx                             # CTA
    │   │   ├── footer.jsx                          # Footer
    │   │   ├── navbar.jsx                          # Navigation Bar
    │   │   ├── profile-modal.jsx                   # Profile Modal window
    │   │   └── selector.jsx                        # Selector
    │   └── search/                                       # Search-specific components
    │       ├── date-range-dropdown.jsx                   # Date range selector
    │       ├── offer-detail-view.jsx                     # Offer detail view 
    │       ├── search-bar.jsx                            # Search bar for offers query
    │       ├── search-filter-bar.jsx                     # Filters bar/modal to apply filters
    │       └── search-offer-card.jsx                     # Card components for offers
    ├── context/                                                # Global State Management architecture
    │   ├── AuthContext.jsx                               # Authentification state
    │   └── ThemeContext.jsx                              # Theme Management (dark/light)
    ├── pages/                                                  # Main view containers 
    │   ├── Admin.jsx                                     # Admin Page
    │   ├── Blog.jsx                                      # Blog Page
    │   ├── Dashboard.jsx                                 # Dashboard Page
    │   ├── Entreprises.jsx                               # Entreprises Page
    │   ├── Home.jsx                                      # Landing Page
    │   ├── Login.jsx                                     # Login Page
    │   ├── NotFound.jsx                                  # 404
    │   ├── OfferDetail.jsx                               # Offer Detail Page
    │   ├── Register.jsx                                  # Register Page
    │   ├── Search.jsx                                    # Search Page
    │   ├── admin.css                                     # Admin CSS & Responsivness
    │   ├── blog.css                                      # Blog CSS & Responsivness
    │   ├── dashboard.css                                 # Dashboard CSS & Responsivness
    │   ├── home.css                                      # Home CSS & Responsivness
    │   └── search.css                                    # Search CSS & Responsivness
    └── services/                                               # Data fetching abstractions and API client layer
        └── api.js                                              # Centralized HTTP request, data normalizers, auth endpoints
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
