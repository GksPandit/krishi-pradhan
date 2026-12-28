# Krishi Pradhan Bharat | About Us implementation guide

## Pehle page ko samjho

Internship project mein yeh frontend-only contribution hai. Browser mein `/about` kholo. Hero se **Explore Our Story** choose karo. Focus farmer section par jayega. Neeche timeline padho, benefits toggle karo aur gallery ka layout resize karke dekho. Is flow mein server se data fetch nahi hota. Text JSX aur local arrays mein hai.

Repo mein React 19.3.1, React Router DOM 7.18.8, Tailwind 4.3.5, Lucide React 1.96.0 aur installed Vite 8.4.6 mile. Vite config mein React aur Tailwind plugins already enabled hain. main.jsx StrictMode ke andar App render karta hai. index.css Inter aur sans-serif fallback, primary, ink, panel, canvas, accent aur baaki tokens provide karta hai. App.css present nahi hai. Public Button, Navbar, Footer aur PublicLayout zero-byte files hain. Need Bulk Supply component nahi mila. Isliye shared UI ka duplicate nahi banaya.

## PNG ko layout mein kaise convert kiya

Reference **About us.png** 2880 × 17150 hai. Desktop ko roughly 2× export maan kar 1440 CSS px baseline use kiya. Example mein 2880 / 2 = 1440. Hero ki actual export height approximately 1400 px hai, yaani 700 CSS px. White background par inset panels ~1280 px hain. Snapshot se gallery tak mint full width hai aur content ~1208 px par cap hota hai. Final CTA white space ke andar hai. PNG se mint #f2ffe9 sample kiya. Leaf green #387542, dark heading #11291c, text #465b50, radii, shadow aur spacing visual estimates hain. Screenshot ko render nahi kiya.

Text ka source PNG hai. Exact font family, Hindi typeface, font weights, line heights, icon vectors, crop coordinates, mobile/tablet frames aur interactive states Figma Inspect se chahiye. Abhi Inter plus system Hindi fallback hai. Light text aur white accordion controls ko readability ke liye dark kiya. Line wrapping aur section heights reference se differ karte hain.

## File tree aur render tree

```text
frontend/
  docs/ABOUT_PAGE_GUIDE.md                     (new)
  src/
    App.jsx                                   (modified)
    pages/public/About.jsx                    (modified)
    components/public/about/                  (new)
      AboutHero.jsx        WhoWeAre.jsx       JourneyTimeline.jsx
      MissionVision.jsx    WhyChooseUs.jsx    OurValues.jsx
      CompanySnapshot.jsx  ImageGallery.jsx   AboutCTA.jsx
      SectionHeading.jsx
    assets/about/                             (existing local photos and logo)
    assets/gallery/                           (existing six photos)
```

Requested components/about path par untracked empty **file** hai. Windows par same naam se directory nahi bana sakte. Isliye public components ke andar about directory use ki. Existing file untouched hai.

```text
StrictMode → App → BrowserRouter → Routes → Route /about → About → main
  AboutHero
  WhoWeAre
  JourneyTimeline → SectionHeading + 5 list items
  MissionVision → SectionHeading + 2 articles
  WhyChooseUs → 5 buttons + controlled panels
  OurValues → SectionHeading + 4 × ValueCard
  CompanySnapshot → SectionHeading + 6 list items
  ImageGallery → SectionHeading + 6 images
  AboutCTA
```

## File-by-file walkthrough

Har JSX file ek functional component default export karti hai. Function ka return React ko batata hai ki UI kaisa dikhna chahiye. JSX HTML jaisa dikhta hai, lekin JavaScript expression hai. Isliye class ki jagah className, event ke liye onClick, expressions ke liye braces aur images ke liye closing slash hai. Modern JSX transform ke saath har file mein React import zaroori nahi hai. Sirf WhyChooseUs ko local state aur click handler chahiye. Baaki components render ke time props ya constants padhte hain. Koi Context, Redux, effect, memoization ya API nahi hai.

### 1. src/App.jsx

```jsx
import About from "./pages/public/About";
<Route path="/about" element={<About />} />
```

