
# Personal Portfolio Website — Project Plan

**Owner:** Nguyễn Văn Quốc Lâm  
**Role:** Frontend Developer  
**Project Type:** Personal Portfolio  
**Status:** Planning  
**Frontend:** React + TypeScript  
**Build Tool:** Vite  
**Backend:** Python (Optional — only if necessary)  
**Deployment:** GitHub Pages  
**Design Direction:** cursor-swarm-build  
**Theme:** Light Mode

---

# 1. Project Overview

## 1.1 Introduction

Build a modern, responsive personal portfolio website for Nguyễn Văn Quốc Lâm, a recent Information Technology graduate seeking a Fresher / Junior Frontend Developer opportunity.

The portfolio should introduce the owner, present technical skills, showcase personal projects, highlight education and certifications, and provide contact information.

The visual identity follows the `cursor-swarm-build` design direction, combining a bright and minimal interface with interactive swarm cursor effects.

The website should demonstrate frontend development skills through its visual quality, interaction design, responsive behavior, and implementation quality.

## 1.2 Main Objectives

- Build a professional personal portfolio.
- Establish a personal developer identity.
- Showcase personal projects and technical capabilities.
- Provide recruiters with an easy way to review projects and contact the owner.
- Demonstrate knowledge of React and TypeScript.
- Create a memorable experience through cursor-based interactions.
- Deploy the website using GitHub Pages.

## 1.3 Target Audience

- IT recruiters.
- Frontend development teams.
- Potential employers.
- Software developers.
- Technical communities.

---

# 2. Personal Information

All personal information must be based on the details provided by the owner.

Do not invent work experience, achievements, project statistics, or technical skills.

## 2.1 Personal Profile

| Field | Information |
|---|---|
| Full Name | Nguyễn Văn Quốc Lâm |
| Display Role | Frontend Developer |
| Location | Vietnam |
| Email | qlam162004@gmail.com |
| Phone | Private — Do not display |
| Profile Image | Will be provided later |
| GitHub | https://github.com/NguyenVanQuocLam |
| Facebook | https://www.facebook.com/teddy.lam.04/ |
| LinkedIn | Not provided |
| Career Objective | Fresher / Junior Frontend Developer |

## 2.2 About Me

Suggested English content:

I am a recent Information Technology graduate with a strong interest in Frontend Development, particularly in ReactJS and TypeScript.

I am passionate about building modern, user-friendly web interfaces and eager to contribute to real-world web products. I am continuously improving my skills in frontend development, web performance, and software quality.

I am currently seeking a Fresher / Junior Frontend Developer opportunity where I can apply my knowledge, gain practical experience, and grow as a developer.

## 2.3 Education

**University of Transport Ho Chi Minh City (UTH)**

- Major: Information Technology
- Study Period: 2022–2026
- Status: Graduated

Do not add GPA or academic achievements unless provided later.

## 2.4 Technical Skills

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript, ReactJS, TypeScript |
| Mobile Development | Dart, Flutter |
| Backend | Node.js, Python |
| Database / BaaS | Supabase, Firebase |
| Development Tools | Git, GitHub, VS Code |

Overall self-reported proficiency: Basic.

Do not invent individual skill proficiency percentages or rankings.

## 2.5 Certificates

**Google Cloud Computing Foundations Certificate**

- Date: January 2026
- Issuer: Not provided
- Credential URL: Not provided

## 2.6 Additional Information

| Category | Information |
|---|---|
| Language | Vietnamese |
| English Proficiency | Not provided |
| Interests | Programming |
| Public Phone Number | No |
| LinkedIn | Not provided |

---

# 3. Featured Projects

The portfolio must showcase two primary projects.

Both projects were independently developed by the owner.

The technology stack for each project must remain blank until the owner confirms it.

## 3.1 Project One: SentinelOps-Fleet-Management

**Repository:**

https://github.com/NguyenVanQuocLam/SentinelOps-Fleet-Management

