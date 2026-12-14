# DU JARDIN — Photorealistic Indian Perfumery Flagship

A complete brand and visual evolution transforming the showcase into **DU JARDIN**, a contemporary botanical perfumery house rooted in **Lachit Nagar, Guwahati, Assam**. Synthetic bottle renders are replaced with photorealistic studio perfume bottle photography choreographed on a single persistent interactive motion stage, all pricing is localized to **INR (`₹500 – ₹1,000`)**, and the footer is rebuilt with authentic Indian boutique contact details and a fully functional inquiry form.

> [!IMPORTANT]
> **Confirmed User Decisions**
> - **Brand Name**: **DU JARDIN** across all headlines, navigation, rotating star seal, bottle callouts, shopping bag, and footer colophon.
> - **Bottle Visuals**: **Photorealistic studio bottle photography** generated as bespoke high-resolution imagery and composited onto a persistent hardware-accelerated motion stage (zero synthetic geometry look, zero WebGL context failures).
> - **Market, Location & INR Pricing**: Tailored for India with the flagship boutique at **Lachit Nagar, Guwahati, Assam 781007**, and authentic INR pricing spanning **₹500 to ₹1,000** across 30 ml, 50 ml, and 100 ml flacons.
> - **Footer & Contact Form**: Redesigned editorial footer featuring realistic Lachit Nagar physical address, Guwahati landline & mobile numbers, concierge contact details, copy-email orb, and a **full functional inquiry form** with topic selector, phone input, validation, and confirmation ticket receipt.

---

## 1. Overview & Core Concept

- **What It Does**: Presents ten signature DU JARDIN fragrances using realistic, studio-lit glass perfume bottle photography that physically moves across the experience—following the cursor during the Hold-to-Spray mist intro, anchoring the sunlit travertine still life, orbiting along the diagonal star-seal carousel, flying seamlessly into each fragrance's scroll story, and gliding above the perspective word tunnel.
- **Target Audience / Persona**: Fragrance enthusiasts and gifting shoppers across Guwahati, Assam, and pan-India looking for botanical extraits in the ₹500–₹1,000 range.
- **Key Value**: Delivers genuine luxury photographic realism for every perfume bottle—crisp glass refraction, metallic caps, and authentic liquid tones—while keeping smooth drag, flight, and scroll choreography effortless on every desktop and mobile browser.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Preloader & Hold-to-Spray Intro**: Opens cleanly behind a warm archival DU JARDIN veil while studio bottle assets preload. On entry, a photorealistic DU JARDIN glass flacon tilts smoothly toward the cursor; holding pointer or Space sprays an expanding mist cloud that blooms into the site (with a quick **Skip Intro** button).
2. **Sunlit Still-Life Hero**: Displays a dedicated photorealistic studio still life of DU JARDIN N° I resting on porous travertine stone with dried botanicals, crimson petals, and whole cloves, animated with a gentle swaying olive-leaf shadow wash across sunlit cream plaster.
3. **Ten-Bottle Diagonal Arc Carousel**: Ten photorealistic glass flacons sit along the bottom-left to top-right diagonal arc over the rotating **DU JARDIN** star-shaped seal. Users spin the arc via drag, trackpad/wheel, arrow keys, or I–X selectors; hovering any bottle reveals the `[View]` cursor pill and clicking launches a zero-jump flight into its product page while the other nine bottles fall away.
4. **Product Scroll Story & INR Purchase Module**: The chosen photorealistic bottle flies seamlessly into place above the giant bursting serif title, performs a smooth 3D perspective turn & studio light-glint sweep over the flip-up narrative and velocity-leaning marquee, and glides above the perspective word tunnel. Visitors select `30 ml`, `50 ml`, or `100 ml` priced cleanly between **₹500 and ₹1,000** and add to the slide-out **DU JARDIN Bag** (with pan-India checkout & INR receipt).
5. **Atelier Photo Arc**: Keeps the momentum-driven draggable editorial photo arc showcasing botanical harvests, glasswork, maceration, cloves, cotton paper, and the sunlit salon (clean plates, no ribbons).
6. **Redesigned DU JARDIN Footer & Inquiry Form**:
   - **Boutique Information Column**: Realistic Lachit Nagar address (`House No. 18, Bylane 2, Lachit Nagar, GS Road, Guwahati, Assam 781007`), boutique concierge lead (`Meera Goswami`), landline (`+91 361 246 8190`) and WhatsApp/mobile (`+91 98640 72415`), IST store hours, copyable email (`concierge@dujardin.in`), and a refined magnetic copy-email orb.
   - **Functional Inquiry Form Column**: Inputs for Full Name, Email, Indian Phone Number, Inquiry Topic (`Fragrance Consultation`, `Lachit Nagar Boutique Visit`, `Wedding & Festive Gifting`, `Order & Delivery Support`, `Stockists & Press`), and Message. Validates entries inline and displays a clean confirmation receipt with a generated inquiry reference (`DJ-INQ-XXXXXX`).

