# Marco Boix Website — Visual & UX Improvement Plan

**Created**: 2026-02-18
**Total Items**: 133
**Completed**: 120 (~90%)
**Status Legend**: `[ ]` Pending · `[x]` Done · `[~]` In Progress · `[-]` Skipped

---

## 1. HOMEPAGE (`/`)

### Hero Section
- [x] 1. Add a hero background visual — gradient from gray-bg via pink-bg to purple with decorative circles
- [x] 2. Replace the CSS bar chart with polished SVG growth curve with grid lines, area fill, animated data points
- [x] 3. Add a CTA button to hero — "Únete a mi red" (coral) + "Descubre la metodología" (outlined)
- [x] 4. Add a secondary CTA — both buttons now present
- [x] 5. Increase subtitle font size — bumped to text-lg md:text-xl with leading-relaxed
- [x] 6. Add entrance animations — staggered fadeSlideUp CSS animations on all hero elements
- [x] 7. Reduce vertical whitespace between hero and features — hero flows into gray features bg
- [x] 8. Add a scroll indicator — animated bouncing chevron SVG below hero

### Features Section
- [x] 9. Add colored accent/icon backgrounds — coral/10, navy/10, purple circles behind icons
- [x] 10. Add hover animations on feature cards — translateY(-1.5) + shadow-lg
- [x] 11. Add a section title — "¿Qué ofrecemos?" heading above cards
- [x] 12. Increase card differentiation — border-t-4 coral/navy/purple, varied icon sizes
- [x] 13. Add subtle background color to features section — bg-gray-bg applied

### Network Section (pink background)
- [x] 14. Add an image or illustration — C-R-R connected circles representing Crece, Consolida, Repite
- [x] 15. Add a CTA button — "Conoce la comunidad" coral button added
- [x] 16. Increase section vertical padding — py-20 md:py-24
- [x] 17. Add decorative elements — circle outlines and soft blobs added

### Testimonials Section
- [x] 18. Replace gray placeholder circles with styled initials — "A" (coral) and "C" (navy) circles
- [x] 19. Add star ratings or visual credibility markers — 5 yellow stars per testimonial
- [x] 20. Add more testimonials — third testimonial (Laura Martínez) + 3-column grid
- [x] 21. Enlarge quotation mark styling — text-6xl with text-coral/30
- [x] 22. Add card hover effects — translate-y-1 + shadow-lg
- [ ] 23. Add company logos next to testimonials

### CTA Section (navy background)
- [x] 24. Add background pattern/texture — cross pattern SVG overlay + radial gradients
- [x] 25. Add a secondary link below button — "¿Tienes dudas? Escríbenos" with link to /contacto
- [x] 26. Add button hover animation — hover:scale-105 + shadow-lg
- [x] 27. Increase CTA heading size — md:text-5xl on desktop

---

## 2. SOBRE MI (`/sobre-mi`)

### Hero Section
- [x] 28. Fix portrait image top cutoff — object-position adjusted to center_15%
- [x] 29. Add decorative shape behind portrait — coral/20 offset rectangle
- [x] 30. Add more bio text — 3 new paragraphs about philosophy, networking, methodology
- [x] 31. Add social proof numbers — "10+ Años", "500+ Profesionales", "50+ Empresas"
- [x] 32. Make border-left accent thicker — changed to border-l-[6px]

### Values Section
- [x] 33. Add icons to each value card — inline SVG heroicons per value
- [x] 34. Add section heading — "Mis Valores" title added
- [x] 35. Use alternating card accents — border-t-4 alternating coral/navy
- [ ] 36. Consider different layout — kept 2x2 grid

### Timeline Section
- [x] 37. Make timeline line thicker — changed from w-px to w-1
- [x] 38. Add connecting lines between dots more prominently — w-1.5 with coral-to-gray gradient on active line
- [x] 39. Add entry animations — CSS @keyframes timelineFadeIn with staggered delays
- [x] 40. Make active dot pulse — animate-[pulse_2s_ease-in-out_infinite]
- [x] 41. Add visual distinction between active and past items — active: coral border+bg, past: smaller muted dots
- [x] 42. Increase timeline dot size — h-4 w-4

### About CTA
- [x] 43. Differentiate from homepage CTA — navy bg, new heading, secondary contact link
- [ ] 44. Add Marco's photo or group photo to CTA section

---

## 3. METODOLOGÍA (`/metodologia`)

