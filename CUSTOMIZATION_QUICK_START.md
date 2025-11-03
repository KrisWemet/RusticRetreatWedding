# 🚀 Quick Start Customization Guide

**New to web development?** Start here! This guide will help you make the most common changes to your website in 30 minutes or less.

---

## ✏️ 5-Minute Changes

### 1. Change Your Business Name
**File:** `index.html`
**Search for:** "Rustic Retreat"
**Replace with:** Your business name

**Locations to update:**
- Line 15 (Page title)
- Line 45-47 (Logo in navigation)
- Line 93 (About section heading)
- Line 493 (Footer)

### 2. Update Contact Info
**File:** `index.html`
**Lines:** 410-437

```html
<!-- Update these with your information -->
<p>1234 Countryside Lane<br>         <!-- Your address -->
Meadowville, ST 12345</p>

<p><a href="tel:+15551234567">(555) 123-4567</a></p>  <!-- Your phone -->

<p><a href="mailto:hello@rusticretreatweddings.com">  <!-- Your email -->
hello@rusticretreatweddings.com</a></p>

<p>Tours by appointment only<br>      <!-- Your hours -->
Tuesday - Sunday, 10am - 6pm</p>
```

### 3. Change Colors
**File:** `css/base.css`
**Lines:** 15-28

