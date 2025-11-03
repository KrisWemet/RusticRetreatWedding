# Rustic Retreat Weddings Website

A professional, modular, and responsive website for a rustic wedding venue. Built with semantic HTML5, organized CSS, and vanilla JavaScript.

## 📁 Project Structure

```
RusticRetreatWedding/
├── index.html              # Main HTML file
├── css/
│   ├── base.css           # CSS variables, reset, typography, forms, buttons
│   ├── layout.css         # Major layout sections (header, hero, sections, footer)
│   ├── components.css     # Reusable components (cards, badges, testimonials)
│   └── responsive.css     # Media queries for mobile/tablet/desktop
├── js/
│   └── main.js           # Interactive functionality
├── images/
│   ├── gallery/          # Gallery images (6 images)
│   └── icons/            # Icon files (optional)
├── assets/
│   └── documents/        # Brochures, PDFs, etc.
└── README.md             # This file
```

---

## 🎨 Quick Start Guide

### 1. **Update Colors**
**File:** `css/base.css`
**Lines:** 15-28

```css
:root {
    --color-primary: #8B5E3C;        /* Main brand color */
    --color-secondary: #4A5D4F;      /* Secondary color */
    --color-accent: #D4A574;         /* Accent/gold color */
}
```

### 2. **Change Fonts**
**File:** `css/base.css`
**Lines:** 41-42

```css
:root {
    --font-heading: 'Playfair Display', serif;
    --font-body: 'Lato', sans-serif;
}
```

**Also update in:** `index.html` lines 21-24 (Google Fonts link)

### 3. **Update Logo & Site Name**
**File:** `index.html`
**Lines:** 44-48

```html
<div class="logo">
    <a href="#home">
        <h1>Rustic Retreat</h1>
        <span class="logo-subtitle">Weddings</span>
    </a>
</div>
```

### 4. **Edit Hero Section**
**File:** `index.html`
**Lines:** 75-85

```html
<h2 class="hero-title">Your Perfect Day Awaits</h2>
<p class="hero-subtitle">Where rustic charm meets timeless elegance</p>
```

**Background Image:**
**File:** `css/layout.css`
**Line:** 106

```css
background-image: linear-gradient(...),
                  url('../images/hero-background.jpg');
```

---

## 📝 Content Editing Guide

### Navigation Menu
**File:** `index.html` | **Lines:** 56-65

Add/remove menu items:
```html
<ul class="nav-menu">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <!-- Add more items here -->
</ul>
```

### About Section
**File:** `index.html` | **Lines:** 93-142

**Main Text:** Lines 99-115
**Feature Cards:** Lines 117-141

To add a feature card:
```html
<div class="feature-card">
    <div class="feature-icon">🌾</div>
    <h3>Feature Title</h3>
    <p>Feature description</p>
</div>
```

### Venue Details
**File:** `index.html` | **Lines:** 149-224

Each venue item includes:
- Image (`.venue-image`)
- Title (`<h3>`)
- Description (`<p>`)
- Specifications (`.venue-specs`)

**To reverse image/text order:** Add class `venue-item-reverse` to `.venue-item`

### Gallery Images
**File:** `index.html` | **Lines:** 232-257

Update image paths:
```html
<div class="gallery-item">
    <img src="images/gallery/your-image.jpg" alt="Description" loading="lazy">
</div>
```

**Grid Layout:**
**File:** `css/layout.css` | **Line:** 250

```css
.gallery-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    /* Change 300px to adjust minimum image width */
}
```

### Packages & Pricing
**File:** `index.html` | **Lines:** 265-338

Structure of each package:
```html
<div class="package-card">
    <div class="package-header">
        <h3>Package Name</h3>
        <p class="package-price">Starting at $X,XXX</p>
    </div>
    <ul class="package-features">
        <li>Feature 1</li>
        <li>Feature 2</li>
    </ul>
    <a href="#contact" class="btn btn-outline">Learn More</a>
</div>
```

**Highlight a package:** Add class `package-featured` to the `.package-card`

### Testimonials
**File:** `index.html` | **Lines:** 346-393

