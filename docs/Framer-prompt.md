# Prompt: Louay Ben Hassine portfolio (Framer)

Copy everything below into Framer (Framer AI, or Claude connected to your Framer project). Upload the images listed in section 9 first, from `D:\LOUAY\Portfolio\public\img\`.

---

## 1. Role and goal

You are a senior art director and Framer developer. Build a complete, bilingual (English default, French) portfolio website for **Louay Ben Hassine, Lead Product Designer** at Keyrus MEA (Tunis). He is a UI designer with a graphic design background, 6+ years of experience. He designs telecom super apps, the back offices that run them, and the design systems that let one product carry many brands.

The site must feel like a **personal brand**, not a template: built from his logo, professional enough for Design Leads and Heads of Product, with a few precise animations that create a "wow" without slowing the site.

Audience: recruiters (30-second scan), design leads and product directors (5 to 8 minutes per case study).

## 2. Brand identity (built from the logo)

**The logo** is a solid black monogram (96 x 40 units) built from rectangular blocks separated by thin 2-unit channels, with small 2x2 square cut-outs. SVG (use `currentColor`):

```svg
<svg viewBox="0 0 96 40" fill="currentColor"><path d="M12 28H14V0H40V26H28V12H26V40H0V0H12V28Z"/><path d="M40 40H28V28H40V40Z"/><path d="M54 40H42V28H54V40Z"/><path d="M68 40H56V26H42V0H68V40ZM54 14H56V12H54V14Z" fill-rule="evenodd"/><path d="M96 40H70V12H82V28H84V0H96V40Z"/><path d="M82 4H80V6H82V10H70V0H82V4Z"/></svg>
```

**Grammar taken from the logo** (apply it everywhere):
- Blocks on a 2-unit grid. The channel between blocks is 2 units: on screen, an **8px gap**.
- Square corners on every block, button, tag, field and panel. Only real app screenshots keep their own rounded corners.
- Layout = solid blocks separated by the channel, never thin lines or borders.

**Colour (monochrome; the colour comes only from the work):**
- Page `#000000`, panels `#141414`, raised panels `#1F1F1F`
- Text `#F2F2EE`, secondary text `#A3A39D` (8:1 on black)
- White `#FFFFFF` for primary buttons and one framing moment (the project grid sits inside an 8px white channel)
- **No accent colour.** No yellow, no gradients, no glow, no shadows at rest.

**Type:** one family, **Archivo** (variable, Google Fonts).
- Titles: width 125% (expanded), weight 800, letter-spacing -0.02em to -0.035em, line-height 0.92 to 1.
- Text: normal width, weight 400, 18px, line-height 1.55, max 68 characters per line.
- Hero name 128px desktop / 48px mobile. Section titles 44px. Case study H1 72px.

**Project signs:** each project gets its own small sign drawn with the logo's grammar (blocks on a 2-unit grid, 2-unit channels), 40 x 20 units, white on black. Generate it deterministically from the project name so the same name always gives the same sign. Use it on the project card, the case study header and the "next project" link. It must never look like the logo itself.

**Never:** a logo used as a window or mask, a giant logo in the header, text on a client brand colour, eyebrow labels, 01/02/03 numbering, icon-in-a-circle cards, emoji, stock photos.

## 3. Motion (the wow, without weight)

Animate only `transform`, `opacity` and `clip-path`. No video, no Lottie, no 3D, no heavy libraries. Everything must respect `prefers-reduced-motion` (show the final state instantly).

