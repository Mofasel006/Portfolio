## DEVELOPER INFORMATION
Name: MD MOFASEL HOSSAIN
Email: mofasel.iit@gmail.com
Phone: 01930713998
Education: Noakhali Science and Technology University - Software Engineering
Current Position: Software Engineer at ScholarPASS

## PROJECT REQUIREMENTS

### Tech Stack (NON-NEGOTIABLE)
- Framework: React 18+ with Vite
- Language: JavaScript (ES6+) or TypeScript
- Routing: React Router DOM v6
- Styling: Tailwind CSS
- Animation: Framer Motion + CSS animations
- Icons: Phosphor Icons (phosphor-react)
- Font: Inter (Google Fonts)
- 3D: Spline embed (iframe only)
- Form Handling: React Hook Form + EmailJS
- Deployment: Vercel or Netlify

### Design System

#### Color Palette
- Background: #05060f
- Accent/Glow: #D8ECF8
- Text Primary: #ffffff
- Text Secondary: #b4b4b4
- Glass Effect: rgba(255, 255, 255, 0.05)
- Border Glow: rgba(216, 236, 248, 0.2)

#### Visual Style
- Ultra-modern, cinematic, immersive dark luxury tech aesthetic
- Subtle floating white light particles/spots for depth
- Soft ambient glow effects
- Glassmorphism with backdrop blur
- Neon edge highlights
- GPU-optimized animations (60fps minimum)
- Smooth scroll experience

#### Typography
- Font Family: Inter (weights: 300, 400, 500, 600, 700, 800)
- Headings: 700-800 weight
- Body: 400-500 weight
- Letter spacing: Slightly increased for luxury feel

---

## SECTION-BY-SECTION IMPLEMENTATION

### 1. HEADER (Sticky Navigation)
```javascript
Requirements:
- Sticky position with z-index: 50
- Initial: Fully transparent
- On scroll: Backdrop blur (backdrop-blur-md) + subtle background (rgba(5, 6, 15, 0.8))
- Smooth transition on scroll state change
- Border bottom glow on scroll

Navigation Links:
- Home
- About
- Projects
- Gallery
- Contact

Link Behavior:
- Smooth scroll to sections using React Router hash links or scroll behavior
- Hover: Glow effect + underline animation from center
- Active section highlighted
- Transition duration: 300ms

Implementation:
- Use useState for scroll state
- useEffect with scroll listener for header background change
- Intersection Observer (custom hook) to detect active section
- Framer Motion for hover animations

Code Structure:
- Component: Header.jsx
- Track scrollY with useState
- Add/remove classes based on scroll position
- Map navigation items from array
```

### 2. HERO SECTION (Fullscreen 3D Experience)
```javascript
Layout:
- Full viewport height (100vh)
- Display: flex, justify-center, align-items-center
- No text overlays blocking the 3D model
- Only the Spline embed centered

Spline Embed Code (MANDATORY - USE EXACTLY):
<iframe 
  src="https://my.spline.design/particles-D6CJa74sRAZIgcSrjX6FcI9U/" 
  frameBorder="0" 
  width="100%" 
  height="100%"
  className="absolute inset-0"
  title="3D Background Animation"
/>

Floating Contact Card (Bottom-right):
- Position: absolute, bottom-8, right-8
- Glass morphism card with backdrop blur
- Fade in animation (delay: 1s)
- Content:
  📧 mofasel.iit@gmail.com
  📞 01930713998
- Hover: Subtle lift + glow increase

Particles Effect:
- CSS-based floating particles
- Multiple sizes (2px, 3px, 4px)
- Random positions
- Slow floating animation
- Opacity: 0.3-0.6
- Generate particles array in component

Component Structure:
- Hero.jsx
- Separate Particles.jsx component
- Use motion.div from Framer Motion
- Generate 40-50 particles with map()
```

