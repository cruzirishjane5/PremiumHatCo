# Premium Hat Store Design Guidelines

## Design Approach
**Reference-Based Luxury E-commerce**: Drawing inspiration from premium fashion brands like Aesop, Everlane, and high-end Shopify stores, with emphasis on editorial-style product photography, generous whitespace, and refined typography that conveys craftsmanship and exclusivity.

## Typography System
**Primary Font**: Cormorant Garamond (Serif) - for headlines and brand elements via Google Fonts
**Secondary Font**: Inter (Sans-serif) - for body text and UI elements via Google Fonts

**Hierarchy**:
- Hero Headlines: 4xl to 6xl, font-weight 300-400 (light, elegant)
- Section Titles: 3xl to 4xl, font-weight 400-500, letter-spacing tight
- Product Names: xl to 2xl, font-weight 500
- Body Text: base to lg, font-weight 400, increased line-height (1.7-1.8)
- Prices: lg to xl, font-weight 600
- Captions/Details: sm, font-weight 400, subtle opacity (70-80%)

## Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
**Container Strategy**: max-w-7xl for full sections, max-w-6xl for content-heavy areas, max-w-prose for editorial text

## Component Library

### Hero Section (Full Viewport Impact)
- Large background image showcasing signature hat in lifestyle setting (80-100vh)
- Minimal centered overlay: Brand name, tagline, primary CTA
- CTA button with backdrop-blur-md background treatment
- Subtle scroll indicator at bottom

### Product Gallery (Masonry Grid)
- 3-column grid on desktop (lg:grid-cols-3), 2-column tablet (md:grid-cols-2), single mobile
- Each product card: Large square image (aspect-square), hat name, brief descriptor, price
- Hover state: Subtle scale transform, overlay with "View Details" text
- Filter bar above grid: Category pills (Fedoras, Wide-Brim, Caps, Seasonal)
- Spacing: gap-6 to gap-8 between cards

### Brand Story Section (Two-Column Editorial)
- Split layout: 50/50 image and text on desktop, stacked on mobile
- Left: High-quality image of workshop/craftsperson
- Right: Generous padding (p-12 to p-16), editorial-style text with pull quote treatment
- Include founding story, mission statement, commitment to quality

### Craftsmanship Section (Staggered Multi-Column)
- Three-step process cards in staggered horizontal layout
- Each card: Icon from Heroicons (outline style), step title, detailed description, supporting image
- Asymmetric heights creating visual interest
- Details: Material sourcing, hand-crafting process, quality control

### Individual Product Showcase
- Full-width section alternating image/text sides
- Featured hat with multiple angles in subtle carousel
- Detailed specifications: Materials, dimensions, care instructions
- Artisan notes about each piece's unique characteristics

### Contact/Inquiry Section
- Two-column: Form on left (name, email, message, hat interest), contact details on right
- Include boutique hours, email, phone, optional location/showroom info
- Newsletter signup integrated below form

### Footer (Comprehensive)
- Three-column layout: About summary, Quick links (Shop, Story, Process), Contact & Social
- Trust indicators: "Handcrafted in [Location]", "Premium Materials Since [Year]"
- Social icons from Heroicons
- Copyright and policies links at bottom

## Navigation
Sticky header with transparent-to-solid background on scroll (backdrop-blur effect)
- Left: Brand wordmark/logo
- Right: Navigation links (Gallery, Story, Craftsmanship, Contact), shopping bag icon
- Mobile: Hamburger menu with slide-in drawer

## Interactive Elements
- Smooth scroll behavior between sections (scroll-smooth)
- Product card hover: transform scale-105, transition-transform duration-300
- Button states: Primary CTAs with subtle shadow, hover shadow-lg
- Filter pills: Active state with different styling, smooth transitions

## Images
**Hero Section**: Full-width lifestyle shot of model wearing signature hat in natural setting (sunlit field, urban rooftop, artisan workshop)
**Product Gallery**: 9-12 clean product shots on neutral backgrounds, consistent lighting
**Brand Story**: Workshop environment photo showing craftsmanship tools and materials
**Craftsmanship Section**: 3 detail shots - raw materials, hands working, finished detail
**Featured Products**: 2-3 carousel images per featured hat showing different angles

## Responsive Behavior
- Hero text scales proportionally (text-3xl to text-6xl)
- Gallery: 3 cols → 2 cols → 1 col
- Two-column sections stack vertically on mobile with image-first
- Section padding: py-12 mobile, py-20 tablet, py-24 desktop
- Horizontal padding: px-4 mobile, px-6 tablet, px-8 desktop

## Accessibility
- High contrast ratios for all text
- Focus states on interactive elements with ring utilities
- Semantic HTML structure (header, nav, main, section, footer)
- Alt text for all product and decorative images

This creates a sophisticated, editorial-quality experience that elevates the premium positioning while maintaining excellent usability and clear product presentation.