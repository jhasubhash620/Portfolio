# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive layout
- 🌙 Dark mode support
- ⚡ Fast and optimized with Next.js
- 🎯 Smooth scrolling navigation
- 💼 Project showcase section
- 🛠️ Skills and technologies display
- 📧 Contact form
- 🚀 SEO optimized

## Sections

1. **Hero Section** - Introduction and call-to-action
2. **About Section** - Personal information and background
3. **Skills Section** - Technical skills and proficiency levels
4. **Projects Section** - Portfolio projects with descriptions
5. **Contact Section** - Contact form and information

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.tsx`):
   - Update Subhash Jha
   - Change the title and description

2. **About Section** (`src/components/About.tsx`):
   - Update the about text
   - Modify education, experience, and projects count

3. **Skills Section** (`src/components/Skills.tsx`):
   - Update skill categories
   - Modify skill levels and technologies

4. **Projects Section** (`src/components/Projects.tsx`):
   - Add your projects
   - Update project descriptions, technologies, and links

5. **Contact Section** (`src/components/Contact.tsx`):
   - Update contact information
   - Modify email, LinkedIn, GitHub, and Twitter links

6. **Navigation** (`src/components/Navigation.tsx`):
   - Update the portfolio title if needed

### Styling

The website uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.ts`
- Global styles in `src/app/globals.css`
- Component-specific styles in individual component files

### Contact Form

The contact form currently simulates form submission. To integrate with a backend service:

1. Update the `handleSubmit` function in `src/components/Contact.tsx`
2. Add your backend API endpoint
3. Configure form submission logic

## Build for Production

```bash
npm run build
npm start
```

## Deployment

The website can be deployed on various platforms:

- **Vercel** (recommended for Next.js):
  ```bash
  npm install -g vercel
  vercel
  ```

- **Netlify**:
  ```bash
  npm run build
  # Deploy the .next folder
  ```

- **Other platforms**: Follow Next.js deployment guides

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React** - UI library

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Feel free to reach out if you have any questions or suggestions!


