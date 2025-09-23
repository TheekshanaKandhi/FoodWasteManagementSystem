# Food Waste Management System Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern social impact platforms like DonorsChoose and community marketplace apps like Nextdoor, emphasizing trust, community connection, and social good.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Light mode: 34 85% 47% (vibrant green for sustainability)
- Dark mode: 34 60% 25% (muted green)

**Secondary Colors:**
- Light mode: 25 95% 53% (warm orange for urgency/expiry alerts)
- Dark mode: 25 70% 35% (subdued orange)

**Neutral Colors:**
- Light mode: 220 14% 96% (backgrounds), 220 9% 46% (text)
- Dark mode: 220 13% 18% (backgrounds), 220 13% 91% (text)

### Typography
- **Primary Font**: Inter (clean, readable for data-heavy interfaces)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold)
- **Hierarchy**: Hero (2xl), Section headers (xl), Body (base), Captions (sm)

### Layout System
**Spacing Units**: Tailwind 2, 4, 6, 8, 12, 16
- Component padding: p-4, p-6
- Section margins: mb-8, mb-12
- Grid gaps: gap-4, gap-6

### Component Library

**Navigation**
- Clean top navigation with role-based menu items
- Mobile hamburger menu with slide-out drawer
- Prominent "Post Donation" CTA button for donors

**Cards & Lists**
- Food item cards with image, details, distance, and claim status
- Clean list views for dashboard history
- Status badges for donation states (Available, Claimed, Expired)

**Forms**
- Multi-step donation posting form with image upload
- Location input with autocomplete
- Filter panels for food search with checkboxes and dropdowns

**Dashboard Elements**
- Role-specific dashboards with relevant metrics
- Impact statistics with simple charts
- Quick action buttons for common tasks

**Admin Interface**
- Clean data tables for user/donation management
- Approval workflow components
- System monitoring cards

### Visual Treatments

**Gradients**
- Subtle hero background: 34 85% 47% to 34 70% 35%
- Card hover states with gentle elevation
- Primary button gradients for key actions

**Imagery Strategy**
- Medium hero section (50vh) with community impact messaging
- Food item photos as primary visual content
- Placeholder illustrations for empty states
- Location pins and maps for geographic context

**Interactive Elements**
- Gentle hover states with subtle scaling (scale-105)
- Loading states for real-time features
- Toast notifications for actions and alerts
- Progress indicators for multi-step forms

### Key Design Principles
1. **Trust & Safety**: Clear user verification indicators and secure design patterns
2. **Urgency Communication**: Visual hierarchy that highlights time-sensitive donations
3. **Community Focus**: Warm, approachable design that encourages participation
4. **Mobile-First**: Responsive design optimized for on-the-go food rescue
5. **Accessibility**: High contrast ratios and screen reader compatibility

### Images
- **Hero Image**: Medium-sized (50vh) showing diverse community members sharing food
- **Food Cards**: Square aspect ratio photos of donated items
- **Empty States**: Friendly illustrations encouraging first donations/claims
- **Impact Graphics**: Simple icons showing waste reduction and community benefit

This design balances the utility needs of efficient food matching with the emotional appeal necessary to drive community engagement and social impact.