### 3. ANIMATED NAME REVEAL SECTION
```javascript
Text: "MD MOFASEL HOSSAIN"
Position: Below hero, centered, py-20

Animation Sequence:
1. Split text into individual characters using split('')
2. Each letter animates in sequence:
   - Initial: opacity 0, y: 20px
   - Animate: opacity 1, y: 0
   - Stagger delay: 0.05s per letter
   - Add subtle glow on appearance
3. Use Framer Motion's motion.span for each letter

Styling:
- Font size: 4xl to 6xl (responsive)
- Font weight: 800
- Text align: center
- Letter spacing: tracking-wider
- Gradient text effect (optional): 
  from #D8ECF8 to white

Trigger: On scroll into view (once only) using useInView from Framer Motion

Component Structure:
- NameReveal.jsx
- Split name into characters array
- Map through and create motion.span for each
- Use custom stagger animation variants
```

### 4. ABOUT SECTION
```javascript
Layout: Two-column grid (md:grid-cols-2)
Gap: 12
Padding: py-24

LEFT COLUMN - Profile Image:
- Circular image (rounded-full)
- Size: 300px x 300px (md), 250px (sm)
- Border: 3px solid with glow (border-[#D8ECF8]/30)
- Box shadow: Multiple layers for depth effect
- Hover animation:
  - Scale: 1.05
  - Shadow intensifies
  - Rotate: 2deg
  - Transition: 500ms ease-out

RIGHT COLUMN - Bio & Education:
Bio Text:
"Passionate full-stack developer specializing in creating immersive web experiences. With expertise in modern web technologies and a keen eye for design, I transform ideas into elegant, functional solutions."

Education Card:
- Glass morphism container
- Icon: 🎓 (Phosphor GraduationCap)
- Text:
  - University: Noakhali Science and Technology University
  - Degree: Software Engineering
- Hover: Glow border animation

Skills Grid:
Technologies: HTML, CSS, JavaScript, MERN, Spline
Display: Flex wrap
Each skill:
- Badge-style chip
- Icon + text
- Fade + slide up on scroll (staggered)
- Hover: Lift + glow

Component Structure:
- About.jsx
- Import GraduationCap from phosphor-react
- Skills array with icon components
- Use Framer Motion for scroll animations
```

### 5. EXPERIENCE & LINKS SECTION
```javascript
Layout: Glass card with multiple clickable sections
Padding: py-16

Current Position:
- Title: Software Engineer at ScholarPASS
- Icon: Briefcase (Phosphor)
- Link: https://www.linkedin.com/company/scholarpass-com/
- Style: Hover glow, external link icon

Social Links (Icon + Text + Arrow):
GitHub:
- URL: https://github.com/Mofasel006
- Icon: GithubLogo

Email:
- URL: mailto:mofasel.iit@gmail.com
- Icon: Envelope

WhatsApp:
- URL: https://wa.me/8801930713998
- Icon: WhatsappLogo

Each link:
- Flex container with justify-between
- Hover: Background glow, translate-x for arrow
- Transition: all 300ms
- Border bottom: subtle glow line

Component Structure:
- Experience.jsx
- Links array with url, icon, label
- Map through links
- External link component with target="_blank" rel="noopener noreferrer"
```

### 6. SKILLS SECTION
```javascript
Title: "Technical Expertise"
Layout: Grid layout with category cards

Categories & Skills:

Frontend:
HTML, CSS, JavaScript, React, Next.js, TypeScript, Material-UI, Redux, Jotai

Backend & Database:
Node.js, Express, Python, MongoDB, PostgreSQL, WordPress, Supabase, Firebase

DevOps & Cloud:
Git, AWS, CI/CD, Vercel, Netlify, Render, Docker

Mobile App:
React Native, Capacitor, Cross-platform

AI Automation:
LLM, LangChain, Zapier, Make.com, n8n

Card Design:
- Glass morphism background
- Category title (font-semibold, text-lg)
- Skills grid with badges
- Staggered fade-in animation
- Each card hovers with glow effect

Animation:
- Scroll trigger using Framer Motion useInView
- Each category animates in with delay
- Children (skill badges) stagger animate

Component Structure:
- Skills.jsx
- skillsData object with categories
- Map through categories and skills
- Stagger children animation variants
```