### Visual Identity & Theme

- **Aesthetic Direction**: Warm archival botanical perfumery — cream lime plaster, espresso ink, oxblood accents, brushed antique gold, and crystal-clear studio bottle photography.
- **Color Palette & Tokens**:
  - `--bg-cream`: `#F4EFE6` (dominant sunlit archival canvas — studio bottle photography is shot on a matching warm cream seamless sweep so edges melt cleanly into the page)
  - `--surface-warm`: `#EBE3D5` (stone surfaces, form containers, and hairline borders)
  - `--ink`: `#181412` (primary typography and deep footer foundation)
  - `--oxblood`: `#5A1620` (italic serif accents, seal highlights, primary luxury CTA)
  - `--accent-red`: `#C42B2B` (focused action emphasis)
  - `--gold`: `#C29B52` (fine rules, atomizer highlights, magnetic orb rim)
- **Typography & Hierarchy**:
  - *Display Serif*: **Cormorant Garamond** (Regular & Light Italic) for monumental headlines and Roman numerals.
  - *UI & Body Sans*: **Plus Jakarta Sans** with `tabular-nums` for all INR (`₹`) prices, phone numbers, and bag totals.
- **Layering Discipline**: The persistent photorealistic bottle motion stage remains cleanly layered above scrolling editorial scenery text (`z-30`, `pointer-events-none`), while the top bar, interactive purchase controls, drawer, and footer contact form sit above (`z-40`–`z-50`) so every input and button stays crisp and unobstructed.

---

## 3. Key Product Decisions & Trade-Offs

- **Photorealistic Studio Bottle Photography on Persistent Stage vs. Procedural WebGL Meshes**
  - *Chosen Approach*: Generate 6 bespoke studio-grade luxury perfume photographs (1 dedicated sunlit travertine still life + 5 distinct optical-glass flacon silhouettes in amber, crimson rose, smoky incense, botanical green, and deep Assam oud on seamless warm cream backdrops) and animate them on a single persistent, hardware-accelerated motion stage with subtle optical grading, perspective tilt, live particle mist, and studio specular glint.
  - *Why*: Procedural lathe cylinders often look synthetic, and sandboxed browsers with WebGL disabled cannot render PBR glass transmission. Real studio photography guarantees authentic luxury perfume realism on 100% of devices while preserving every requested motion choreography (hold-to-spray, diagonal arc, zero-jump flight, scroll turn, and word tunnel).
  - *Alternatives Considered*: Pure procedural Three.js cylinders — rejected because they look less realistic than studio photography and break when WebGL is disabled.

- **Authentic Guwahati, Assam Flagship & ₹500–₹1,000 INR Catalog**
  - *Chosen Approach*: Price all 10 fragrances across `30 ml` (₹500–₹620), `50 ml` (₹680–₹820), and `100 ml` (₹850–₹1,000), and ground the footer, checkout placeholders, and boutique notes in Lachit Nagar, Guwahati, Assam (including realistic Assamese/Indian names, Guwahati STD code `+91 361`, and pan-India shipping context).
  - *Why*: Directly aligns the storefront with the intended Indian market and Guwahati flagship positioning.

- **Structured Two-Column Editorial Footer vs. Minimal Single-CTA Footer**
  - *Chosen Approach*: Replace the sparse single-CTA footer with a balanced two-column luxury layout pairing full Lachit Nagar boutique details (address, phones, email, hours, magnetic orb) alongside a complete, validated inquiry form, backed by restrained cursor mist that never interferes with readability or typing.
  - *Why*: Makes the footer feel like an authentic operating perfumery house with real customer utility.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌──────────────────────────────────────────────────────────────────────────┐