1. Default import se component reference milta hai. Relative path App.jsx se start hota hai.
2. BrowserRouter current URL ko Routes tak pahunchata hai. Matching path par element render hota hai. Route hataoge toh direct /about link blank ho jayega. Existing root redirect aur /admin children untouched hain.
3. PublicLayout mein jab shared nav, banner, footer aur Outlet available hon, About ko us route ka child bana sakte ho. Abhi empty module import karne se default export error aayega. Deployment mein direct refresh ke liye host ko SPA fallback dena hoga.

### 2. pages/public/About.jsx

Nine imports nine sections ko order mein compose karte hain. Composition ka practical benefit hai ki timeline ka content badalne ke liye gallery code nahi kholna padta. Single long component mein navigation order aur local logic mix ho jaate.

```jsx
<main className="text-[#11291c] [--mint:#f2ffe9] [--leaf:#387542] [--copy:#465b50]">
  <title>About Us | Krishi Pradhan Bharat</title>
  <AboutHero />
```

1. main primary content landmark hai. CSS custom properties descendants ko inherit hoti hain. bg-(--mint) ka matlab background-color: var(--mint) hai. Parent se variable hataoge toh related backgrounds disappear honge. Shared tokens approve hone par theme mein shift kar sakte ho.
2. React 19 title metadata head mein rakhta hai. Tab mein page identify hota hai.
3. Hero full width hai. Next grid mein mx-auto horizontal centering, w-[89%] fluid width, max-w-7xl desktop cap, gap-16 default 4rem gap, md:gap-28 7rem aur lg:gap-40 10rem hain. py vertical padding hai. Nested mint wrapper snapshot aur gallery ko uninterrupted background deta hai. CTA us wrapper se bahar hai. Sabko ek container mein daalne se full-width bands shrink ho jaate.

### 3. SectionHeading.jsx

```jsx
const SectionHeading = ({ label, title, hindi, english }) => (
  <header className="mx-auto max-w-3xl text-center">
    <p>{label}</p>
    <h2>{title}</h2>
    {hindi && <p lang="hi" className="mt-4 leading-7">{hindi}</p>}
    {english && <p className="leading-relaxed text-(--copy)">{english}</p>}
  </header>
);
```

Yeh abbreviated reading example hai. Function parameter object destructuring karta hai. Props parent se aane wale read-only inputs hain. Label uppercase eyebrow hai, title h2 hai. Hindi truthy ho toh && ke right ka paragraph render hota hai. English independently optional hai. Gallery sirf label aur title bhejti hai. Condition remove karne par empty paragraphs aur extra spacing aa sakti hai. max-w-3xl line length limit karta hai, text-center content center karta hai. Alternative children slot zyada flexible hai lekin yahan consistently bilingual order chahiye.

### 4. AboutHero.jsx

1. field import JPG ko Vite-resolved URL banata hai. Production build filename hash kar sakta hai. Hardcoded src/assets path production mein unreliable hota.
2. relative nearest positioning context set karta hai. isolate local stacking context banata hai. absolute inset-0 se photo aur translucent overlay section ki chaar boundaries tak fill karte hain. -z-20 image, -z-10 overlay aur normal foreground text ka layering order hai. Isolation hataane se negative layers outer background ke peeche ja sakti hain. Parent par opacity lagane se text bhi fade ho jaata.
3. object-cover ratio preserve karke extra edges crop karta hai. object-[center_51%] crop focus set karta hai. Decorative photo ka alt empty hai. fetchPriority high hero request ko priority hint deta hai. CSS background alternative hai, par image priority control less direct hota.
4. grid place-items-center dono axes par center karta hai. min-height content badhne par grow kar sakti hai. Single h1 mein lang=hi span aur English heading hain. Leading aur tracking line spacing aur letter spacing control karte hain.
5. href="#story" native fragment navigation hai. Browser URL hash aur focus handle karta hai. JS scroll handler ki zarurat nahi. Target id miss hui toh jump fail hoga.

### 5. WhoWeAre.jsx

Farmer image aur text panel mobile par stack hote hain. lg:grid-cols-2 par equal columns bante hain. items-center shorter photo ko tall panel ke beech rakhta hai. aspect-7/6 image slot reserve karta hai. object position 33% face ko frame mein rakhti hai. loading lazy below-fold requests defer karne ka browser hint hai.