### 7. TESTIMONIALS SECTION
```javascript
Title: "What Clients Say"
Layout: Horizontal scrollable slider

Testimonials (Create 3-4 placeholder testimonials):
Example structure:
const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    title: "CEO at TechStart",
    image: "/testimonials/client-1.jpg",
    review: "Working with Mofasel was exceptional. His attention to detail and technical expertise helped us launch our product ahead of schedule."
  },
  {
    id: 2,
    name: "Michael Chen",
    title: "Product Manager at InnovateCo",
    image: "/testimonials/client-2.jpg",
    review: "Outstanding developer who brings both creativity and precision to every project. Highly recommend for complex web applications."
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    title: "Founder at DesignHub",
    image: "/testimonials/client-3.jpg",
    review: "Mofasel transformed our vision into a stunning reality. His expertise in modern web technologies is truly impressive."
  }
];

Slider Implementation:
- Use useState for active slide
- Arrows for navigation (left/right)
- Auto-play with useEffect and setInterval (optional)
- Active card: Scale 1.05, stronger glow
- Inactive: opacity 0.6
- Touch swipe support for mobile

Card Design:
- Glass container
- Circular client image (top or left)
- 5-star rating display (StarFill icon from Phosphor)
- Quote text (italic, leading-relaxed)
- Name + title below

Animation:
- Slide in from right on section view
- Smooth transition between testimonials
- Framer Motion AnimatePresence for slide transitions

Component Structure:
- Testimonials.jsx
- useState for currentIndex
- Previous/Next functions
- Auto-advance with useEffect cleanup
```