Pick your colors using [coolors.co](https://coolors.co/) or [Adobe Color](https://color.adobe.com/)

```css
:root {
    --color-primary: #8B5E3C;      /* Change to your brand color */
    --color-secondary: #4A5D4F;    /* Complementary color */
    --color-accent: #D4A574;       /* Accent color for highlights */
}
```

**Test your changes:** Save the file and refresh your browser!

---

## ⏱️ 15-Minute Changes

### 4. Update Hero Section (Main Banner)
**File:** `index.html`
**Lines:** 75-85

```html
<h2 class="hero-title">Your Perfect Day Awaits</h2>
<!-- Change to your tagline -->

<p class="hero-subtitle">Where rustic charm meets timeless elegance</p>
<!-- Change to your subtitle -->

<!-- Update button text -->
<a href="#packages" class="btn btn-primary">View Packages</a>
<a href="#contact" class="btn btn-secondary">Schedule a Tour</a>
```

### 5. Edit About Section
**File:** `index.html`
**Lines:** 99-115

Replace the three paragraphs with your venue's story:
```html
<p class="lead">
    Your opening paragraph - make it compelling!
</p>
<p>
    Tell your story - what makes your venue special?
</p>
<p>
    Highlight what couples love about your venue.
</p>
```

### 6. Update Package Pricing
**File:** `index.html`
**Search for:** "Starting at"

**Three packages to update:**
1. Essential (Line 276)
2. Classic (Line 297)
3. Premium (Line 319)

```html
<h3>Essential</h3>
<p class="package-price">Starting at $4,500</p>  <!-- Your price -->
<ul class="package-features">
    <li>Venue rental for 8 hours</li>   <!-- Your features -->
    <li>Ceremony & reception setup</li>
    <!-- Add/remove features as needed -->
</ul>
```

---

## 🎨 30-Minute Changes

### 7. Add Your Images

#### Step 1: Prepare Your Images
- **Hero image:** Name it `hero-background.jpg`
- **Venue images:** Name as shown in IMAGE_GUIDE.md
- **Gallery images:** `wedding-1.jpg` through `wedding-6.jpg`

#### Step 2: Place Images
```
RusticRetreatWedding/
├── images/
│   ├── hero-background.jpg      ← Main banner image
│   ├── barn-interior.jpg        ← Venue photos
│   ├── ceremony-site.jpg
│   ├── courtyard.jpg
│   └── gallery/
│       ├── wedding-1.jpg        ← Gallery photos
│       ├── wedding-2.jpg
│       ├── wedding-3.jpg
│       ├── wedding-4.jpg
│       ├── wedding-5.jpg
│       └── wedding-6.jpg
```

#### Step 3: Optimize Images
- Go to [TinyPNG.com](https://tinypng.com/)
- Upload your images
- Download compressed versions
- Replace originals with compressed files

**Done!** Images should now appear on your website.

### 8. Customize Testimonials
**File:** `index.html`
**Lines:** 352-390

```html
<div class="testimonial-card">
    <div class="testimonial-content">
        <p>"Your client's testimonial quote goes here..."</p>
    </div>
    <div class="testimonial-author">
        <strong>Sarah & Michael</strong>    <!-- Couple names -->
        <span>Married June 2024</span>      <!-- Wedding date -->
    </div>
</div>
```

**Add more testimonials:** Copy the entire `.testimonial-card` block and paste below

### 9. Update Venue Features
**File:** `index.html`
**Lines:** 117-141

Each feature card has:
```html
<div class="feature-card">
    <div class="feature-icon">🌾</div>      <!-- Emoji or icon -->
    <h3>Authentic Charm</h3>                <!-- Feature title -->
    <p>Original barn architecture with modern amenities</p>  <!-- Description -->
</div>
```

**Available emojis for rustic venues:**
- 🌾 Wheat/countryside
- 🌳 Nature/trees
- ✨ Elegance/stars
- 💑 Romance/couple
- 🏡 Barn/house
- 🌸 Flowers
- 🍂 Autumn/leaves
- 🔥 Fire/warmth

---

## 🎯 Common Questions

### "How do I see my changes?"
1. Save the file you edited
2. Go to your browser
3. Refresh the page (F5 or Cmd+R)
4. If changes don't appear, try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### "What if I break something?"
- Keep a backup of original files
- Most changes are in `index.html` - just undo your last change
- Check browser console (F12) for errors
- Refer to README.md for detailed instructions

### "Can I add more sections?"
Yes! See README.md under "Advanced Customization → Add a New Section"

### "How do I change fonts?"
1. Go to [Google Fonts](https://fonts.google.com/)
2. Select 2 fonts (one for headings, one for body)
3. Copy the `<link>` code
4. Replace in `index.html` lines 21-24
5. Update `css/base.css` lines 41-42 with font names

### "The mobile menu isn't working"
Make sure:
- `js/main.js` is linked in `index.html` (line 541)
- You didn't accidentally delete the mobile menu toggle HTML
- Check browser console (F12) for JavaScript errors

---

## 📱 Testing Checklist

After making changes, test:

- [ ] Desktop view (Chrome, Firefox, Safari)
- [ ] Mobile view (use Chrome DevTools)
- [ ] All links work
- [ ] Images load properly
- [ ] Contact form displays correctly
- [ ] Mobile menu opens/closes
- [ ] Text is readable on all backgrounds

**Test mobile view in Chrome:**
1. Right-click page → Inspect
2. Click device icon (top-left of DevTools)
3. Select iPhone or Android device
4. Test navigation and scrolling

---

## 🚨 Before Going Live

**Must do:**
1. [ ] Replace ALL placeholder text with your content
2. [ ] Add your real contact information
3. [ ] Upload your venue photos
4. [ ] Test contact form (set up form backend)
5. [ ] Update page title and meta description
6. [ ] Check spelling and grammar
7. [ ] Test on actual mobile device
8. [ ] Add Google Analytics (optional)

**Good to do:**
9. [ ] Update social media links
10. [ ] Add your logo (instead of text logo)
11. [ ] Customize package details
12. [ ] Add more gallery images
13. [ ] Write unique meta descriptions
14. [ ] Set up business schema markup
15. [ ] Create 404 error page

---

## 🎓 Learning Resources

### Never Edited Code Before?
- [HTML Basics (FreeCodeCamp)](https://www.freecodecamp.org/learn)
- [CSS Basics (W3Schools)](https://www.w3schools.com/css/)
- Watch: "HTML & CSS Crash Course" on YouTube

### Visual Editors (Easier)
While this site is code-based, you can use:
- **VS Code** with Live Preview extension
- **Brackets** (free code editor with live preview)
- **CodePen** (test code snippets online)

### Getting Help
- Check README.md for detailed documentation
- Search for specific issues on Stack Overflow
- Use browser DevTools to inspect elements
- Ask ChatGPT: "How do I change [specific thing] in HTML/CSS?"

---

## 🎉 You're Ready!

**Start with:**
1. ✏️ Update your business name
2. ✏️ Change contact information
3. ✏️ Modify hero text
4. 🎨 Add your images
5. 🎨 Update about section

**Then:**
6. Customize packages and pricing
7. Add testimonials
8. Test everything
9. Launch!

**Remember:** You can always refer back to this guide or the detailed README.md file.

---

**Need help?** All files have detailed comments explaining what each section does. Look for:
```html
<!-- ============================================
     SECTION NAME
     Edit: What you can change here
     ============================================ -->
```

Good luck! 🎊