### Hero Section
- [x] 45. Add gradient overlay — bg-gradient-to-b from-navy to-[#243558]
- [x] 46. Add breadcrumb navigation — Inicio / Metodología on all inner pages
- [x] 47. Enlarge coral underline divider — widened to w-24

### Pillars Section
- [x] 48. Fix inconsistent header colors — verified navy/coral/navy pattern consistent
- [x] 49. Add animation on card hover — hover:-translate-y-1 hover:shadow-lg on pillar cards
- [x] 50. Add number badges — coral "01", "02", "03" circles above cards
- [x] 51. Add connecting arrows between cards — coral arrow SVGs on desktop

### Join Form Section
- [x] 52. Increase step indicator label size — text-sm font-medium
- [x] 53. Add progress bar — animated h-1 rounded bar that fills on completion
- [x] 54. Add placeholder text — "Tu nombre", "Tus apellidos", "tu@email.com"
- [x] 55. Make form card more visually distinct — shadow-lg added
- [x] 56. Add field validation indicators — red borders, error messages, required asterisks, email regex
- [x] 57. Make buttons responsive — w-full on mobile, sm:w-auto on larger

### Testimonials (Metodología)
- [x] 58. Replace avatar placeholders with styled initials — colored circles with first letter
- [ ] 59. Add more testimonials or carousel
- [x] 60. Add quotation marks, card shadow, or accent color — coral left border, shadow-sm, quotation mark

### Stats Section
- [x] 61. Animate numbers — AnimatedCounter component with IntersectionObserver
- [x] 62. Add icons — users, calendar, globe SVG heroicons
- [x] 63. Add brief descriptions to numbers — one-liner under each stat label
- [x] 64. Add connecting subtitle between testimonials and stats — coral divider above stats heading

---

## 4. CONTACTO (`/contacto`)

### Page Layout
- [x] 65. Add colored hero/header section — navy band with white text
- [x] 66. Reduce 2-column layout gap — gap-8 lg:gap-10
- [x] 67. Add colored icon backgrounds — navy rounded-lg containers with white icons

### Contact Form
- [x] 68. Add visual hierarchy to form — section labels "Información personal" / "Tu mensaje" + divider
- [x] 69. Add focus ring styles — focus:border-coral focus:ring-2 focus:ring-coral/20
- [x] 70. Make submit button coral — bg-coral with hover:bg-coral-hover
- [x] 71. Add privacy note — "Al enviar, aceptas nuestra política de privacidad."
- [x] 72. Improve success state — green checkmark icon in circle
- [x] 73. Add loading spinner — animate-spin SVG spinner on submit button

### Calendar Widget
- [ ] 74. Make calendar functional or replace
- [ ] 75. Add time slots
- [x] 76. Gray out past dates — dynamic date comparison, past: text-gray-300 cursor-not-allowed, today: coral ring

### Sidebar
- [x] 77. Make LinkedIn value a clickable link — links to linkedin.com/in/marcobiox
- [x] 78. Make email a mailto: link — mailto:hola@marcobiox.com
- [x] 79. Add WhatsApp as contact method — WhatsApp card with SVG icon + wa.me link
- [x] 80. Add map or Google Maps link — Ubicación card with map pin icon linking to Google Maps

---

## 5. NAVBAR (Global)

- [x] 81. Add active link indicator — usePathname() detection with coral underline + bold
- [ ] 82. Refine logo
- [x] 83. Add mobile menu animation — CSS transition slide-down + opacity
- [x] 84. Add backdrop overlay — semi-transparent black, click to close
- [x] 85. Make mobile menu overlay — fixed positioning, not pushing content
- [x] 86. Add hover underline animation — .nav-link::after with width transition
- [x] 87. Add dynamic shadow to sticky header — shadow-md on scroll > 10px

---

## 6. FOOTER (Global)

- [x] 88. Expand footer content — 3-column layout (brand, navigation, social)
- [x] 89. Add social links — LinkedIn, Twitter/X, Instagram with inline SVG icons
- [x] 90. Add newsletter signup — 4th footer column with email input, coral submit, success state
- [x] 91. Add legal links — "Política de privacidad" and "Aviso legal" in bottom bar
- [x] 92. Highlight current page in footer links — usePathname() with text-coral font-medium
- [x] 93. Add "Volver arriba" button — anchor link to #main with chevron icon in footer
- [x] 94. Increase footer padding/visual weight — navy bg, py-16, proper columns

---

## 7. TYPOGRAPHY & COLOR

- [x] 95. Darken body text color — changed to #4B5563 for WCAG AA
- [x] 96. Ensure Playfair Display loads with display: swap — display: "swap" on both font configs
- [x] 97. Add intermediate heading sizes — heading-xl/lg/md/sm utility classes with responsive @apply
- [x] 98. Standardize line heights — h1-h6: 1.2, p: 1.7 in @layer base
- [x] 99. Use font-weight variety more intentionally — applied across headings and body

---

## 8. RESPONSIVE / MOBILE

- [x] 100. Reduce mobile card padding — p-5 md:p-8 on feature and testimonial cards
- [x] 101. Consider truncating long testimonial quotes on mobile — line-clamp-4 md:line-clamp-none
- [x] 102. Address hero bar chart — replaced with responsive SVG curve
- [x] 103. Shorten "ÚNETE A MI RED" button label on small screens — "ÚNETE" on mobile, full on sm+
- [x] 104. Add tablet-specific layouts — md:grid-cols-2 on features, testimonials, contacto sidebar
- [x] 105. Fix contacto page sidebar stacking on mobile — gap-8 lg:gap-10, natural stack order

---

## 9. PERFORMANCE & TECHNICAL

- [ ] 106. Verify lazy loading on future images
- [x] 107. Add Open Graph meta tags — added to layout.tsx and contacto page
- [x] 108. Add structured data (JSON-LD) — ProfessionalService schema with founder, sameAs, address
- [x] 109. Add sitemap.xml — all 4 pages listed
- [x] 110. Add robots.txt — allows all crawlers, references sitemap
- [ ] 111. Optimize favicon
- [x] 112. Add custom 404 page — on-brand navy bg with coral "404" and link home
- [x] 113. Add page transition animations — TopLoader coral progress bar + ScrollReveal fade-in component

---

## 10. ACCESSIBILITY

- [x] 114. Pair form labels with inputs via id/htmlFor — ContactForm + JoinForm
- [x] 115. Check color contrast on pink-bg sections — verified #4B5563 on #FEF2EF passes WCAG AA (~5.8:1)
- [x] 116. Add skip-to-content link — sr-only with focus:not-sr-only, jumps to #main
- [x] 117. Add aria-expanded to hamburger button
- [x] 118. Add aria-labels to calendar navigation buttons — "Mes anterior" / "Mes siguiente"
- [x] 119. Add focus-visible styles for keyboard navigation — global *:focus-visible coral outline in @layer base
- [x] 120. Improve image alt text — descriptive alt on portrait, decorative images marked

---

## 11. ANIMATIONS & MICRO-INTERACTIONS

- [x] 121. Add scroll-triggered animations — timeline items + counter animation
- [x] 122. Add button press feedback — hover:scale-105 on CTA buttons
- [x] 123. Add page loading indicator — TopLoader component with coral progress bar on route change
- [x] 124. Add smooth section transitions — ScrollReveal wrapper with IntersectionObserver + CSS fade-in
- [x] 125. Add hover states on interactive elements — cards, buttons, links
- [x] 126. Add counter animation on stats — AnimatedCounter with IntersectionObserver

---

## 12. CONTENT & STRATEGY

- [ ] 127. Add a blog/articles section
- [ ] 128. Add "Próximos eventos" section
- [ ] 129. Add partner/client logos
- [ ] 130. Add video embed
- [x] 131. Add FAQ section on metodología page — 5 questions with native details/summary accordion
- [ ] 132. Add lead magnet
- [ ] 133. Replace fictional testimonials with real ones

---

## Priority Tiers

### Tier 1 — Critical (Ship-blocking)
Items: ~~3~~, ~~18~~, ~~28~~, ~~54~~, ~~71~~, ~~77~~, ~~78~~, ~~81~~, ~~91~~, ~~95~~, ~~107~~, ~~112~~, ~~114~~, ~~115~~, ~~116~~, 133
**Status: 15/16 done**

### Tier 2 — High Impact (Major visual/UX lift)
Items: ~~1~~, ~~2~~, ~~5~~, ~~6~~, ~~9~~, ~~11~~, ~~13~~, ~~15~~, ~~21~~, ~~29~~, ~~30~~, ~~33~~, ~~34~~, ~~37~~, ~~42~~, ~~47~~, ~~50~~, ~~52~~, ~~53~~, ~~55~~, ~~61~~, ~~65~~, ~~67~~, ~~69~~, ~~70~~, ~~72~~, 74, ~~83~~, ~~84~~, ~~85~~, ~~87~~, ~~88~~, ~~89~~, ~~94~~, ~~97~~, ~~100~~, ~~104~~, ~~108~~, ~~109~~, ~~110~~, ~~113~~, ~~117~~, ~~119~~, ~~121~~, ~~122~~
**Status: 43/45 done**

### Tier 3 — Nice to Have (Polish)
**Status: 48/72 done**
