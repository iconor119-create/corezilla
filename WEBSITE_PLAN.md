# Corezilla Website Plan

## Overview
A modern, minimal landing page for Corezilla - a Shopify App company. Deploying to Vercel via Next.js.

---

## Design Philosophy
- **Not AI slop** - No generic gradients, no cheesy stock imagery, no "revolutionize your business" copy
- **Minimal & confident** - Let the product speak, use whitespace intentionally
- **Modern but timeless** - Clean typography, subtle interactions, no trend-chasing
- **Fast** - Static where possible, optimized images, minimal JS

---

## Pages

### 1. Landing Page (`/`)
**Sections:**
- **Hero** - Strong headline, brief value prop, single CTA
- **What We Do** - 2-3 feature highlights with icons (not a wall of text)
- **Social Proof** - "Trusted by X merchants" or similar (optional, can add later)
- **CTA Section** - Final push to Shopify App Store

**Copy Tone:**
- Direct, not salesy
- Benefit-focused, not feature-dumping
- Human, not corporate

### 2. Privacy Policy (`/privacy`)
Standard Shopify app privacy policy covering:
- What data we collect
- How we use it
- Third-party services
- Data retention
- User rights (GDPR/CCPA)
- Contact information

---

## Tech Stack
- **Next.js 14** (App Router)
- **Tailwind CSS** (utility-first, custom design tokens)
- **TypeScript**
- **Geist font** (Vercel's typeface - modern, clean)
- **No UI library** - Custom components, keep it lean

---

## Color Palette
```
--background: #fafafa (light) / #0a0a0a (dark)
--foreground: #0a0a0a (light) / #fafafa (dark)
--muted: #737373
--accent: #2563eb (blue - trustworthy, professional)
--border: #e5e5e5 (light) / #262626 (dark)
```

---

## File Structure
```
corezilla/
├── app/
│   ├── layout.tsx          # Root layout with fonts, metadata
│   ├── page.tsx            # Landing page
│   ├── privacy/
│   │   └── page.tsx        # Privacy policy
│   └── globals.css         # Tailwind + custom styles
├── components/
│   ├── header.tsx          # Navigation
│   ├── footer.tsx          # Footer with links
│   ├── hero.tsx            # Hero section
│   ├── features.tsx        # Feature highlights
│   └── cta.tsx             # Call-to-action section
├── public/
│   └── logo.svg            # Company logo placeholder
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

---

## Privacy Policy Key Points (Shopify App Standard)

1. **Information We Collect**
   - Store information (name, domain, email)
   - Product/order data as needed for app function
   - Usage analytics

2. **How We Use Information**
   - Provide and improve the service
   - Customer support
   - Security and fraud prevention

3. **Data Sharing**
   - Only with essential service providers
   - Never sold to third parties

4. **Data Retention**
   - Kept only as long as necessary
   - Deleted upon app uninstall (with grace period)

5. **Your Rights**
   - Access your data
   - Request deletion
   - Opt out of non-essential processing

6. **Security**
   - Industry-standard encryption
   - Regular security audits

7. **Contact**
   - Email for privacy inquiries

---

## Next Steps
1. Initialize Next.js project
2. Set up Tailwind with custom theme
3. Build components
4. Write copy
5. Deploy to Vercel