### 8. FEATURED PROJECTS SECTION
```javascript
Title: "Featured Projects"
Subtitle: "A selection of my recent work that showcases my skills and passion for development."

Project Data Structure (INCLUDE ALL - NO OMISSIONS):

const projects = [
  {
    id: 1,
    title: "Calculation Without Calculator",
    description: "Interactive web application designed to enhance mental math skills through engaging practice sessions. Features real-time calculations, progressive difficulty levels, and performance tracking.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    image: "/projects/calculator.jpg",
    link: "#",
    features: ["Real-time calculations", "Responsive design", "Progress tracking"]
  },
  {
    id: 2,
    title: "ERS – Employee Roster System",
    description: "Comprehensive employee management and scheduling solution that streamlines workforce planning. Includes shift scheduling, attendance tracking, and detailed reporting capabilities.",
    tech: ["Next.js", "MongoDB", "Node.js", "Redux"],
    image: "/projects/ers.jpg",
    link: "#",
    features: ["Shift scheduling", "Attendance tracking", "Advanced reporting"]
  },
  {
    id: 3,
    title: "FinMate – Finance Management",
    description: "Personal finance tracking and budgeting application with intuitive dashboard and analytics. Helps users manage expenses, set budgets, and achieve financial goals.",
    tech: ["React", "TypeScript", "Supabase", "Chart.js"],
    image: "/projects/finmate.jpg",
    link: "#",
    features: ["Expense tracking", "Budget planning", "Visual analytics"]
  },
  {
    id: 4,
    title: "AI-Based Todo App",
    description: "Smart task management application powered by AI that provides intelligent suggestions and prioritization. Features natural language input and automated task organization.",
    tech: ["Next.js", "OpenAI API", "PostgreSQL"],
    image: "/projects/ai-todo.jpg",
    link: "#",
    features: ["AI task prioritization", "Natural language input", "Smart reminders"]
  },
  {
    id: 5,
    title: "WordPress E-commerce Controller",
    description: "Custom WooCommerce integration and automation tool that enhances online store management. Provides advanced inventory control and automated order processing.",
    tech: ["WordPress", "PHP", "React", "WooCommerce API"],
    image: "/projects/wp-ecommerce.jpg",
    link: "#",
    features: ["Inventory management", "Order automation", "Analytics dashboard"]
  },
  {
    id: 6,
    title: "AI-Based CRM System",
    description: "Customer relationship management platform enhanced with AI insights for better customer engagement. Features automated lead scoring and intelligent follow-up suggestions.",
    tech: ["Next.js", "Python", "LangChain", "MongoDB"],
    image: "/projects/ai-crm.jpg",
    link: "#",
    features: ["AI lead scoring", "Automated follow-ups", "Customer analytics"]
  },
  {
    id: 7,
    title: "SEO-Friendly AI Article Generator",
    description: "Content creation tool that generates SEO-optimized articles using AI. Includes keyword optimization, content scoring, and readability analysis.",
    tech: ["Next.js", "OpenAI API", "SEO Libraries"],
    image: "/projects/seo-ai.jpg",
    link: "#",
    features: ["Keyword optimization", "Content scoring", "SEO analysis"]
  },
  {
    id: 8,
    title: "UniMate – University LMS",
    description: "Complete learning management system designed for universities. Features course management, live classes, assignment submission, and grading system.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Socket.io", "AWS S3"],
    image: "/projects/unimate.jpg",
    link: "#",
    features: ["Course management", "Live classes", "Grading system"]
  },
  {
    id: 9,
    title: "My Green Alchemist",
    description: "Sustainable living platform and eco-friendly product marketplace. Promotes green lifestyle through curated products and educational content.",
    tech: ["Next.js", "Stripe", "MongoDB"],
    image: "/projects/green-alchemist.jpg",
    link: "#",
    features: ["Product catalog", "Secure checkout", "Blog platform"]
  },
  {
    id: 10,
    title: "Bongo – Clothing Brand",
    description: "Modern e-commerce platform for fashion brand showcasing latest collections. Features smooth shopping experience with advanced product filtering.",
    tech: ["Next.js", "Shopify API", "Tailwind CSS"],
    image: "/projects/bongo.jpg",
    link: "#",
    features: ["Product showcase", "Shopping cart", "Wishlist"]
  },
  {
    id: 11,
    title: "Zetfors – Automation Agency",
    description: "Professional website for business automation agency showcasing services and case studies. Features modern design with smooth animations.",
    tech: ["Next.js", "Framer Motion", "Tailwind CSS"],
    image: "/projects/zetfors.jpg",
    link: "#",
    features: ["Service showcase", "Case studies", "Contact forms"]
  },
  {
    id: 12,
    title: "Ramadan Activity Tracker",
    description: "Islamic mobile application for tracking Ramadan activities including prayers, Quran reading, and fasting. Features prayer time notifications and progress tracking.",
    tech: ["React Native", "Firebase", "Push Notifications"],
    image: "/projects/ramadan.jpg",
    link: "#",
    features: ["Prayer times", "Quran tracker", "Daily reminders"]
  }
];

Alternating Layout Pattern:
- Odd projects (1, 3, 5, 7, 9, 11): Image LEFT, Text RIGHT
- Even projects (2, 4, 6, 8, 10, 12): Image RIGHT, Text LEFT

Each Project Card:
- Container: Glass morphism with border glow
- Image:
  - Aspect ratio: 16:9
  - Rounded corners
  - Hover: Scale 1.05, brightness increase
  - Lazy loading with loading="lazy"
- Content:
  - Project title (text-2xl, font-bold)
  - Description (text-gray-400, leading-relaxed)
  - Tech Stack (flex wrap, badge pills with icons)
  - View Details button:
    * Glow effect on hover
    * Icon: ArrowRight (Phosphor)
    * Transition: translateX on hover

Animation:
- Scroll trigger for each project using Framer Motion
- Image: Slide from respective side (left/right)
- Text: Slide from opposite side
- Both fade in simultaneously
- Duration: 800ms, easing: ease-out

Component Structure:
- Projects.jsx
- ProjectCard.jsx (reusable component)
- Map through projects array
- Pass reverse prop for alternating layout
- Conditional rendering for image position
```