Photo wrapper relative hai. Gold card absolute bottom-3 left-2 se mobile mein image ke andar rehta hai. sm par bottom 18% aur lg par negative left inset screenshot ka overhang deta hai. shadow-lg depth deta hai. Positioning parent remove karoge toh card wrong ancestor se align ho sakta hai. Static caption zoom-heavy layouts ke liye simpler alternative hai.

Section id story anchor target hai. tabIndex -1 focus allow karta hai bina extra Tab stop ke. ShieldCheck aur SquareCheck Lucide SVGs hain. aria-hidden repeated decoration ko assistive technology se hide karta hai. features.map har unique string ko li aur key mein use karta hai. Flex row mein shrink-0 icon squeeze hone se bachata hai. Duplicate copy expected ho toh explicit id better hai.

### 6. JourneyTimeline.jsx

```jsx
{milestones.map(({ label, title, hindi, english }) => (
  <li key={label}>
    <span>{label}</span>
    <div><h3>{title}</h3><p lang="hi">{hindi}</p><p>{english}</p></div>
  </li>
))}
```

Styling aur decorative dot example se omit kiye hain. Line 1 mein array ordered records rakhta hai, object named fields group karta hai, map har object se ek JSX element return karta hai. Inner braces fields destructure karte hain. Line 2 mein key sibling identity hai. React ko insert/reorder par item match karne mein help milti hai. key DOM attribute ya child prop nahi hai. Random key remount karegi. Array index reorder hone par galat record se associate ho sakta hai. Yahan labels unique static hain. CMS aaye toh immutable record ID prefer karo. Lines 3–4 label aur dono paragraphs render karti hain. New milestone ke liye array mein object add karo. map ke curly-body callback mein return bhoologe toh output blank hoga.

ol chronology express karta hai. Mobile grid mein indicator aur stacked text ke liye auto + 1fr hain. md par 7rem label, auto dot aur remaining text ke liye 1fr hai. col-start aur row-start dot ko align rakhte hain. Sirf 2020 numeric year hai. Four remaining labels stages hain. Extra dates add nahi ki.

### 7. MissionVision.jsx

SectionHeading common intro leta hai. goals array mein Target aur Eye component references, color class strings aur bilingual copy hain. icon: Icon destructuring ke time rename hai. Uppercase Icon React ko batata hai ki variable component render karna hai. Lowercase icon ko browser tag ki tarah treat kiya jaata. Template literal color combine karta hai. Complete utility names source mein likhne se Tailwind unhe detect karta hai. md:grid-cols-2 two article cards banata hai. p-6 se sm:p-10 spacing badhti hai. Separate hardcoded articles possible the, lekin map se layout duplicate nahi hota.

### 8. WhyChooseUs.jsx

PNG mein first row par minus aur baaki par plus hai. Isliye single-open accordion choose kiya. Leaf, ChartColumn, Truck, ShieldCheck aur Network item symbols hain. Plus aur Minus current action dikhate hain. Icons decorative hain. Photo second column mein hai. lg:grid-cols-[1.1fr_1fr] list ko thodi extra width deta hai. Flex button title, icon aur ml-auto indicator align karta hai.

```jsx
const [openId, setOpenId] = useState(benefits[0].id);
```

1. useState hook component ko renders ke beech value yaad rakhne deta hai. Hook top level par hai taaki React ka call order stable rahe. Array destructuring se value aur setter milte hain. Initial value quality hai. Ordinary local variable change karne se render schedule nahi hoga.
2. Each map iteration mein `const expanded = openId === id` current record compare karta hai. Equal ho toh true. Derived boolean ko another state mein store karna inconsistent results de sakta hai.
3. `const Indicator = expanded ? Minus : Plus` ternary right SVG select karta hai. Component reference JSX mein render hota hai.

```jsx
<button
  type="button"
  aria-expanded={expanded}
  aria-controls={`benefit-${id}`}
  onClick={() => setOpenId(expanded ? null : id)}
>
  {title}
</button>
<p id={`benefit-${id}`} hidden={!expanded}>
  {description ?? "Details pending."}
</p>
```