**Live Demo:**

https://sentinelops-fleet-management.qlam162004.workers.dev/

**Role:** Solo Developer

**Technology Stack:** To be provided later.

### Project Overview

SentinelOps is an IoT Fleet Management Dashboard designed to monitor and manage connected devices across multiple sites.

### Key Features

- Fleet Overview: Monitor device status, KPIs, telemetry charts, and recent alerts.
- Sites Management: Manage sites with hierarchical navigation, search, filtering, and CRUD operations.
- Devices Management: Track device health, battery levels, signal strength, and firmware.
- Telemetry Explorer: Explore telemetry data.
- Real-time Monitoring: Receive live events through WebSocket connections.
- Alerts and Incident Response: Monitor alerts by severity and manage incident workflows.
- Device Command Center: Dispatch device commands and track execution history.
- Authentication and RBAC: Support Admin, Operator, and Viewer permissions.
- Responsive Interface: Support mobile, tablet, and desktop layouts.

Verify project features against the current README and implementation before publishing.

## 3.2 Project Two: TaskFlow

**Repository:**

https://github.com/NguyenVanQuocLam/taskflow

**Live Demo:**

https://taskflow-peach-ten.vercel.app/

**Role:** Solo Developer

**Technology Stack:** To be provided later.

### Project Overview

TaskFlow is a personal task management application designed to help users organize and manage their tasks.

### Key Features

- Task Management: Create, view, update, and delete tasks.
- Task Filtering: Search and filter tasks by status, priority, project, and due date.
- Task Statistics: Display task statistics and summaries.
- Category Management: Create and manage task categories.
- Workspace Settings: Manage user profile and workspace preferences.
- Authentication: Register, log in, and log out.
- Database Integration: Persist application data.

Verify project features against the current README and implementation before publishing.

---

# 4. Design Direction

## 4.1 Overall Design Concept

Design the website following the `cursor-swarm-build` visual direction.

The website should combine:

- Light and clean aesthetics.
- Minimalist layout.
- Interactive cursor swarm.
- Smooth transitions.
- Modern typography.
- Spacious content sections.
- Subtle animations.
- Professional developer portfolio presentation.

The design must look creative and distinctive without sacrificing readability.

## 4.2 Color Palette

Use a light theme as the default and primary design direction.

Suggested CSS variables:

| Variable | Color | Usage |
|---|---|---|
| --color-bg | #F8FAFC | Main background |
| --color-surface | #FFFFFF | Cards and panels |
| --color-surface-muted | #F1F5F9 | Secondary backgrounds |
| --color-text | #0F172A | Primary text |
| --color-text-muted | #64748B | Secondary text |
| --color-border | #E2E8F0 | Borders |
| --color-accent | #6366F1 | Primary accent |
| --color-accent-soft | #E0E7FF | Accent backgrounds |

Use CSS variables for centralized theme management.

Do not overuse gradients, shadows, or decorative effects.

## 4.3 Typography

- Use modern sans-serif typography.
- Establish clear heading hierarchy.
- Use readable paragraph sizes.
- Maintain consistent font weights.
- Avoid excessive uppercase text.
- Ensure sufficient contrast.

## 4.4 Layout

- Center the main content.
- Use a responsive maximum-width container.
- Maintain consistent spacing.
- Use rounded cards with subtle borders.
- Keep the visual hierarchy clear.
- Avoid excessive decoration.

---

# 5. Swarm Cursor Interaction

The swarm cursor is the signature interaction of this portfolio.

It should create a smooth trail or swarm effect that follows the user's mouse movement.

## 5.1 Core Behavior

1. Track mouse pointer movement.
2. Render a primary cursor indicator.
3. Render multiple trailing particles or follower elements.
4. Create smooth delayed movement.
5. Add subtle hover interactions.
6. React to links, buttons, and project cards.
7. Maintain smooth animation without excessive resource usage.

## 5.2 Interactive States

### Default State

