# Ultra Vision Website - Visual & Technical Guide

## 📸 Website Layout Overview

```
┌─────────────────────────────────────────────────────────────┐
│  NAVBAR - Sticky, Logo, Links, Mobile Menu, CTA            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  HERO SECTION                                               │
│  ├─ Headline: "Powering the Future with Clean Solar"       │
│  ├─ Subtext: Mission statement                             │
│  ├─ CTAs: "Get Quote" & "Our Services"                     │
│  ├─ Animated Solar Panel Visual                            │
│  └─ Trust Indicators: Years, Installations, Satisfaction   │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ABOUT SECTION                                              │
│  ├─ Company Vision                                          │
│  ├─ Mission Statement                                       │
│  ├─ Benefits List (4 items with checkmarks)                │
│  └─ Stats Card                                              │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  SERVICES SECTION (3-column grid)                           │
│  ├─ Solar Panel Installation                               │
│  ├─ Rooftop Solar Solutions                                │
│  ├─ Commercial & Industrial Solar                          │
│  ├─ Maintenance & Support                                  │
│  ├─ Energy Consulting                                      │
│  └─ Green Energy Audit                                      │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  WHY SOLAR ENERGY (3 benefit cards + stats)                 │
│  ├─ Environmental Benefits                                  │
│  ├─ Cost Savings                                            │
│  ├─ Long-Term Sustainability                               │
│  └─ Stats: 80% savings, 25+ years, 50T carbon              │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  PROJECTS SHOWCASE (3-column grid, 6 projects)             │
│  ├─ Project Cards with Images                              │
│  ├─ Location & Project Type                                │
│  ├─ Power Capacity & Annual Savings                        │
│  └─ View Details Button                                     │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  SUSTAINABILITY SECTION                                     │
│  ├─ Environmental Promise Text                             │
│  ├─ 4 Key Initiatives                                       │
│  ├─ Impact Statistics                                       │
│  └─ Call-to-Action                                          │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  CONTACT SECTION                                            │
│  ├─ 3 Contact Info Cards (Phone, Email, Office)            │
│  ├─ Contact Form:                                           │
│  │  ├─ Full Name                                            │
│  │  ├─ Email                                                │
│  │  ├─ Phone                                                │
│  │  ├─ Project Type (Select)                               │
│  │  └─ Message                                              │
│  └─ Map Placeholder                                         │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│  FOOTER - Dark Background                                   │
│  ├─ Logo & Company Tagline                                 │
│  ├─ Social Media Links                                      │
│  ├─ Navigation Links (4 sections)                          │
│  ├─ Certifications                                          │
│  └─ Copyright                                                │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Color Palette

```
Solar Yellow       Clean Green        Accent Blue         White
#fcd34d           #10b981            #3b82f6            #ffffff
████████           ████████           ████████           ████████
Accent/Primary     Trust/Success      Info/Secondary     Background
```

## 📱 Responsive Behavior

### Mobile (< 768px)
- Hamburger menu for navigation
- Single column layouts
- Larger touch targets
- Full-width containers
- Stacked form fields

### Tablet (768px - 1024px)
- 2-column grid layouts
- Visible navigation (some condensed)
- Moderate spacing
- Readable text sizes

### Desktop (> 1024px)
- 3-column grid layouts
- Full navigation visible
- Maximum container width 1200px
- Generous spacing and padding

## 🔗 Navigation Structure

```
Home (Hero)
├── About
├── Services
├── Why Solar Energy
├── Projects
├── Sustainability
└── Contact
```

All sections are anchored and linked in the navbar.

## 🎯 Call-to-Action Locations

1. **Navbar**: "Get Quote" button (every page)
2. **Hero**: Two CTAs - "Get a Solar Quote" & "Our Services"
3. **About**: "Learn More About Us" link
4. **Services**: Service cards link to contact
5. **Projects**: "Get Your Free Solar Assessment" button
6. **Sustainability**: "Start Your Solar Journey Today" button
7. **Contact**: Contact form + information

## ✨ Animation Sequences

### On Page Load
- Navbar fades in
- Hero section staggered reveal
- Text fades in with movement
- Decorative circles animate

### On Scroll
- Sections fade in as they enter viewport
- Cards scale up with stagger effect
- Statistics count up
- Icons float and rotate on hover

### On Interaction
- Buttons scale on hover
- Cards lift on hover (translateY)
- Links change color smoothly
- Form inputs focus with border color

## 🔍 Component Hierarchy

```
Layout (Navbar + Footer)
└── Page
    ├── Hero
    ├── About
    ├── Services
    ├── WhySolarEnergy
    ├── Projects
    ├── Sustainability
    └── Contact