│                     Zustand Store (DU JARDIN State)                      │
│  phase · assetsReady · carouselTarget · selectedBottleId · flightPose    │
│  productScrollProgress · scrollVelocity · cursorMode · cart (INR ₹)      │
└───────────────────┬───────────────────────────────────────┬──────────────┘
                    │ reads live anchors & motion           │ drives DOM UI
                    ▼                                       ▼
┌──────────────────────────────────────┐  ┌────────────────────────────────┐
│  Persistent Photorealistic Stage     │  │  Lenis + GSAP ScrollTrigger    │
│  (Fixed z-30 · Never Unmounts)       │  │  ┌──────────────────────────┐  │
│  ┌────────────────────────────────┐  │  │  │ DU JARDIN Preloader &    │  │
│  │ Studio Bottle Photography Pool │  │  │  │ Hold-to-Spray Mist Intro │  │
│  │ (5 Distinct Flacons + 1 Still  │  │  │  ├──────────────────────────┤  │
│  │  Life · Seamless Cream Blend)  │  │  │  │ 3-Zone Top Bar (Bag ₹)   │  │
│  ├────────────────────────────────┤  │  │  ├──────────────────────────┤  │
│  │ Live 2D Mist Particle & Glint  │  │  │  │ Home Flow:               │  │
│  │ Overlay + Perspective Tunnel   │  │  │  │ • Sunlit Still-Life Hero │  │
│  ├────────────────────────────────┤  │  │  │ • DU JARDIN Star Seal &  │  │
│  │ 10-Bottle Diagonal Arc Physics │  │  │  │   10-Bottle Hit Surface  │  │
│  │ & Zero-Jump Flight Engine      │  │  │  │ • Draggable Photo Arc    │  │
│  └────────────────────────────────┘  │  │  │ • Redesigned Guwahati    │  │
│                                      │  │  │   Footer + Contact Form  │  │
│  Unified DU JARDIN Catalog Module    │  │  ├──────────────────────────┤  │
│  (10 Scents · INR ₹500–₹1,000 ·      ├──┘  │ Product Scroll Story:    │  │
│   Lachit Nagar Details · Photo Refs) │     │ • Burst Title · Flip-Up  │  │
└──────────────────────────────────────┘     │ • Velocity Marquee · Buy │  │
                                             │ • Word Tunnel Stage      │  │
                                             ├──────────────────────────┤  │
                                             │ Slide-Out Bag Drawer (₹) │  │
                                             └──────────────────────────┘  │
                                             └─────────────────────────────┘
```

### Data Model & State

- **DU JARDIN Catalog Module**: Holds brand metadata (`DU JARDIN`, Lachit Nagar Guwahati flagship address, STD landline & mobile phones, `concierge@dujardin.in`, boutique hours, Assam/Indian craft notes), all 10 numbered fragrances (`I`–`X`) with `30 ml` / `50 ml` / `100 ml` INR prices (`₹500–₹1,000`), assigned photorealistic studio bottle image & optical tint profile, olfactory pyramid, and scroll story copy.
- **INR Formatting Helper**: Centralized `formatINR(amount)` helper rendering crisp `₹500`, `₹850`, `₹1,000` tabular amounts across every component.
- **Contact Form Local State**: Controlled form fields (`name`, `email`, `phone`, `topic`, `message`), per-field inline validation errors, submitting feedback, and confirmed inquiry ticket summary (`DJ-INQ-XXXXXX`).

### Interactive Component & State Mapping

- **Photorealistic Bottle Stage**: Preloads all generated studio bottle assets, tracks DOM anchors (`carousel-stage`, `product-hero`) via `getBoundingClientRect()`, detects hover hits for the `[View]` cursor pill, captures exact viewport pose snapshots on click for zero-jump flight into the Product Story, drives perspective rotation & studio specular sweep on scroll, and renders mist particles + perspective word tunnel cleanly behind the active bottle.
- **Sunlit Still-Life Hero**: Renders the dedicated photorealistic travertine still-life image framed cleanly inside the hero panel with a gently swaying botanical shadow overlay and direct quick-inspect button for N° I.
- **Bag & Mock Checkout**: Updates all unit prices, subtotals, complimentary delivery notice, and mock order receipts to INR (`₹`) with realistic Guwahati/Indian checkout placeholders (`Priya Baruah`, `Guwahati, Assam`).
- **Footer Contact Form**: Validates name, email, Indian phone format, and message on submit; transitions cleanly to an interactive confirmation view with ticket reference and reset control; magnetic orb copies `concierge@dujardin.in` with visual confirmation.