```html
<div class="testimonial-card">
    <div class="testimonial-content">
        <p>"Your testimonial quote here..."</p>
    </div>
    <div class="testimonial-author">
        <strong>Client Names</strong>
        <span>Married Month Year</span>
    </div>
</div>
```

### Contact Information
**File:** `index.html` | **Lines:** 410-437

Update:
- Address (lines 413-415)
- Phone (line 419)
- Email (line 424)
- Hours (lines 429-431)
- Social media links (lines 434-438)

### Contact Form
**File:** `index.html` | **Lines:** 441-485

**Form Processing:**
**File:** `js/main.js` | **Lines:** 157-160

```javascript
// Replace this simulation with your actual endpoint
await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
});
```

Popular form services:
- [Formspree](https://formspree.io/)
- [Netlify Forms](https://www.netlify.com/products/forms/)
- [EmailJS](https://www.emailjs.com/)

### Footer
**File:** `index.html` | **Lines:** 493-535

Update footer columns and links.

---

## 🎯 Styling Customization

### Spacing
**File:** `css/base.css` | **Lines:** 54-60

```css
:root {
    --spacing-xs: 0.5rem;    /* 8px */
    --spacing-sm: 1rem;      /* 16px */
    --spacing-md: 1.5rem;    /* 24px */
    --spacing-lg: 2rem;      /* 32px */
    --spacing-xl: 3rem;      /* 48px */
    --spacing-2xl: 4rem;     /* 64px */
    --spacing-3xl: 6rem;     /* 96px */
}
```

### Button Styles
**File:** `css/base.css` | **Lines:** 166-215

Three button types available:
- `.btn-primary` - Solid background
- `.btn-secondary` - Transparent with white border
- `.btn-outline` - Transparent with primary border

### Border Radius
**File:** `css/base.css` | **Lines:** 80-84

```css
:root {
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;
    --radius-full: 9999px;
}
```

### Shadows
**File:** `css/base.css` | **Lines:** 73-77

```css
:root {
    --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.1);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
}
```

---

## 📱 Responsive Breakpoints

**File:** `css/responsive.css`

| Device | Breakpoint | Grid Behavior |
|--------|-----------|---------------|
| Mobile | < 768px | Single column |
| Tablet | 768px - 1024px | 2 columns |
| Desktop | > 1024px | 3 columns |
| Large Desktop | > 1400px | Enhanced spacing |

### Customize Breakpoints
**Lines:** 19, 105, 296, 371

```css
@media (max-width: 768px) { /* Change to your preferred width */ }
```

---

## ⚙️ JavaScript Features

**File:** `js/main.js`

### Available Modules

1. **Mobile Menu** (Lines 14-49)
   - Toggle mobile navigation
   - Auto-close on link click

2. **Smooth Scrolling** (Lines 54-79)
   - Smooth anchor link navigation
   - Header offset adjustment

3. **Sticky Header** (Lines 84-104)
   - Dynamic shadow on scroll

4. **Scroll to Top Button** (Lines 109-132)
   - Auto-show/hide based on scroll position

5. **Contact Form** (Lines 137-209)
   - Validation
   - Submission handling
   - Success/error messages

6. **Lazy Loading** (Lines 214-238)
   - Images load as they enter viewport

7. **Scroll Animations** (Lines 244-272)
   - Fade-in effect on scroll

8. **Gallery Lightbox** (Lines 277-358)
   - Click to enlarge images
   - Keyboard navigation (ESC to close)

### Disable a Module

Comment out in the initialization section (Lines 397-408):

```javascript
document.addEventListener('DOMContentLoaded', () => {
    mobileMenu.init();
    smoothScroll.init();
    // scrollAnimations.init();  // Disabled
});
```

---

## 🖼️ Adding Images

### Required Images

1. **Hero Background:** `images/hero-background.jpg` (1920x1080px recommended)
2. **Venue Images:**
   - `images/barn-interior.jpg`
   - `images/ceremony-site.jpg`
   - `images/courtyard.jpg`
3. **Gallery Images:** `images/gallery/wedding-1.jpg` through `wedding-6.jpg`

### Image Guidelines

- **Format:** JPG for photos, PNG for graphics with transparency
- **Size:** Optimize images (use tools like [TinyPNG](https://tinypng.com/))
- **Dimensions:**
  - Hero: 1920x1080px (16:9)
  - Venue: 1200x800px (3:2)
  - Gallery: 800x600px (4:3) minimum

### Placeholder Images

Use [Unsplash](https://unsplash.com/) or [Pexels](https://www.pexels.com/) for temporary images:
```html
<img src="https://images.unsplash.com/photo-[ID]?w=800" alt="Description">
```

---

## 🚀 Deployment

### Option 1: GitHub Pages

1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch and folder
4. Your site will be live at `https://yourusername.github.io/repo-name`

### Option 2: Netlify

1. Create account at [Netlify](https://www.netlify.com/)
2. Drag and drop your project folder
3. Automatic deployment with custom domain support

### Option 3: Traditional Hosting

Upload all files to your web host via FTP:
- Ensure `index.html` is in the root directory
- Maintain the folder structure (css/, js/, images/)

---

## ✅ Pre-Launch Checklist

- [ ] Replace all placeholder text with actual content
- [ ] Update contact information (phone, email, address)
- [ ] Add real venue images
- [ ] Test contact form submission
- [ ] Update meta description in `index.html` (line 14)
- [ ] Add Google Analytics (optional)
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Optimize images for web
- [ ] Set up form backend (Formspree, etc.)
- [ ] Update social media links
- [ ] Test in different browsers (Chrome, Firefox, Safari)

---

## 🔧 Advanced Customization

### Add a New Section

1. **HTML** (`index.html`):
```html
<section class="custom-section" id="custom">
    <div class="container">
        <div class="section-header">
            <h2 class="section-title">Section Title</h2>
            <p class="section-subtitle">Subtitle here</p>
        </div>
        <!-- Your content -->
    </div>
</section>
```

2. **CSS** (`css/layout.css`):
```css
.custom-section {
    background-color: var(--color-background-alt);
    padding: var(--spacing-3xl) 0;
}
```

3. **Navigation** (`index.html`):
```html
<li><a href="#custom">Custom Section</a></li>
```

### Enable Dark Mode

**File:** `css/responsive.css` | **Lines:** 360-388

Uncomment the dark mode section to enable automatic dark mode support.

### Add Custom Fonts

1. Download fonts or use Google Fonts
2. Update `index.html` (lines 21-24)
3. Update `css/base.css` (lines 41-42)

---

## 📞 Support & Resources

### CSS Grid Guide
- [CSS Tricks - Complete Guide to Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)

### Accessibility
- [WebAIM - Web Accessibility](https://webaim.org/)
- All interactive elements have proper ARIA labels

### SEO
- Update meta tags in `index.html` (lines 11-16)
- Add structured data for better search results

### Performance
- Images are lazy-loaded
- CSS/JS are minified in production
- Use CDN for faster delivery

---

## 📄 File Reference Guide

| File | Purpose | Edit For |
|------|---------|----------|
| `index.html` | Main structure | Content, text, images |
| `css/base.css` | Foundation | Colors, fonts, buttons, forms |
| `css/layout.css` | Layout | Section spacing, grids |
| `css/components.css` | Components | Cards, badges, testimonials |
| `css/responsive.css` | Mobile design | Breakpoints, mobile menu |
| `js/main.js` | Interactivity | Form handling, animations |

---

## 🎉 Tips for Success

1. **Start Small:** Change one thing at a time and test
2. **Use Browser DevTools:** Right-click → Inspect to see styles live
3. **Test on Mobile:** Use Chrome DevTools mobile simulator
4. **Keep Backups:** Save original files before making changes
5. **Comments Are Your Friend:** All files have detailed comments
6. **Ask for Help:** If stuck, search for specific CSS/HTML questions

---

## 📊 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (limited support, consider dropping)

---

## 📋 Version History

**v1.0** - Initial release
- Responsive design
- Mobile menu
- Contact form
- Gallery lightbox
- Scroll animations

---

**Built with ❤️ for Rustic Retreat Weddings**

For questions or assistance, refer to the inline comments in each file or consult web development resources online.