```

## 📊 Data Structure Examples

### Service Card
```typescript
{
  icon: IconComponent,
  title: "Solar Panel Installation",
  description: "Professional installation...",
}
```

### Project Card
```typescript
{
  id: 1,
  title: "Residential Solar Installation",
  location: "Downtown District",
  type: "Residential",
  power: "8.5 kW",
  savings: "$1,200/year",
  image: "Placeholder"
}
```

### Contact Info
```typescript
{
  icon: IconComponent,
  title: "Phone",
  value: "(555) 123-4567",
  description: "Available Monday-Friday, 9AM-6PM"
}
```

## 🎬 Animation Types Used

| Animation | Component | Effect |
|-----------|-----------|--------|
| Fade-in | All sections | Opacity 0→1 |
| Slide-up | Cards | Y-axis movement |
| Scale | Buttons | Size increase on hover |
| Rotate | Icons | 360° spin |
| Glow | Solar panels | Box shadow pulse |
| Float | Decorative shapes | Y-axis bounce |
| Stagger | Grids | Delayed reveals |

## 🔧 CSS Classes & Utilities

### Custom Classes
```css
.gradient-solar          /* Yellow to green gradient */
.gradient-subtle        /* Subtle light gradient */
.container-custom       /* Max-width 1200px */
.text-gradient          /* Text with gradient color */
```

### Responsive Classes
```css
hidden md:flex          /* Hide on mobile, show on desktop */
grid-cols-1             /* Mobile: 1 column */
md:grid-cols-2          /* Tablet: 2 columns */
lg:grid-cols-3          /* Desktop: 3 columns */
```

## 📝 Form Fields

### Contact Form Structure
```html
<form>
  <input name="name" type="text" required />
  <input name="email" type="email" required />
  <input name="phone" type="tel" />
  <select name="projectType">
    <option>Residential Solar</option>
    <option>Commercial Solar</option>
    <option>Industrial Solar</option>
    <option>Energy Consulting</option>
    <option>Other</option>
  </select>
  <textarea name="message"></textarea>
  <button type="submit">Send Inquiry</button>
</form>
```

## 🌟 Key Features by Component

### Navbar
- Sticky positioning
- Logo branding
- Navigation links with anchor scrolling
- Mobile hamburger menu toggle
- Call-to-action button
- Responsive design

### Hero
- Large headline with gradient text
- Subheading
- Dual action buttons
- Trust indicators (stats)
- Animated decorative shapes
- Animated solar panel visualization

### About
- Image/content split layout
- Company vision and mission
- Benefits list with checkmarks
- Stats card
- Interactive elements

### Services
- 6 service cards in responsive grid
- Icon-based design
- Hover effects (lift animation)
- Icon background colors change on hover
- "Learn more" arrow animation

### Why Solar
- 3 benefit cards
- Statistics dashboard
- Icon-based layout
- Clean typography
- Stats with gradient text

### Projects
- 6 project cards
- Image placeholder with gradient
- Location with icon
- Type badge
- Power and savings info
- View details button

### Sustainability
- Split layout (text + stats)
- 4 initiative cards
- Impact statistics
- Call-to-action section
- Environmental focus

### Contact
- Contact information cards
- Form with validation
- Success message animation
- Field types: text, email, tel, select, textarea
- Map placeholder

### Footer
- Dark background
- Logo and tagline
- Social media links with icons
- Footer navigation (4 sections)
- Certifications/badges
- Copyright info

## 🚀 Performance Optimizations

- Turbopack for fast builds
- Code splitting automatic
- Lazy component loading
- CSS minification
- Image optimization ready
- No external scripts blocking
- Efficient animations (GPU accelerated)

## ♿ Accessibility Features

- Semantic HTML (`<nav>`, `<section>`, `<form>`)
- ARIA labels on buttons
- High contrast text (WCAG AA compliant)
- Keyboard navigation support
- Focus states on interactive elements
- Alt text ready for images
- Form labels properly associated

---

**Technical Specification Complete** ✅

This guide covers all visual and technical aspects of the Ultra Vision website.