- A primary cursor indicator follows the mouse.
- Trailing particles follow with different delays.
- Particles gradually fade or reduce in size.

### Hover State

When hovering over interactive elements:

- Change cursor size or shape.
- Adjust particle spacing or opacity.
- Provide a clear visual indication of interaction.

### Click State

Optional subtle click feedback:

- Small scale transition.
- Brief particle expansion.
- Smooth return to the default state.

## 5.3 Performance Requirements

- Use requestAnimationFrame where appropriate.
- Avoid unnecessary React re-renders.
- Use refs for high-frequency pointer coordinates.
- Clean up event listeners and animation frames.
- Avoid continuously creating large numbers of DOM elements.
- Keep animation lightweight.

## 5.4 Accessibility

- Disable or simplify the effect on touch devices.
- Respect prefers-reduced-motion.
- Never block clicks or text selection.
- Use pointer-events: none for decorative cursor layers.
- Preserve native cursor behavior where necessary.
- Ensure keyboard navigation works independently.

The website must remain fully functional when the swarm cursor is disabled.

---

# 6. Website Sections

The portfolio should be a single-page website with smooth anchor navigation.

## 6.1 Header

Components:

- Logo or initials: QL.
- Home
- About
- Skills
- Projects
- Education
- Contact

Requirements:

- Responsive navigation.
- Smooth scrolling.
- Clear hover states.
- Optional sticky header.
- Mobile navigation menu.

## 6.2 Hero Section

Content:

- Nguyễn Văn Quốc Lâm.
- Frontend Developer.
- Short introduction.
- ReactJS and TypeScript focus.
- View Projects button.
- Contact Me button.
- GitHub link.
- Profile image placeholder.

Suggested headline:

"Building modern web experiences with React and TypeScript."

Do not add a Download CV button until a real CV file is supplied.

## 6.3 About Section

Display:

- Personal introduction.
- Career objective.
- Education summary.
- Developer interests.

Use the approved About Me content.

## 6.4 Skills Section

Group technologies into:

**Frontend**
- HTML
- CSS
- JavaScript
- ReactJS
- TypeScript

**Mobile Development**
- Dart
- Flutter

**Backend**
- Node.js
- Python

**Database**
- Supabase
- Firebase

**Tools**
- Git
- GitHub
- VS Code

Do not display arbitrary skill percentages or proficiency bars.

## 6.5 Projects Section

Display two featured project cards.

### SentinelOps-Fleet-Management

- Project title.
- Project overview.
- Verified features.
- Technology stack placeholder.
- GitHub repository link.
- Live demo link.
- Optional project screenshot.

### TaskFlow

- Project title.
- Project overview.
- Verified features.
- Technology stack placeholder.
- GitHub repository link.
- Live demo link.
- Optional project screenshot.

Project cards should include subtle hover interactions.

Use real project screenshots when available. Do not present generated or generic imagery as actual screenshots of the applications.

## 6.6 Education Section

Display:

University of Transport Ho Chi Minh City (UTH)

Information Technology

2022–2026

## 6.7 Certificate Section

Google Cloud Computing Foundations Certificate

January 2026

## 6.8 Contact Section

Display:

- Email.
- GitHub.
- Facebook.

Email link:

mailto:qlam162004@gmail.com

Do not display the phone number.

Do not display LinkedIn until a valid URL is provided.

A working backend contact form is not required for the first release.

## 6.9 Footer

Include:

- Name or initials.
- GitHub link.
- Email link.
- Dynamic copyright year.
- Short closing statement.

---

# 7. Functional Requirements

## 7.1 Navigation

- Navigation items scroll to their corresponding sections.
- Support keyboard navigation.
- Keep anchor targets visible when using a sticky header.
- Avoid unnecessary page reloads.

## 7.2 Project Links

- Repository links must point to the correct GitHub repositories.
- Demo links must point to the correct deployed applications.
- External links should use safe target and rel attributes when opened in new tabs.

## 7.3 Contact