4. Native button keyboard activation handle karta hai. type button future form submit avoid karta hai. focus-visible outline keyboard users ko current control dikhati hai.
5. aria-expanded open state batata hai. aria-controls aur matching id button ko panel se associate karte hain. Prefix se ids readable hain. Multiple accordion instances aayein toh useId se prefix unique karna.
6. Arrow function handler pass hota hai. Render ke time setter call karoge toh render loop ho sakta hai. Click par open item ko null se close karte hain. Dusra item apna id set karta hai. React component re-render karta hai aur changed DOM update karta hai. Event parent page state ko touch nahi karta.
7. hidden={!expanded} collapsed content ko layout aur accessibility tree se hataata hai, panel id DOM mein rehti hai. Nullish coalescing missing description ke liye explicit placeholder dikhata hai. Sirf first description PNG mein visible thi. Agar multiple open allow karna ho toh ids ka collection ya native details/summary use kar sakte ho.

### 9. OurValues.jsx

```jsx
{values.map((value) => <ValueCard key={value.title} {...value} />)}
```

values mein Integrity, Quality, Sustainability aur Partnership objects hain. Spread shorthand title, hindi aur english individual props pass karta hai. ValueCard destructure karke li, h3 aur do p render karta hai. Pure component same input par same layout deta hai. Fields grow karein toh explicit props clearer honge. Card local rakha kyunki doosri screen par current reuse nahi hai. ul grid default 1, sm 2, lg 4 columns hai. Equal grid row height bilingual text ko natural wrap deti hai. Fixed card height Hindi clip kar sakti hai.

### 10. CompanySnapshot.jsx

SectionHeading ke baad facts.map six cards render karta hai. Award first two cards mein repeat hota hai. Users, TrendingUp, Layers aur Shield next four mein hain. title unique key hai, detail subtitle hai. green true hone par green icon chip aata hai. Missing green undefined hota hai, isliye ternary beige choose karta hai. Array position par color depend nahi karta. sm:grid-cols-2 aur lg:grid-cols-3 layout control karte hain. Flex row icon aur text ko center align karti hai. border-black/10, shadow-sm aur rounded-2xl subtle outline, depth aur corners dete hain. Definition list alternative hai agar future data proper label/value metrics ho.

### 11. ImageGallery.jsx

```jsx
{photos.map(({ src, alt, layout = "md:col-span-2" }) => (
  <img key={src} src={src} alt={alt} loading="lazy"
    className={`aspect-8/5 w-full rounded-2xl object-cover ${layout}`} />
))}
```

1. Six local imports farmer, vegetables, makhana, cattle, honey aur grains ko URL dete hain. Object destructuring default tab use hota hai jab layout missing ho. Unique src is data ke liye key hai. Same photo repeat karoge toh independent id do.
2. alt visible subject describe karta hai. Browser lazy loading kab request bhejni hai decide karta hai. Photo load fail ho toh alt context deta hai.
3. md:grid-cols-6 creates six tracks. First three 2+2+2, next two 3+3 aur grains 6 tracks lete hain. Isse 3–2–1 rows milti hain. Mobile par spans active nahi hain. Grid remove karoge toh span classes ka effect nahi rahega. Nested row containers bhi possible hain lekin extra markup lagta.
4. aspect-8/5 means width / height = 1.6. Second row md:aspect-21/10 aur wide row md:aspect-22/5 hain. object-cover frame fill karta hai. contain complete photo dikha sakta hai par blank bands aa sakte hain. Crops ko alag devices par review karna zaroori hai.

### 12. AboutCTA.jsx

email constant PNG footer se aaya hai. href={email} default mail client kholta hai. Second href template literal mein ?subject=Request%20a%20Quote add karta hai. %20 space encode karta hai. Email automatically send nahi hota. Native link sahi hai kyunki destination external protocol hai. React Router Link approved internal paths ke liye useful hoga jab Contact aur quote pages live hon. Fake paths se users blank screen par pahunchte.

Flex default flex-col se small screens par buttons stack hain. sm:flex-row larger widths par side by side hai. justify-center main axis center karta hai. Gap controls ke beech space hai. Rounded-full pills, white solid primary aur border-2 secondary visual priority set karte hain. Visible focus outline aur generous padding keyboard aur touch support dete hain.

### 13. docs/ABOUT_PAGE_GUIDE.md