1. **Hero name, built like the logo:** on load, the name reveals line by line through a clip-path wipe, while 6 to 8 black blocks (in the logo's grammar) slide away along the grid to uncover it. 700ms total, ease-out. Plays once.
2. **Project signs assemble:** when a card enters the viewport, the sign's blocks scale in from 0 to 1 one after another (40ms stagger), snapping to the grid.
3. **Card hover:** screens inside the card rise 8px, the sign's blocks shift by one grid unit, the "Read the case study" link underlines. 250ms.
4. **Page transition:** clicking a project card morphs its sign and title into the case study header (shared-element / View Transition style). Fall back to a short fade.
5. **Case study scroll:** each section title reveals with a clip-path wipe from left (once). The contents list on the left marks the section in view with a white block.
6. **Key numbers:** count up once when they enter the viewport (600ms).
7. **Live element:** on the Zain case study, a segment switch (Consumers / Business / High-end) swaps the phone screen and the real token values with a 200ms cross-fade.

Keep total JS small. Lazy-load every image below the fold. Target Lighthouse performance 90+.

## 4. Site structure

Routes: `/en/` and `/fr/` (language switch in the top bar keeps the same page). Root redirects by browser language.

**Top bar (sticky, black):** logo (64px wide) linking home, then Work, About, Contact, language switch, primary button "Get in touch".

**Home**
1. Hero: H1 "Louay Ben Hassine" (huge, expanded). Under it, two columns: left, the role line "Lead Product Designer at Keyrus MEA. UI designer with a graphic design background."; right, the lead "I design telecom super apps, the back offices that run them, and the design systems that let one product carry many brands.", the status "Open to lead and senior product design roles", and two buttons: "Copy email" (copies louaybnh@gmail.com, shows "Email copied") and "Download CV" (English page: `Louay-Ben-Hassine-CV-EN.pdf`, French page: `Louay-Ben-Hassine-CV-FR.pdf`).
2. Selected work: title + "Four products for telecom operators, all shipped and in use.". A 2 x 2 grid inside an 8px white channel. Each card: screens in dark blocks on top, then the project sign, client name (expanded), years, title, tags (role + 3 tags), two key numbers, "Read the case study". The whole card is clickable. **Each project appears only once on the home.**
3. About: paragraphs left, facts in dark blocks right (Experience, What I do, Tools, Education, Languages).
4. Contact: title "Let’s talk", lead, direct email and LinkedIn, and a working form (see section 7).
5. Footer: small logo, © year, email, LinkedIn, language switch.

**Case study page (one template, 4 pages)**
1. Header: back link "All work", project sign + "Client, years", H1 title, summary, tags, a row of 4 meta blocks (Role, Team, Platforms, Back office or Client).
2. Hero: the hero screens in dark blocks with 8px channels.
3. Key numbers in dark blocks.
4. Body in two columns: a sticky "On this page" list on the left (desktop only), content on the right.
5. Sections in this order: context, constraints, key decisions (one sub-title each, text, then screens), the product, the design system, outcome ("Live" / "Where it stands"), with the reflection line.
6. "Next project" band at the end (white band, black text, the next project's sign).

## 5. Case study rules

- **No text under images. Never write captions** below or inside screenshots. All explanation goes in the text above the screens.
- **No screenshots of presentation slides or PDF/PowerPoint pages.** Only real product screens.
- **Design system sections are built in code**, not shown as images: swatches, token tables, type scales, spacing and radius scales are real HTML/CSS. Use images only for actual UI components (for example the Zain main card or the Maroc Telecom offer card).
- Each case study stands alone. Do not caption a screen with something it does not show.
- Screens are shown in dark blocks: phones centred and cropped at the bottom, desktop screens anchored top-left. Clicking a screen opens it full size in a lightbox (Esc to close).

## 6. Writing rules

Human, direct, factual. Short sentences. Never use: seamless, innovative, revolutionary, synergy, holistic, leverage, empower, unlock, elevate, robust, spearheaded, effortless, flawless. In French never: révolutionnaire, innovant, fluide, sans friction, synergie, holistique, levier. Never invent numbers, quotes, clients or results. "I" only for Louay's own work, "we" for team or client decisions. French version: natural French (not word for word), non-breaking space before : ; ? !, « guillemets ».

## 7. Contact form

Use Web3Forms (no server). POST to `https://api.web3forms.com/submit` with JSON. Fields: name, email, company (optional), message (hint: "The role or the project, and when you want to start."). Hidden: `access_key = 6e29d7a8-76c1-470c-a87f-8d08f0311677`, `subject = New message from the portfolio`, honeypot `botcheck`. Success message: "Message sent. I’ll reply by email." Error: "The message did not go through. Write to me directly at louaybnh@gmail.com."

## 8. Content (English; translate to French with the rules above)

**About**
I’m a Lead Product Designer at Keyrus MEA in Tunis. Since 2021 I have designed products for telecom operators: Orange, Zain Bahrain, Maroc Telecom, and Keyrus’s own Omniflow suite.
My work sits where consumer apps meet complex back ends: many account types, many countries, many ways to pay, and content the business wants to change without a release.
I take projects from the bid and the scoping workshops to the final screens and the hand-off. I lead small design teams and work every day with product owners, developers and client marketing teams.

What I do: Product design for mobile and web, Design systems, variables and tokens, Back offices and B2B tools, Scoping workshops with clients, UX writing, Hand-off to engineering.
Experience:
- Lead Product Designer, Keyrus MEA, Tunis, 2021 to today
- UX/UI and graphic designer, Freelance, Tunisia and France, 2017 to today
- UX/UI designer, intern, LADAPT Normandie, Rouen, France, 2020 to 2021
Tools: Figma, FigJam, Adobe XD, Photoshop, Illustrator, Premiere Pro, ChatGPT, Claude, Gemini
Education: Professional Master’s in Media Engineering, ISAMM, Manouba, 2020
Languages: Arabic, French, English

**Contact lead:** Hiring for a lead, senior or product designer role, full-time or freelance, remote or on site? Send a few lines.

**Projects, in this order:**

### Zain Bahrain (2024 to today), page /work/zain-bahrain/

- Title: One app for everything Zain sells, designed end to end.
- Summary: Telecom, payments, shop and tickets in one place, themed for every Zain customer segment.
- Card line: Telecom, payments, shop and tickets in one app, themed for three customer segments.
- Role: Sole product designer
- Tags: Super app, iOS and Android, Design system
- Meta: Role: Sole product designer | Team: 1 art director, 1 graphic designer, Keyrus product and engineering teams | Platforms: iOS, Android and Huawei, built in Flutter | Back office: Omniflow Control Tower
- Key numbers: 3 customer segments, each with its own theme | 5 account types served by the same app | 6 product modules | 2 releases, the second with a new brand identity
- Hero screens: `zain/home.webp`, `zain/home-business.webp`, `zain/home-highend.webp`

**Section: A telecom app that also had to sell**
Zain Bahrain wanted one app for telecom, e-commerce and entertainment. Its brief set four goals.
- Fewer taps: on every journey, from paying a bill to buying a pass.
- No release for content: offers, banners and navigation managed from a CMS.
- A home per plan: the first screen adapts to each customer.
- Under 2 seconds: to load, on every screen.
Screens: `zain/home-old.webp`, `zain/home-r1.webp`

**Section: One app, many kinds of customers**
The screens look simple. What sits behind them does not.
- Five account types: Guest, non-Zain, prepaid, postpaid and hybrid users each see different content, actions and ways to pay.
- One person, many lines: Customers switch the active line from the home, then pay for one number or a whole contract.
- Local rules: Bahraini dinar with three decimals, amounts in steps of BD 0.100, a charity donation inside the payment, BenefitPay as the local default.
- Uneven APIs: Native screens where Zain’s APIs were ready, webviews where they were not, without the customer noticing the switch.
- Business control: Every home block, quick action and banner had to be configurable per segment.

**Section: Key decisions**

*Decision: Five tabs, built around what people do most*
Home, My Bill, My Zain, Shop and My Profile. Paying and checking usage sit one tap away. My Zain, the hub for plans, add-ons and services, takes the center of the bar.
Screens: `zain/my-zain.webp`

*Decision: Every segment looks different. The components stay the same.*
Consumers, Business and High-end customers each get their own look, applied automatically from the customer’s segment at login.
Colors come from the Zain group brand book. For Consumers we proposed Azure Waters and Jade Horizon, and Zain chose Jade Horizon, the closest to its existing brand. Business uses Midnight Sky. The brand book had no gradient for a premium tier, so we created a black one for High-end. Zain validated all three.
Screens: `zain/ds-segments.webp`

*Decision: Recharge, bills, passes, shop and tickets share one payment flow*
- BenefitPay, Apple Pay, cards, mobile balance or the monthly bill, depending on the account type.
- Payment methods sit on the same screen as My Bill, Quick Pay and Recharge.
- The default method is the one the customer used last, or the one set by Zain in the CMS.
- Customers with several lines can set a different amount for each number.
- Not enough balance for a pass? “Recharge & subscribe” tops up and buys in one go, instead of stopping the customer.
Screens: `zain/my-bill.webp`

*Decision: Less on the home, more space for what matters*
For the second release, Zain asked for more room for offers. We moved promotions to horizontal banners, turned hot offers into a grid of four and removed two cards. Fewer cards also meant fewer API calls on the screen everyone opens first. The contract bill now loads on swipe, with a retry if it fails.
Screens: `zain/home.webp`

*Decision: Marketing changes the content. The app stays the same.*
Home blocks, quick actions per segment, banners, shop categories and in-app alerts are all managed from the Control Tower. Alerts for an expired line, an expired bundle or no active bundle stack one at a time, the most urgent first.

**Section: From the line to the shop**
One marketplace sits inside the app: telco passes, entertainment, gift cards, devices and local events. Sections fill themselves from recommendations, “Popular” over 30 days and “Trending” over 7, or from picks by the Zain team. Devices open the Zain e-shop without a new login. Event tickets are bought in the app and scanned at the door.
Screens: `zain/home.webp`, `zain/my-bill.webp`, `zain/shop.webp`, `zain/my-profile.webp`

**Section: One system, three themes**
- 266 color variables in 3 modes: 144 of them change from one segment to another.
- 12 size variables: for spacing and corner radius.
- 26 text styles: on a Material type scale.
- Gradients that follow the theme: they reference other colors, and the header artwork switches through a variable, so no component is duplicated per segment.
- One main card, 6 variants: the same structure in every mode.
Screens: `zain/ds-foundations.webp`, `zain/ds-main-card.webp`

**Section: Live, and still growing**
- The first release shipped on iOS, Android and Huawei.
- The second release is rolling out in phases: a new brand identity in about three months, three segment themes, a new home and payment flow, line reconnection and roaming safeguards.
- Every phase ran through workshops with Zain’s marketing, product and technical teams.
Reflection: Design the theme logic before the screens. Once segments were variables, a new brand took weeks, not a redesign.

### Omniflow CX Suite (2022 to today), page /work/omniflow-cx-suite/

- Title: The product suite behind several operator apps.
- Summary: Keyrus’s customer experience suite for telecom operators: consumer app, business portal, back office and customer 360, sold as modules and themed for each client.
- Card line: A modular suite for telecom operators: consumer app, business portal, back office and customer 360.
- Role: Lead product designer
- Tags: B2C and B2B, Back office, Design tokens
- Meta: Role: Lead product designer | Team: 2 product designers under my lead, Keyrus product and engineering teams | Scope: B2C mobile app, B2C and B2B web, Control Tower back office, Omniflow 360 | Clients: The base for Orange’s Max it and Zain Bahrain’s app
- Key numbers: 6 modules an operator can buy one by one | 2 audiences, consumers and businesses | 1 token system behind every client theme | 2 operator apps built on it
- Hero screens: `omni/app-welcome.webp`, `omni/app-wallet.webp`, `omni/app-loyalty.webp`

**Section: Modules, not one big app**
Omniflow started at Keyrus as an idea, with an older brand and older apps. It became a suite of six modules that an operator can buy one by one: App Manager Studio, Selfcare, Marketplace, Event & Ticketing, Marketing and Data.
The Omniflow-branded screens are the reference template. Sales teams demo them. Each client then gets them in its own brand, with its colors, fonts and, when needed, its own components.

**Section: One template, many brands**
Designing a product that other products are built from.
- It has to sell and to bend: The template must look finished in a demo, then take a client’s brand without breaking.
- Two audiences: Consumers manage a line, a wallet and points. Business customers manage fleets of lines and bulk invoices.
- Modules sold separately: Each one must work alone and still feel like the same product next to the others.
- Back-office users: Marketing, content and operations teams run the apps every day, with no designer next to them.

**Section: Key decisions**

*Decision: Semantic tokens, built under my lead*
With B2C and B2B themes, light and dark modes and a new brand for every client, raw color values could not scale. We chose semantic tokens named by category, property and role, for example color/surface/brand, on top of Material.
Hover and pressed states come from state layers, not from extra tokens. We wrote one guide for designers and one for developers, from Figma variables to JSON to CSS, iOS and Android.

*Decision: Two audiences, one system*
The consumer app covers the line, the wallet, loyalty and the shop. The business portal covers what a company needs: a fleet of lines filtered by team and status, invoices paid in bulk and exported, a shop for business offers and office equipment.
Screens: `omni/web-lines.webp`, `omni/web-invoices.webp`

*Decision: Change the app without a release*
The Control Tower is the back office that runs every client app. I designed it with one designer: a product picker split into functional and technical products, then forms like “Create new service”, with media per format and per language (English, French, Arabic) and a catalog of sections and items.
Screens: `omni/ct-products.webp`, `omni/ct-service.webp`

*Decision: AI next to the work, not in another tab*
Omniflow 360 gives customer care agents one view of a customer: contracts, bills, usage, services, recommendations and service quality. I led its rebrand and UI redesign and added new features, including Hermes AI, a built-in assistant.
Hermes sits beside the customer file. Asked for a prediction, it gives a churn risk and the facts behind it, such as open claims and a missed SLA, so the agent can check before acting.
Screens: `omni/360.webp`

**Section: The consumer app**
Welcome, Lines, Wallet, Loyalty and Shop. The template every operator app starts from.
Screens: `omni/app-welcome.webp`, `omni/app-lines.webp`, `omni/app-wallet.webp`, `omni/app-loyalty.webp`, `omni/app-shop.webp`

**Section: The business portal**
A company dashboard: lines by type and status, latest bills, plan distribution, offers and deals for teams.
Screens: `omni/web-home.webp`, `omni/web-shop.webp`

**Section: What shipped**
- The B2C mobile template and the B2C and B2B web templates.
- The Control Tower back office, first designed in 2022.
- The Omniflow 360 rebrand and redesign, with the Hermes AI assistant.
- A semantic token system documented for designers and developers.
- The base behind Orange’s Max it and Zain Bahrain’s app.
Reflection: Agree on token names before drawing components. Once the names describe roles, a client’s brand becomes a setting, not a project.

### Max it, Orange MEA (2022 to 2023), page /work/max-it-orange/

- Title: Two apps and a marketplace, merged into one super app.
- Summary: Orange’s super app for self-care, Orange Money and a marketplace, built as one core product for eight markets in Africa and the Middle East.
- Card line: Self-care, Orange Money and a marketplace in one super app, one core product for eight markets.
- Role: Product designer
- Tags: Super app, Marketplace, 8 markets
- Meta: Role: Product designer: marketplace and shared flows | Team: 1 lead designer, 2 product designers, 1 art director, 1 motion designer, 1 graphic designer | Client: Orange MEA, with Keyrus | My phases: Bid, scoping and first release of the core product
- Key numbers: 8 markets on the core product | 3 products merged into one app | 2 themes, light and dark
- Hero screens: `maxit/welcome-light.webp`, `maxit/marketplace.webp`, `maxit/welcome-dark.webp`

**Section: Three experiences for one customer**
Before Max it, an Orange customer used My Orange for their line, Orange Money for payments, and My Place, a webview inside My Orange that sold value-added services. Max it brings the three into one native app.
Screens: `maxit/old-my-orange.webp`, `maxit/old-orange-money.webp`, `maxit/old-my-place.webp`

**Section: One core product, eight markets**
The team named three challenges at the start: help people discover services without drowning them, give them a reason to come back every day, and keep every journey consistent inside one app.
- Eight markets: The full app in six countries, the marketplace only in Morocco and Egypt. Each country adapts its menu.
- Slow networks: Many customers browse on connections that make heavy screens painful.
- Literacy: 33% of adults in Sub-Saharan Africa cannot read (World Bank, 2020). Actions had to be clear without reading.
- One brand, many products: Care, money and shopping had to feel like Orange, not like three teams.

**Section: Key decisions**

*Decision: A native marketplace instead of a webview*
My part of the app. The marketplace moved from a webview of value-added services to a native module: services, gift cards, events with ticketing, and telecom offers. Countries that sell phones and accessories plug their e-shop into one of its menus.
Screens: `maxit/marketplace.webp`

*Decision: Buttons that explain themselves*
Quick actions use illustrations, not just icons, so people who cannot read still know what each button does. The product team tested them first, then Orange tested the validated versions.

*Decision: Pay the merchant, don’t browse the merchants*
The scope included a directory of Orange Money partners, one page per merchant. There were too many, and the directory buried payment inside the marketplace. Orange dropped it. What people needed was to pay, and the QR scanner already sat on the Orange Money tab, one tap away.
Screens: `maxit/orange-money.webp`

*Decision: Mini-programs where the task starts*
Partner mini-programs have no tab of their own. They open from quick actions on the home, My Line or Orange Money, and run as mini apps inside Max it.

*Decision: We pitched more than the brief*
Orange asked for a super app with a marketplace. We also designed a creators space and a loyalty program across the app. Flows and screens were ready. Orange kept the core: budgets were tight, networks are often slow, and the goal was an app people open every day because it is fast and clear.

*Decision: The flows every screen depends on*
Beyond the marketplace, I designed the shared parts of the app: sign-in, profile, notifications, empty states and error states.
Screens: `maxit/profile.webp`

**Section: The app**
Welcome, Orange Money, My Line and Marketplace: the core product as first shipped.
Screens: `maxit/welcome-light.webp`, `maxit/welcome-dark.webp`, `maxit/my-line.webp`, `maxit/orange-money.webp`, `maxit/marketplace.webp`

**Section: A system that grew with the product**
I built the first atoms, molecules and organisms for the marketplace and the shared flows, on Atomic Design and Material 3, and set up the custom color palette on the Orange brand.
The library has since grown to 1,398 components, with light and dark modes and English and Arabic variants.
Screens: `maxit/ds-light-dark.webp`, `maxit/ds-scale.webp`

**Section: Where it stands**
- The core product launched first in Côte d’Ivoire and Cameroon.
- Max it runs on it in eight markets: the full app in six, the marketplace only in Morocco and Egypt.
Reflection: A super app is decided as much by what you leave out. The modules we cut kept the app fast on the networks it runs on.

### Maroc Telecom (2024), page /work/maroc-telecom/

- Title: A national operator’s website, turned into a shop.
- Summary: The new iam.ma and the MT Shop app: plans, fibre, phones and entertainment, all bought in a few taps, on the web and on mobile.
- Card line: The new iam.ma and the MT Shop app: plans, fibre, phones and entertainment, bought in a few taps.
- Role: Product designer, then design lead for the rebrand
- Tags: E-commerce, Web and app, Rebrand
- Meta: Role: Product designer for the bid, scoping and final design. Design lead for the rebrand | Team: Lead designer, product designer, art director, graphic designer. Rebrand: me and one product designer | Client: Maroc Telecom, with Keyrus, Liferay and Casanet | Platforms: Responsive web, iOS and Android
- Key numbers: 6 scoping workshops in one week | 20+ client stakeholders in the room | 4 weeks to rebrand the website and the app | 8 color variables replacing scattered values
- Hero screens: `mt/home.webp`

**Section: A website that informed but did not sell**
Maroc Telecom wanted its digital channels to win and keep customers in a crowded market. The old iam.ma described offers. Buying happened somewhere else.
The brief: rebuild iam.ma for every audience (individuals, professionals, businesses and the group), mobile first, merged with the online shop, and launch a new shopping app.
Screens: `mt/home-old.webp`

**Section: One week, six workshops, twenty people**
In February 2024 we ran a week of scoping workshops with Maroc Telecom’s digital, marketing, offers, roaming, business, e-shop and IT teams. The design changed because of them.
- One banner, fully clickable: instead of three visuals competing for attention.
- Price first on every offer card: the plan type named, the description moved to the detail page, the promo tag easier to see.
- Phones show both prices: the monthly “from” amount and the cash price, with “Add to cart” on the card.
- Quick actions in one row: scrolling sideways on mobile.
- One word for bills: we kept “Facture” instead of “Paiement”, to match the customer app Mon Espace MT.
- A shorter checkout: first and last name split, ID type chosen from a list, the billing address reused for delivery.
Screens: `mt/home-blue.webp`

**Section: Key decisions**

*Decision: One offer card for everything Maroc Telecom sells*
Mobile plans, fibre, phones and entertainment share the same card logic on the web and in the app: name, price, the two or three facts that matter, one action. People compare offers without relearning the layout.
Screens: `mt/plans.webp`, `mt/catalogue.webp`

*Decision: A shop in your pocket*
MT Shop opens on search, then categories. The tab bar follows what people buy: home, wifi, plans, phones and devices. At the client’s request, the comparison tool gave way to a store locator, and buying a plan asks one question first: capped or not capped.
Screens: `mt/app-home.webp`, `mt/app-smartphones.webp`

*Decision: A new brand, four weeks before launch*
The project was finished in Maroc Telecom’s blue and orange. Just before launch, the e& group announced a new red identity for Maroc Telecom.
I came back to lead the rebrand. The design files had no variables. I rebuilt the colors as eight variables, so one black now replaces three different colors on the same card. Structure, journeys and components stayed the same. The website and the app were rebranded in four weeks, approvals included.
Screens: `mt/ds-rebrand.webp`

*Decision: Two versions, and the client chose mine*
The first request was a direct swap: blue becomes red, orange becomes black. Once applied, it was hard to read and heavy on the page. I studied how e& uses its colors on its own sites and built a second version on that logic. We showed both. Maroc Telecom chose the second one.
Screens: `mt/home.webp`

**Section: The website**
From the home to the product page: fibre, plans, phones and entertainment services, each ending on an action.
Screens: `mt/fibre.webp`, `mt/product.webp`, `mt/service.webp`

**Section: The app**
MT Shop on iOS and Android, in the new identity.
Screens: `mt/app-home.webp`, `mt/app-wifi.webp`, `mt/app-plans.webp`, `mt/app-devices.webp`, `mt/app-entertainment.webp`

**Section: A UI kit, cleaned up for the rebrand**
- 8 color variables: reds, blacks, greys and white, used by every component.
- 29 text styles: in Montserrat, on ten sizes.
- 33 component sets: buttons, forms, tags, navigation and the offer, product and content cards.
- On the app: the same Material roles kept their names and took new values: 9 of 12 changed.
Screens: `mt/ds-ui-kit.webp`

**Section: Live**
- iam.ma relaunched with individuals, professionals, businesses and the group in one site.
- MT Shop is available on the App Store and Google Play.
Reflection: A rebrand is a set of choices, not a color swap. Showing the client both versions settled the question faster than any argument.
Links: Visit iam.ma (https://www.iam.ma/), MT Shop on Google Play (https://play.google.com/store/apps/details?id=ma.maroctelecom.mtshop), MT Shop on the App Store (https://apps.apple.com/app/mt-shop/id6759094401)

### Design system data (build these in code)

**Zain Bahrain** (Colors collection: 266 variables, 3 modes, 144 change between modes; 12 size variables; 26 text styles). Show the 3 modes side by side as token tables:
| Role | Consumers | Business | High-end |
|---|---|---|---|
| Primary | #33666B | #60578D | #090A0A |
| On Primary | #FFFFFF | #FFFFFF | #FFFFFF |
| Primary Container | #B8ECF1 | #E6DEFF | #E4E2E1 |
| Secondary | #566061 | #605C6B | #5F5E5E |
| Tertiary | #00696F | #2156CA | #4C4C4C |
| Tertiary Container | #7DF4FE | #DBE1FF | #E4E2E2 |
| Surface | #F9F9F9 | #FDF8FD | #FCF8F8 |
| Surface Container | #EDEEEE | #F1ECF2 | #F1EDEC |
| On Surface | #191C1C | #1C1B1F | #1C1B1B |
| Outline | #707979 | #797580 | #747878 |
The background swirl artwork is a string variable that switches per mode. Type scale (sizes): 72, 60, 50, 41, 35, 29, 24, 22, 20, 18, 16, 14, 12. Spacing: 0, 4, 8, 12, 16, 24. Radius: 0, 4, 8, 12, 16, full.

**Maroc Telecom** rebrand, 8 colour variables. Show the change as old value to new value:
| Use | Old | New |
|---|---|---|
| Header fill, promo text | #015BC3 (no variable) | Primary Red #E00800 |
| Button fill | Color 1 #F96511 | Primary Black #191329 |
| Title text | #28313A (no variable) | Primary Black #191329 |
| Icons | #015BC3 (no variable) | Primary Black #191329 |
| Secondary text | Color 3 #7A8999 | Secondary Black #534E5F |
| Borders | Border #D0D6DB | Stroke #E8E7EA |
One black replaced three old colours.

**Max it** (team system; Louay built the first atoms, molecules and organisms and the custom palette on Material 3; the library later grew to 1,398 components). Light / Dark examples: primary #F16E00 / #FF7900, primary-container #F9F9F9 / #252525, surface #FFFFFF / #262626, on-surface #1C1B1F / #FFFFFF, tertiary #085EBD / #527EDB, success #028702 / #A5D396, error #CD3C14 / #F2B8B5.

**Omniflow** semantic tokens: named by category / property / role, for example `color/surface/brand`, on top of Material. Hover and pressed states come from state layers (0.08 / 0.12 / 0.16), not extra tokens. B2C and B2B themes, light and dark.

## 9. Assets to upload

From `public/img/`: every `*.webp` named in section 8 (use the `-full.webp` version for the lightbox when it exists). Do not use any file starting with `slide-` or `tokens-`, nor `suite-modules.webp`. CVs from `public/cv/`.

## 10. Done when

- Works at 390, 768 and 1440px with no horizontal scroll; headlines never exceed 3 lines on mobile.
- WCAG AA contrast, visible focus states (white 3px outline), keyboard access, alt text on every screen.
- All animations off with reduced motion; no layout shift on load.
- No captions under images, no slides, design systems in code, each project once on the home.