- Email uses a mailto link.
- GitHub and Facebook use the supplied URLs.
- Phone number must not appear anywhere in the public interface or metadata.

## 7.4 Responsive Design

Support:

- Mobile: 320px and above.
- Tablet: around 768px.
- Desktop: 1024px and above.
- Large desktop: 1440px and above.

Requirements:

- No horizontal overflow.
- Responsive navigation.
- Responsive project cards.
- Readable typography.
- Touch-friendly interactive elements.

## 7.5 Accessibility

- Semantic HTML.
- Correct heading hierarchy.
- Keyboard-accessible controls.
- Visible focus states.
- Sufficient color contrast.
- Meaningful image alt text.
- Reduced-motion support.

## 7.6 Performance

- Minimize dependencies.
- Optimize images.
- Lazy-load non-critical images.
- Avoid unnecessary animation libraries.
- Prevent layout shifts.
- Avoid unnecessary React re-renders.

---

# 8. Technology Stack

## 8.1 Frontend

Required:

- React
- TypeScript
- Vite
- CSS Modules or plain CSS

Additional libraries may be selected when they provide clear value.

## 8.2 Backend

A backend is NOT required for the initial release.

Reasons:

- Portfolio content is mostly static.
- Contact can use mailto.
- GitHub Pages only hosts static assets.
- No database is required for the initial feature set.

If future requirements need backend functionality:

- Use Python.
- Prefer FastAPI for a lightweight REST API.
- Host the API separately on a service that supports Python applications.
- Connect the React frontend to the API through HTTPS.
- Configure CORS correctly.
- Never expose private API keys or service-role credentials in frontend code.

Important:

GitHub Pages cannot execute Python backend code or host a persistent Python server.

## 8.3 Suggested Folder Structure

```text
portfolio/
│
├── public/
│   ├── favicon.svg
│   ├── images/
│   └── documents/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── SectionHeading/
│   │   ├── ProjectCard/
│   │   └── SwarmCursor/
│   │
│   ├── sections/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Skills/
│   │   ├── Projects/
│   │   ├── Education/
│   │   ├── Certificates/
│   │   └── Contact/
│   │
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   │
│   ├── hooks/
│   ├── styles/
│   │   ├── globals.css
│   │   └── variables.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

This is a suggested structure and may be adjusted during implementation.

## 8.4 Content Management

Store profile, skills, and project information in typed TypeScript data files.

Avoid duplicating content across components.

---

# 9. GitHub Pages Deployment

## 9.1 Hosting Constraints

GitHub Pages serves static websites.

Therefore:

- No Python backend can run directly on GitHub Pages.
- No server-side rendering is required.
- No private server secrets should be included in frontend code.
- The frontend must be built into static assets.

## 9.2 Vite Configuration

For a project repository:

```text
https://<username>.github.io/<repository>/
```

Configure:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/<repository>/",
});
```

Replace `<repository>` with the actual repository name.

For the special user repository:

```text
<username>.github.io
```

The base path is generally `/`.

Use import.meta.env.BASE_URL when referencing assets that must respect the configured base path.

## 9.3 Deployment Process

Recommended deployment method: GitHub Actions.

1. Create a GitHub repository.
2. Push the React + TypeScript source code.
3. Configure the correct Vite base path.
4. Create a GitHub Actions workflow.
5. Install dependencies.
6. Build the project.
7. Upload the dist directory as a Pages artifact.
8. Configure GitHub Pages to use GitHub Actions.
9. Deploy the website.
10. Verify the production URL.

Use current official GitHub Pages Actions configuration.

## 9.4 Deployment Checklist

- [ ] Production build succeeds.
- [ ] GitHub Actions workflow succeeds.
- [ ] Website is accessible.
- [ ] CSS and JavaScript load correctly.
- [ ] Images and fonts load correctly.
- [ ] Navigation works.
- [ ] External links work.
- [ ] No unexpected 404 errors.
- [ ] Mobile layout works.
- [ ] No browser console errors.

