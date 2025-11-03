# Image Guidelines for Rustic Retreat Weddings

## Required Images

### 1. Hero Background Image
- **Filename:** `hero-background.jpg`
- **Location:** `/images/`
- **Recommended Size:** 1920x1080px (Full HD)
- **Aspect Ratio:** 16:9
- **File Size:** < 500KB (optimized)
- **Subject:** Scenic shot of the venue, barn exterior, or ceremony site
- **Orientation:** Landscape
- **Tips:**
  - Should look good with text overlay
  - Avoid busy patterns in center
  - Natural lighting preferred

### 2. Venue Detail Images
Store in `/images/` directory:

#### barn-interior.jpg
- **Size:** 1200x800px
- **Shows:** Main barn interior, reception setup
- **Aspect Ratio:** 3:2

#### ceremony-site.jpg
- **Size:** 1200x800px
- **Shows:** Outdoor ceremony area, arbor, seating
- **Aspect Ratio:** 3:2

#### courtyard.jpg
- **Size:** 1200x800px
- **Shows:** Courtyard/terrace area, lounge setup
- **Aspect Ratio:** 3:2

### 3. Gallery Images
Store in `/images/gallery/` directory:

- **Filenames:** `wedding-1.jpg` through `wedding-6.jpg`
- **Size:** 800x600px minimum
- **Aspect Ratio:** 4:3 or 1:1 (square)
- **File Size:** < 200KB each
- **Mix of:**
  - Ceremony shots
  - Reception details
  - Venue angles
  - Couple portraits
  - Table settings
  - Evening ambiance

## Image Optimization

### Tools for Compression
1. **Online Tools:**
   - [TinyPNG](https://tinypng.com/) - Great for PNG and JPG
   - [Squoosh](https://squoosh.app/) - Google's image optimizer
   - [Compressor.io](https://compressor.io/)

2. **Desktop Tools:**
   - Adobe Photoshop (Save for Web)
   - GIMP (free alternative)
   - ImageOptim (Mac)

### Optimization Tips
- Export JPG at 80-85% quality
- Use progressive JPG for faster loading
- Remove EXIF data to reduce file size
- Resize to exact dimensions needed

## Temporary Placeholder Images

While gathering your own images, use these free stock photo resources:

### Unsplash Collections
```
Wedding Venues:
https://unsplash.com/s/photos/barn-wedding
https://unsplash.com/s/photos/rustic-wedding
https://unsplash.com/s/photos/outdoor-wedding

Rural Landscapes:
https://unsplash.com/s/photos/countryside
https://unsplash.com/s/photos/farm-landscape
```

### Pexels Collections
```
https://www.pexels.com/search/wedding%20venue/
https://www.pexels.com/search/barn%20wedding/
https://www.pexels.com/search/rustic%20wedding/
```

### How to Use Placeholder
1. Download image from stock site
2. Rename to match required filename
3. Optimize/resize image
4. Place in correct folder
5. Replace with professional photos later

## Photography Checklist

When hiring a photographer or taking your own venue photos:

**Must-Have Shots:**
- [ ] Wide exterior shot of main barn
- [ ] Barn interior (empty and set up)
- [ ] Ceremony site with seating
- [ ] Courtyard/cocktail area
- [ ] Detail shots (tables, decor, lights)
- [ ] Sunset/golden hour shots
- [ ] Evening shots with lighting
- [ ] Multiple angles of each space

**Photography Tips:**
- Shoot during golden hour (hour before sunset)
- Ensure spaces are clean and styled
- Include people for scale (optional)
- Capture both wide and detail shots
- Take vertical and horizontal shots

## Updating Images in Website

### HTML References
**File:** `index.html`

**Hero Background:** Updated in CSS
**Venue Images:** Lines 155, 175, 195
**Gallery Images:** Lines 238-255

### CSS References
**File:** `css/layout.css`

**Hero Background Image:** Line 106
```css
background-image: url('../images/hero-background.jpg');
```

## Icons (Optional)

If you want to replace emoji icons with custom icons:

**Location:** `/images/icons/`
**Format:** SVG (preferred) or PNG
**Size:** 64x64px minimum

**Icon Sources:**
- [Font Awesome](https://fontawesome.com/)
- [Feather Icons](https://feathericons.com/)
- [Heroicons](https://heroicons.com/)

### Replacing Emoji Icons
**File:** `css/components.css` (Line 18)

Change from:
```html
<div class="feature-icon">🌾</div>
```

To:
```css
.feature-icon {
    width: 60px;
    height: 60px;
    background-image: url('../images/icons/wheat.svg');
    background-size: cover;
}
```

## Responsive Images

For better performance, consider using different image sizes:

```html
<img
    src="images/gallery/wedding-1.jpg"
    srcset="images/gallery/wedding-1-400.jpg 400w,
            images/gallery/wedding-1-800.jpg 800w,
            images/gallery/wedding-1-1200.jpg 1200w"
    sizes="(max-width: 768px) 100vw,
           (max-width: 1024px) 50vw,
           33vw"
    alt="Wedding ceremony"
    loading="lazy">
```

## Copyright & Licensing

**Important:** Only use images you have rights to:
- ✅ Photos you took yourself
- ✅ Photos from professional photographer (with permission)
- ✅ Stock photos with proper license
- ❌ Random images from Google search
- ❌ Other venue's copyrighted photos

## Questions?

Refer to README.md for more details on updating the website.