### 9. MINI GALLERY SECTION
```javascript
Title: "Design Gallery"
Layout: Horizontal scrolling grid

Gallery Items (Create 8-10 design tiles):
const galleryItems = [
  { id: 1, image: "/gallery/design-1.jpg", title: "Web Dashboard UI" },
  { id: 2, image: "/gallery/design-2.jpg", title: "Mobile App Design" },
  { id: 3, image: "/gallery/design-3.jpg", title: "Landing Page" },
  { id: 4, image: "/gallery/design-4.jpg", title: "E-commerce Interface" },
  { id: 5, image: "/gallery/design-5.jpg", title: "Admin Panel" },
  { id: 6, image: "/gallery/design-6.jpg", title: "Portfolio Mockup" },
  { id: 7, image: "/gallery/design-7.jpg", title: "Social Media App" },
  { id: 8, image: "/gallery/design-8.jpg", title: "Blog Platform" }
];

Grid Layout:
- Display: flex
- Overflow-x: auto
- Gap: 4
- Snap scroll for smooth experience
- Scrollbar styling (thin, custom color)

Each Tile:
- Initial: Grayscale filter
- Hover:
  - Remove grayscale
  - Scale: 1.05
  - Overlay appears with:
    * Project name
    * View icon (Eye from Phosphor)
- Click: Open fullscreen lightbox

Animation:
- Fade up on scroll
- Stagger delay for each tile

Lightbox Modal:
- Full screen overlay (fixed, inset-0)
- Background: rgba(5, 6, 15, 0.95) with backdrop blur
- Close button (X icon) - top right
- Image centered with max dimensions
- ESC key to close (useEffect with event listener)
- Click outside to close (onClick on overlay)
- Navigation arrows for next/prev (optional)

Component Structure:
- Gallery.jsx
- GalleryItem.jsx component
- Lightbox.jsx component with useState for active image
- useEffect for ESC key listener
- Portal for modal rendering
```