---

# 10. SEO and Social Sharing

Implement:

- Page title.
- Meta description.
- Favicon.
- Open Graph metadata.
- Semantic HTML.
- Descriptive link text.
- Appropriate image metadata when a profile image is supplied.

Suggested title:

Nguyễn Văn Quốc Lâm | Frontend Developer

Do not include the private phone number in metadata or structured data.

---

# 11. Development Roadmap

## Phase 1 — Project Setup

- [ ] Create React + TypeScript + Vite project.
- [ ] Configure TypeScript.
- [ ] Configure linting.
- [ ] Set up global CSS variables.
- [ ] Implement the light theme foundation.
- [ ] Initialize Git repository.
- [ ] Confirm GitHub repository name.

## Phase 2 — Content and Layout

- [ ] Create typed profile data.
- [ ] Create typed skills data.
- [ ] Create typed project data.
- [ ] Implement Header.
- [ ] Implement Hero.
- [ ] Implement About.
- [ ] Implement Skills.
- [ ] Implement Projects.
- [ ] Implement Education.
- [ ] Implement Certificates.
- [ ] Implement Contact.
- [ ] Implement Footer.

## Phase 3 — Visual Design and Interaction

- [ ] Refine the light visual system.
- [ ] Implement responsive layouts.
- [ ] Implement SwarmCursor.
- [ ] Implement hover interactions.
- [ ] Implement subtle transitions.
- [ ] Implement reduced-motion behavior.
- [ ] Add touch-device fallback.
- [ ] Test keyboard navigation.

## Phase 4 — Quality Assurance

- [ ] Verify personal information.
- [ ] Verify project descriptions.
- [ ] Confirm project technology stacks with the owner.
- [ ] Check GitHub links.
- [ ] Check demo links.
- [ ] Ensure phone number is not exposed.
- [ ] Test mobile layout.
- [ ] Test tablet layout.
- [ ] Test desktop layout.
- [ ] Test reduced-motion mode.
- [ ] Check browser console.
- [ ] Test production build.
- [ ] Run accessibility checks.

## Phase 5 — Deployment

- [ ] Configure Vite base path.
- [ ] Configure GitHub Actions.
- [ ] Enable GitHub Pages.
- [ ] Deploy production build.
- [ ] Verify live website.
- [ ] Update README with deployment URL.

---

# 12. Information To Be Added Later

The following information is intentionally left blank.

Do not invent any of these details.

- [ ] Profile photo.
- [ ] SentinelOps technology stack.
- [ ] TaskFlow technology stack.
- [ ] Project screenshots.
- [ ] CV PDF.
- [ ] LinkedIn URL.
- [ ] English proficiency.
- [ ] Certificate issuer.
- [ ] Certificate verification URL.
- [ ] Final GitHub Pages URL.

---

# 13. Definition of Done

The first release is considered complete when:

1. Personal information is displayed accurately.
2. About section communicates the owner's career direction.
3. Technical skills are grouped clearly.
4. Both featured projects have accurate descriptions.
5. Repository and demo links work.
6. Technology stacks remain unpublished until confirmed.
7. The visual design follows the light cursor-swarm-build direction.
8. Swarm cursor animation is smooth and lightweight.
9. Reduced-motion and touch-device behavior are supported.
10. Responsive layouts work across mobile, tablet, and desktop.
11. The project builds successfully as a static React + TypeScript application.
12. The website is deployed successfully on GitHub Pages.
13. No private phone number or fabricated personal information is exposed.

---

# 14. Implementation Principles

- Accuracy over embellishment.
- Content must remain readable without animations.
- Cursor effects are progressive enhancements.
- Keep the initial architecture static-first.
- Avoid unnecessary backend complexity.
- Keep content separate from presentation.
- Minimize dependencies.
- Optimize animation performance.
- Support keyboard, touch, and reduced-motion users.
- Test the actual GitHub Pages deployment path.
