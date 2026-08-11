# Aaron's Portfolio

A modern, clean portfolio website showcasing full-stack development and machine learning projects.

## Tech Stack

- **Frontend:** React + Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **Icons:** Phosphor Icons
- **Fonts:** Poppins (headings) + Inter (body)

## Design System

### Colors
- **Primary Dark:** `#0F172A` (Deep slate)
- **Secondary Dark:** `#1E293B` (Slate)
- **Accent Cyan:** `#14F1D9` (Neon cyan)
- **Light:** `#F8FAFC` (Off-white)

### Typography
- **Headings:** Poppins (bold, semibold)
- **Body:** Inter (regular, medium)

## Features

- ✅ Responsive design (mobile-first)
- ✅ Dark theme with neon accents
- ✅ Smooth animations and transitions
- ✅ SEO optimized
- ✅ Accessible navigation
- ✅ Project case studies with detailed breakdowns

## Pages

1. **Home** - Hero, featured project, skills showcase
2. **Projects** - All projects with detailed descriptions
3. **Project Details** - Individual case studies for:
   - Tailoring Order Tracker (Full-Stack)
   - Pet Adoption Recommender (ML)
   - Weighted Decision App (Architecture)
4. **About** - Bio, skills, learning journey
5. **Contact** - Email, GitHub, LinkedIn

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The site will be available at `http://localhost:5173/`

## Project Structure

```
portfolio-vite/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Footer.jsx
│   │   ├── ProjectCard.jsx
│   │   └── SkillBadge.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── projects/
│   │       ├── TailoringTracker.jsx
│   │       ├── PetAdoption.jsx
│   │       └── DecisionApp.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Customization

### Update Personal Information

1. **Links:**
   - Edit GitHub, LinkedIn, and email links in `src/components/Footer.jsx`
   - Update the same in `src/pages/Contact.jsx`

2. **Project Details:**
   - Add real screenshots to project pages
   - Update GitHub repository links
   - Replace placeholder content with actual project data

3. **About Page:**
   - Update bio and skills in `src/pages/About.jsx`
   - Add your professional photo/avatar

4. **SEO:**
   - Update meta tags in `index.html`
   - Add your actual domain in Open Graph tags

### Add New Projects

1. Create a new page in `src/pages/projects/YourProject.jsx`
2. Add the route in `src/App.jsx`
3. Add the project card to `src/pages/Home.jsx` and `src/pages/Projects.jsx`

## Deployment

### Netlify
```bash
npm run build
# Deploy the 'dist' folder
```

### Vercel
```bash
npm run build
# Deploy the 'dist' folder
```

### GitHub Pages
```bash
npm run build
# Deploy the 'dist' folder to gh-pages branch
```

## Content Checklist

Still needed:
- [ ] Real project screenshots
- [ ] Professional photo/avatar
- [ ] Actual GitHub repository links
- [ ] Real email, GitHub, LinkedIn URLs
- [ ] Architecture diagrams (optional)
- [ ] Demo videos/GIFs (optional)

## Design Principles

- **Clean & Modern:** Minimal design with intentional use of space
- **Professional:** Dark theme with subtle neon accents
- **Honest:** Straightforward presentation of skills and projects
- **Accessible:** WCAG AA compliant, keyboard navigation support
- **Performance:** Fast loading, optimized assets

## License

This project is open source and available under the MIT License.

## Contact

- **Email:** your.email@example.com
- **GitHub:** github.com/yourusername
- **LinkedIn:** linkedin.com/in/yourusername

---

Built with ❤️ using Vite, React, and Tailwind CSS