### 10. CONTACT SECTION
```javascript
Title: "Let's Connect"
Layout: Two-column grid (md:grid-cols-2)

LEFT COLUMN - Social Links:
Display: Vertical stack
Gap: 4

const socialLinks = [
  {
    id: 1,
    icon: Envelope,
    label: "Email",
    value: "mofasel.iit@gmail.com",
    link: "mailto:mofasel.iit@gmail.com"
  },
  {
    id: 2,
    icon: GithubLogo,
    label: "GitHub",
    value: "Mofasel006",
    link: "https://github.com/Mofasel006"
  },
  {
    id: 3,
    icon: LinkedinLogo,
    label: "LinkedIn",
    value: "MD Mofasel Hossain",
    link: "https://www.linkedin.com/in/your-profile" // Add actual LinkedIn
  },
  {
    id: 4,
    icon: WhatsappLogo,
    label: "WhatsApp",
    value: "+880 1930713998",
    link: "https://wa.me/8801930713998"
  }
];

Each Social Item:
- Glass card container
- Icon size: 40px
- Hover: Glow intensifies, lift effect
- Click: Open link in new tab

RIGHT COLUMN - Contact Form:
Glass morphism form container

Form Fields with React Hook Form:
1. Name (required)
   - Placeholder: "Your Name"
   - Icon: User
   - Validation: Minimum 2 characters

2. Email (required)
   - Placeholder: "your.email@example.com"
   - Icon: Envelope
   - Validation: Email format

3. Subject (optional)
   - Placeholder: "Project Discussion"
   - Icon: ChatCircleDots

4. Message (required)
   - Placeholder: "Tell me about your project..."
   - Icon: PencilSimple
   - Rows: 5
   - Max length: 500
   - Validation: Minimum 10 characters

All Inputs:
- Glass background with backdrop blur
- Border: Subtle glow (focus: intensify)
- Text color: white
- Placeholder: gray-500
- Padding: generous (p-4)
- Transition: all 300ms
- Error messages below inputs (text-red-400)

Submit Button:
- Text: "Send Message"
- Icon: PaperPlaneTilt (right side)
- Full width
- Gradient background (optional)
- Glow effect
- Hover: Slight bounce, glow intensifies
- Loading state: Spinner replaces icon (CircleNotch with spin)
- Success state: Checkmark animation
- Disabled when loading or invalid

Form Animation:
- Fields appear with stagger (0.1s delay each)
- Initial: opacity 0, y: 20
- Animate to: opacity 1, y: 0
- Use Framer Motion variants

Form Handling:
- React Hook Form for validation
- EmailJS for sending emails
- useState for loading and success states
- Toast notification for success/error (optional library or custom)
- Clear form on success

Component Structure:
- Contact.jsx
- SocialLink.jsx component
- ContactForm.jsx component
- useForm hook from react-hook-form
- EmailJS integration in handleSubmit
- Error boundary for form errors
11. FINAL CTA SECTION
Layout: Centered, full-width
Background: Subtle gradient overlay
Padding: py-32

Content (Center-aligned):
Pre-title: "Ready to Start?"
- Font: small, uppercase, tracking-widest
- Color: #D8ECF8
- Fade in first

Main Title: "Let's Work Together"
- Font size: 5xl-6xl (responsive)
- Font weight: 800
- Fade in with scale (delay: 200ms)

Subtitle:
"I'm always interested in new opportunities and exciting projects. Let's discuss how we can bring your ideas to life."
- Font size: xl
- Color: gray-400
- Leading: relaxed
- Max width: 2xl
- Fade in (delay: 400ms)

CTA Button:
- Text: "Start a Project"
- Icon: Rocket (Phosphor) - left side
- Size: Large (px-12, py-5)
- Font: font-semibold, text-lg
- Link: https://wa.me/8801930713998
- Target: _blank
- Component: <a> tag wrapped in motion.div

Button Styling:
- Background: Gradient or solid with glow
- Border: Glowing border
- Hover effects:
  * Scale: 1.05
  * Glow intensifies
  * Icon animates (slight bounce)
- Transition: 300ms ease-out
- Fade in + slide up (delay: 600ms)

Animation Sequence:
1. Pre-title fades in (useInView trigger)
2. Main title scales in
3. Subtitle fades in
4. Button slides up + fades in
5. All elements have subtle floating animation

Component Structure:
- CTA.jsx
- Framer Motion variants for stagger
- useInView hook for scroll trigger
- Animated button component
12. FOOTER
Layout: Multi-section footer
Background: Slightly lighter than body (#08090f)
Border top: Subtle glow line
Padding: pt-16, pb-8

SECTION 1 - Main Footer Content:
Grid: 3 columns (md), 1 column (mobile)

const footerData = {
  brand: {
    name: "MD MOFASEL HOSSAIN",
    tagline: "Crafting Digital Experiences",
    socials: [
      { icon: GithubLogo, link: "https://github.com/Mofasel006" },
      { icon: LinkedinLogo, link: "https://linkedin.com/in/your-profile" },
      { icon: WhatsappLogo, link: "https://wa.me/8801930713998" },
      { icon: Envelope, link: "mailto:mofasel.iit@gmail.com" }
    ]
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" }
  ],
  contact: [
    { icon: "📧", text: "mofasel.iit@gmail.com" },
    { icon: "📞", text: "+880 1930713998" },
    { icon: "🎓", text: "Noakhali Science and Technology University" }
  ]
};

Column 1 - Brand:
- Name with glow effect
- Tagline below
- Social icons (horizontal row, small size, hover glow)

Column 2 - Quick Links:
Title: "Navigation"
Links:
- Map through navigation array
- Smooth scroll onClick
- Hover: Glow + translate-x

Column 3 - Contact Info:
Title: "Get In Touch"
Items:
- Map through contact array
- Icon + text inline
- Font: sm, color: gray-400

SECTION 2 - Bottom Bar:
Border top: Subtle line
Padding: pt-6
Flex: justify-between (responsive to column on mobile)

Left:
- Copyright: "© 2024 MD MOFASEL HOSSAIN. All rights reserved."
- Font: xs, text-gray-600

Right:
- Built with: Next.js • Tailwind • Framer Motion
- Font: xs, text-gray-600
- Tech names have subtle glow on hover

Animation:
- Entire footer fades in on scroll into view
- Stagger animation for sections
- useInView from Framer Motion

Component Structure:
- Footer.jsx
- FooterColumn.jsx component
- footerData constant
- Smooth scroll utility function
GLOBAL ANIMATIONS & INTERACTIONS
Custom Hooks
// useScrollPosition.js
import { useState, useEffect } from 'react';

export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
};

// useIntersectionObserver.js
import { useState, useEffect, useRef } from 'react';

export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return [ref, isIntersecting];
};
Animation Variants (Framer Motion)
// animations/variants.js
export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

export const fadeInRight = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const letterAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};
Particle System Component
// components/Particles.jsx
import React from 'react';

const Particles = ({ count = 50 }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    left: Math.random() * 100,
    animationDuration: Math.random() * 10 + 15,
    animationDelay: Math.random() * 5,
    opacity: Math.random() * 0.4 + 0.2
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-white animate-float"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            opacity: particle.opacity,
            animationDuration: `${particle.animationDuration}s`,
            animationDelay: `${particle.animationDelay}s`
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
Glassmorphism Utilities
// Add to tailwind.config.js
module.exports = {
  theme: {
    extend: {
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        float: {
          '0%': { 
            transform: 'translateY(100vh) scale(0)',
            opacity: '0'
          },
          '10%': {
            opacity: '0.6'
          },
          '90%': {
            opacity: '0.6'
          },
          '100%': { 
            transform: 'translateY(-100vh) scale(1)',
            opacity: '0'
          }
        }
      },
      animation: {
        float: 'float linear infinite'
      }
    }
  }
};

// Reusable glass classes in globals.css
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.glass-card-hover {
  transition: all 0.3s ease;
}

.glass-card-hover:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(216, 236, 248, 0.3);
  transform: translateY(-4px);
  box-shadow: 0 12px 48px rgba(216, 236, 248, 0.2);
}

.glow-border {
  border: 1px solid rgba(216, 236, 248, 0.2);
  box-shadow: 0 0 20px rgba(216, 236, 248, 0.1);
}

.glow-text {
  text-shadow: 0 0 20px rgba(216, 236, 248, 0.5);
}
FILE STRUCTURE
portfolio/
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── projects/
│   │   │   ├── calculator.jpg
│   │   │   ├── ers.jpg
│   │   │   ├── finmate.jpg
│   │   │   ├── ai-todo.jpg
│   │   │   ├── wp-ecommerce.jpg
│   │   │   ├── ai-crm.jpg
│   │   │   ├── seo-ai.jpg
│   │   │   ├── unimate.jpg
│   │   │   ├── green-alchemist.jpg
│   │   │   ├── bongo.jpg
│   │   │   ├── zetfors.jpg
│   │   │   └── ramadan.jpg
│   │   ├── gallery/
│   │   │   ├── design-1.jpg
│   │   │   ├── design-2.jpg
│   │   │   └── ... (8-10 images)
│   │   └── testimonials/
│   │       ├── client-1.jpg
│   │       ├── client-2.jpg
│   │       └── client-3.jpg
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Particles.jsx
│   │   ├── NameReveal.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Skills.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Gallery.jsx
│   │   ├── Lightbox.jsx
│   │   ├── Contact.jsx
│   │   ├── ContactForm.jsx
│   │   ├── SocialLink.jsx
│   │   ├── CTA.jsx
│   │   ├── Footer.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       └── Badge.jsx
│   ├── hooks/
│   │   ├── useScrollPosition.js
│   │   └── useIntersectionObserver.js
│   ├── utils/
│   │   ├── animations.js (Framer Motion variants)
│   │   ├── constants.js (Site data)
│   │   └── smoothScroll.js
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   ├── testimonials.js
│   │   └── socialLinks.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css (Tailwind imports + custom styles)
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
PACKAGE.JSON DEPENDENCIES
{
  "name": "portfolio-mofasel",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "framer-motion": "^11.0.5",
    "phosphor-react": "^1.4.1",
    "react-hook-form": "^7.50.1",
    "@emailjs/browser": "^4.1.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.55",
    "@types/react-dom": "^18.2.19",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "vite": "^5.1.0"
  }
}

