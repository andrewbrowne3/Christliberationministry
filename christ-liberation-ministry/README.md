# Christ Liberation Ministry Website

Official website for Christ Liberation Ministry - A community of faith, hope, and love.

## Overview

This is a modern, responsive React website built for Christ Liberation Ministry church. The website features information about the church's mission, services, ministries, and provides an easy way for visitors to get in touch.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations and transitions
- **Easy Navigation**: Intuitive navigation with active page highlighting
- **Contact Form**: Functional contact form with validation
- **Service Information**: Detailed information about worship services and schedules
- **Ministries Overview**: Comprehensive listing of all church ministries
- **About Section**: Church mission, vision, and beliefs

## Pages

1. **Home** - Welcome page with hero section, core values, and service times
2. **About Us** - Church history, mission, vision, and beliefs
3. **Services** - Worship schedule and service details
4. **Ministries** - All church ministries and programs
5. **Contact** - Contact information, form, and directions

## Technology Stack

- **React 18** - Modern React with functional components and hooks
- **React Router DOM** - Client-side routing
- **CSS3** - Custom styling with CSS modules
- **Google Fonts** - Merriweather and Open Sans fonts

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd christ-liberation-ministry
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at [http://localhost:3000](http://localhost:3000)

## Available Scripts

### `npm start`

Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include hashes.

### `npm run eject`

**Note: this is a one-way operation. Once you eject, you can't go back!**

If you need to customize the build configuration, you can eject at any time.

## Project Structure

```
christ-liberation-ministry/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Services.js
│   │   ├── Ministries.js
│   │   └── Contact.js
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── Navigation.css
│   │   ├── Footer.css
│   │   ├── Home.css
│   │   ├── About.css
│   │   ├── Services.css
│   │   ├── Ministries.css
│   │   └── Contact.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Customization

### Updating Church Information

1. **Contact Details**: Update phone numbers, email addresses, and social media links in:
   - `src/components/Footer.js`
   - `src/pages/Contact.js`

2. **Service Times**: Modify service schedules in:
   - `src/components/Footer.js`
   - `src/pages/Home.js`
   - `src/pages/Services.js`

3. **Address**: The church address (400 Edmonton Street, R3B 2M2) is referenced in:
   - `src/components/Footer.js`
   - `src/pages/Contact.js`
   - `src/pages/Services.js`

### Styling

The website uses CSS custom properties (variables) defined in `src/styles/index.css`. You can easily change the color scheme by modifying these variables:

```css
:root {
  --primary-color: #2c3e50;
  --secondary-color: #3498db;
  --accent-color: #e74c3c;
  --light-bg: #ecf0f1;
  --dark-text: #2c3e50;
  --light-text: #7f8c8d;
  --white: #ffffff;
  --gold: #f39c12;
  --success: #27ae60;
  --error: #e74c3c;
}
```

## Deployment

### Build for Production

1. Create a production build:
```bash
npm run build
```

2. The `build` folder contains the production-ready static files.

### Deployment Options

- **Netlify**: Drag and drop the `build` folder or connect your Git repository
- **Vercel**: Deploy directly from Git or upload the build folder
- **GitHub Pages**: Use `gh-pages` package for deployment
- **Traditional Hosting**: Upload the contents of the `build` folder to your web server

## Browser Support

The website supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contact Information

**Christ Liberation Ministry**
400 Edmonton Street
Winnipeg, MB R3B 2M2
Canada

Phone: (204) 555-0123
Email: info@christliberation.org

## License

This project is created for Christ Liberation Ministry.

## Support

For technical issues or questions about the website, please contact the development team.