Yeh handoff aur revision notes hain. Build is Markdown ko import nahi karta. Is file mein props, hooks, events ya runtime logic nahi hain. Copy aur routes approve hone par limitations aur tests bhi update karo.

## Responsive strategy aur QA

Tailwind prefixes min-width hain. Base styles 320, 375, 425 par apply hote hain. sm 640, md 768, lg 1024 aur xl 1280 CSS px ke default equivalents hain. 1440 aur 1920 par max-width aur mx-auto long lines limit karte hain. Grid rows aur columns ke liye useful hai. Flex single direction mein controls, features aur chips align karne ke liye useful hai. Flex wrap se exact gallery rows maintain karna harder hota.

Frontend directory se commands chalao. Existing Vite already running ho toh same localhost URL kholo.

```sh
npm run dev
npm run lint
npx --no-install eslint src/App.jsx src/pages/public/About.jsx src/components/public/about
npm run build
npm run preview
git status -sb
```

- Build passed. Scoped ESLint passed. Full lint before aur after mein same AdminLayout.jsx line 14 react-hooks/set-state-in-effect error hai. Admin change scope mein nahi hai.
- Chrome production preview 900px height par 320, 375, 425, 768, 1024, 1280, 1440, 1920 widths test kiye. Nine sections aur nine photos load hue. Horizontal overflow detect nahi hua. Gallery first three widths par stacked, 768+ par 3–2–1. Initial hot dev server mein kuch generated utilities stale the. New components rescan aur dev recheck mein desktop rows correct mile. Stale CSS aaye toh Vite restart karo.
- Hero fragment aur focus, mailto targets, second panel Enter open aur Space close, third panel click check kiya. Browser test mein React warning nahi dikhi. Mail app launch ya delivery, Safari, Firefox, physical phones, screen reader aur exhaustive accessibility audit verify nahi hue.
- 1440 screenshot ko reference se visually compare kiya. Hero crop aur mobile floating card adjust kiye. 320 screenshot bhi inspect kiya. Example difference mein desktop hero around 730px vs design estimate 700px hai. Fonts, spacing, responsive crops aur shared chrome differ karte hain. Pixel-perfect claim nahi hai.

### Manual verification checklist

- [ ] /about direct load aur refresh karo. Root redirect aur /admin smoke-test karo.
- [ ] DevTools mein eight widths par hero title, Hindi matras, farmer face, card edges, timeline aur final button wrapping check karo.
- [ ] Tab aur Shift+Tab se focus follow karo. Story link, five rows, Enter/Space, all collapsed aur alternate item open test karo.
- [ ] Screen reader mein language switching, single h1, heading order, alt aur expanded state check karo. 200% zoom par bhi test karo.
- [ ] Network mein 404 aur console warnings check karo. Gallery counts aur crops PNG se compare karo.
- [ ] Configured mail client mein recipient aur quote subject verify karo. Test email send karna zaroori nahi hai.

### Release se pehle team ko kya chahiye

1. EST. 2026 aur 2020 incorporation dono PNG mein hain. Correct meaning confirm karo. 100% statements aur Hindi text ko content owner se approve karao.
2. Mission ka trailing “हम कृषि” aur “We bridge the gap between agrarian” incomplete tha. Sirf complete sentences rakhe hain. Four hidden answers ki approved copy benefits objects mein description field se add karo. “Details pending.” public launch se pehle replace karo.
3. Navbar, Need Bulk Supply aur Footer owners se shared layout integration lo. Existing logo unke liye available hai. Contact aur quote routes confirm karo. PublicLayout mein main landmark ho toh nested main avoid karo.
4. Images roughly 43.2 MB total hain. Originals preserve kiye hain. Future mein approved WebP/AVIF sizes, srcSet aur sizes se mobile transfers reduce karo. Lazy loading file compress nahi karti.
5. Photos untracked the. Git review mein nine referenced images include karna, warna teammate ka build break hoga. Unrelated lockfile, empty placeholders aur logo blindly stage mat karo. Suggested commit `feat(about): build responsive bilingual About page and document integration`.

## Interview practice | 20 questions with answers

