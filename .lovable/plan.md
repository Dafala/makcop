
# Health Data Analytics Community of Practice Website

## Overview
A complete redesign transforming the single-page bulletin into a modern, multi-page website for the Health Data Analytics Community of Practice coordinated by Makerere University School of Public Health.

## Design System

### Color Palette (Makerere University Aligned)
- **Primary (Maroon)**: `#8B0000` - Makerere University's signature color
- **Secondary (Navy)**: `#1E3A5F` - Professional, academic tone  
- **Accent (Gold)**: `#D4AF37` - Highlights and call-to-actions
- **Background**: Pure white `#FFFFFF`
- **Text**: Dark charcoal for high readability

### Typography
- **Headings**: Inter (clean, professional)
- **Body**: Inter (consistent, readable)
- **No serif fonts** - Modern, clean aesthetic

### Design Principles
- White background throughout
- Minimal animations (subtle fades only)
- Professional icons from Lucide React
- No stock photos - icon-based visual system
- Donor-safe, academic appearance
- High contrast for accessibility

---

## Site Architecture

### Navigation Structure (9 Pages)
```text
Home
About the CoP
Knowledge Hub
Patterns & Use Cases
Community
Events & Webinars
Resources
Publications
Contact
```

---

## Page Specifications

### 1. Home Page (`/`)
**Hero Section:**
- Title: "Institutionalising Routine Health Data Analysis and Use in Africa"
- Subtitle explaining the gap between data availability and data use
- Key message: Institutionalization is a governance/leadership challenge
- Two CTA buttons: "Join the Community" | "Explore the Knowledge Hub"

**Key Sections:**
- Challenge statement about DHIS2/data systems
- Quarterly webinar highlights with participation stats
- Quick links to major sections
- Partner logos footer

### 2. About the CoP (`/about`)
**Content:**
- PERSuADE project background (2018-2023, Global Fund funded)
- Transition story: project → sustained CoP
- Makerere University's coordination role
- Core focus areas: governance, leadership, accountability, culture
- Vision and mission statements

### 3. Knowledge Hub (`/knowledge-hub`)
**Structure:**
- Curated content organized by themes:
  - Governance and Leadership for Data Use
  - Routine Data Analysis using DHIS2
  - Data Quality and Validation
  - Advanced Analytics and AI Readiness
- Definition cards for "institutionalization"
- Practical guidance briefs
- Filterable article grid

### 4. Patterns & Use Cases (`/patterns`)
**Content:**
- Country experience cards (Uganda, Rwanda, Ethiopia, Zimbabwe)
- Reusable patterns showing embedding in:
  - Planning cycles
  - Budgeting processes
  - Supervision frameworks
  - Performance monitoring
- Success factors highlight section
- Downloadable case study summaries

### 5. Community (`/community`)
**Content:**
- Community of Practice model explanation
- Google Group/mailing list join form
- Member types: Ministries, Universities, Partners, Regional Institutions
- Community norms and moderation principles
- Peer exchange testimonials

### 6. Events & Webinars (`/events`)
**Content:**
- Upcoming events calendar/list
- Past webinar archive with:
  - Recording links
  - Slide downloads
  - Participant statistics (188 participants, 20 countries)
- Event registration integration
- Quarterly webinar schedule

### 7. Resources (`/resources`)
**Content:**
- Tools and templates grid
- Reference materials for routine analysis
- External links to WHO, Global Fund, DHIS2
- Capacity building materials
- Downloadable assets organized by category

### 8. Publications (`/publications`)
**Content:**
- Publication cards with:
  - Cover/thumbnail
  - Title and summary
  - PDF download button
  - Publication date
- Filter by year/type
- Data Analytics Bulletins featured section

### 9. Contact (`/contact`)
**Content:**
- Secretariat contact information
- Collaboration inquiry form
- Partnership request section
- Map or location reference
- Social media links

---

## Technical Implementation

### Files to Create

**Pages (9 new files):**
- `src/pages/Home.tsx`
- `src/pages/AboutCoP.tsx`
- `src/pages/KnowledgeHub.tsx`
- `src/pages/Patterns.tsx`
- `src/pages/Community.tsx`
- `src/pages/Events.tsx`
- `src/pages/Resources.tsx`
- `src/pages/Publications.tsx`
- `src/pages/Contact.tsx`

**Layout Components:**
- `src/components/layout/MainLayout.tsx` - Consistent header/footer wrapper
- `src/components/layout/Navbar.tsx` - Navigation with 9 tabs
- `src/components/layout/Footer.tsx` - Updated with partner logos

**Reusable Components:**
- `src/components/ui/SectionHeader.tsx` - Consistent section styling
- `src/components/ui/FeatureCard.tsx` - Icon-based feature cards
- `src/components/ui/CountryCard.tsx` - Country experience display
- `src/components/ui/PublicationCard.tsx` - Publication with download
- `src/components/ui/EventCard.tsx` - Event/webinar display
- `src/components/ui/ResourceCard.tsx` - Resource with links

### Files to Modify

**Routing:**
- `src/App.tsx` - Add all 9 routes with MainLayout wrapper

**Styling:**
- `src/index.css` - Update color scheme to Makerere branding (maroon/navy/gold on white)
- `tailwind.config.ts` - Update color definitions

### Component Details

**Navbar Features:**
- Sticky header with white background
- 9 navigation tabs (horizontal on desktop, hamburger on mobile)
- Active state highlighting
- Smooth transitions
- Logo/brand on left

**Footer Features:**
- Partner logo row (Makerere, Global Fund, WHO)
- Quick navigation links
- Contact information
- Copyright notice

---

## Data Structure

Content will be managed through TypeScript data files:
- `src/data/countries.ts` - Country experiences
- `src/data/publications.ts` - Publications list
- `src/data/events.ts` - Events and webinars
- `src/data/resources.ts` - Resources catalog
- `src/data/knowledge.ts` - Knowledge Hub articles

---

## Mobile Responsiveness

- Hamburger menu for navigation on mobile
- Single-column layouts for narrow screens
- Touch-friendly tap targets
- Readable font sizes throughout
- Collapsible sections where appropriate