1. **About ko nine components mein kyun split kiya?** Har section ek distinct layout aur content responsibility own karta hai. About.jsx order readable rakhta hai aur accordion edit ka scope limited rehta hai.
2. **Component reuse ka concrete example?** SectionHeading ko five sections use karte hain. Gallery optional paragraphs omit karti hai. ValueCard four objects ka common markup hai.
3. **Props aur state mein difference?** Props parent inputs hain jaise heading title. State component memory hai jaise currently open benefit id. Child props mutate nahi karta.
4. **Sirf ek useState kyun?** One-open-at-a-time UI ke liye id ya null enough hai. Five independent booleans se multiple panels accidentally open ho sakte hain.
5. **Click ke baad kya hota hai?** Setter next render schedule karta hai. React expanded flags calculate karta hai, phir affected indicator, aria-expanded aur hidden attributes update karta hai.
6. **map ka kya benefit hai?** Array records same JSX structure se transform hote hain. Sixth milestone add karne ke liye markup repeat nahi karna padega.
7. **Stable key kyun chahiye?** React siblings ko renders ke beech match karta hai. Benefits ki id stable hai. Reordering ke case mein index misleading ho sakta hai.
8. **Destructuring aur spread kahan hain?** icon: Icon property rename karta hai. ValueCard spread se value object ke fields props bante hain. useState result array destructuring se read hota hai.
9. **Conditional rendering ka example?** Hindi prop available ho tabhi paragraph render hota hai. Accordion mein panel mounted rehta hai aur hidden toggle hota hai. Dono ka DOM behavior different hai.
10. **Mobile-first kaise implement kiya?** Base pe single column, phir width available hone par sm, md aur lg se columns add kiye. Desktop sizing ko mobile par force nahi kiya.
11. **Grid aur Flexbox selection kaise kiya?** Gallery mein two-dimensional alignment ke liye Grid. Button ke icon, text aur indicator ke liye Flexbox.
12. **3–2–1 gallery ka math kya hai?** Six tracks 3 aur 2 dono se divisible hain. Spans 2, 3 aur 6 se required rows banti hain.
13. **Tailwind dynamic classes mein risk kya hai?** Runtime par partial names join karoge toh scanner utility miss kar sakta hai. Maine complete class strings records mein rakhi aur production CSS verify ki.
14. **Figma se code ka process kya tha?** Desktop PNG scale estimate kiya, mint sample kiya, local photos identify kiye, repeating layouts extract kiye aur Chrome screenshots ke basis par crop adjust ki.
15. **Overlay text ko transparent kyun nahi karta?** Translucent background independent absolute layer hai. Text uske upar normal stacking mein hai.
16. **Accordion accessible kaise hai?** Native buttons Enter aur Space handle karte hain. aria-expanded state expose karta hai. aria-controls panel identify karta hai. Visible outline keyboard navigation mein help karti hai.
17. **Bilingual accessibility mein kya important hai?** Hindi text ko lang=hi mila hai. Relative line heights aur flexible containers matras aur wrapping ko room dete hain. Actual screen reader verification pending hai.
18. **Performance bottleneck kya hai?** Large source images. Hero prioritized hai aur secondary images lazy hain. Next step responsive compressed assets aur network measurement hoga.
19. **Integration challenge ko kaise handle kiya?** Public routes absent the. Sirf /about add kiya, shared sections duplicate nahi kiye, mailto fallback use kiya aur missing dependencies document ki.
20. **Git collaboration kaise maintain ki?** Pehle status aur baseline lint check kiya. Existing lockfile aur untracked placeholders preserve kiye. Scoped lint aur build run kiye. Commit se pehle exact source aur image paths review karunga.

## 60-second contribution pitch

“On our five-person Krishi Pradhan project, I worked on the bilingual About Us page. I translated the desktop design into nine React sections using JavaScript and Tailwind CSS. I reused a heading component, rendered milestones and cards from arrays, and built a keyboard-accessible accordion with one piece of local state. For the gallery, I used a six-column grid to create rows of three, two and one image, then stacked the photos on phones. I added the About route without changing the existing admin flow. I checked eight viewport widths in Chrome, compared screenshots with the design, and verified the production build and scoped lint. I also documented what still needs team input, including shared navigation and footer integration, missing accordion copy, and conflicting dates in the supplied design.”
