// All landing page text. Sinhala is the primary language.
// TODO: a fluent Sinhala reader should review before approval.

export type Lang = "si" | "en";

// Fill in only with official values. Empty string = not available yet.
export const links = {
  nasio: "",
  whatsapp: "",
  website: "",
  facebook: "",
  youtube: "",
};

export const price = ""; // TODO: official price / free-access options

const si = {
  nav: {
    items: [
      { href: "#inside", label: "ඇතුළත් දේ" },
      { href: "#how", label: "භාවිත කරන ආකාරය" },
      { href: "#sample", label: "නියැදිය" },
      { href: "#faq", label: "ප්‍රශ්න" },
    ],
    cta: "දැන්ම ලියාපදිංචි වන්න",
    switchTo: "English",
    menu: "මෙනුව",
  },
  hero: {
    title: "ගෙදරදීම සන්සුන්ව ශිෂ්‍යත්වයට සූදානම් වෙමු",
    text: "Google Gemini සහ FutureGen මඟපෙන්වීම සමඟ ඔබේ දරුවාට ගැළපෙන පුහුණු ප්‍රශ්න පත්‍ර සාදන්න.",
    primary: "දැන්ම ලියාපදිංචි වන්න",
    secondary: "නියැදිය බලන්න",
    imageAlt: "FutureGen eBook එකේ රූපයක්",
  },
  problem: {
    title: "දරුවාගේ වේගයට ගැළපෙන ලෙස ගෙදරදීම පුහුණු වන්න",
    cards: [
      { problem: "පන්ති වැඩියි, දරුවා වෙහෙසට පත් වේ", solution: "දරුවාට ගැළපෙන වේගයෙන් ගෙදරදීම පුහුණු වන්න" },
      { problem: "පොත් සහ පන්ති සඳහා වියදම වැඩියි", solution: "දුරකථනයෙන්ම පුහුණු ප්‍රශ්න පත්‍ර සාදන්න" },
      { problem: "දරුවාට උදව් කරන ආකාරය නොදනී", solution: "පියවරෙන් පියවර prompt එක සහ ලකුණු දීමේ පටිපාටිය" },
      { problem: "දුර්වල විෂයයන් හඳුනා ගැනීම අපහසුයි", solution: "අපහසු මාතෘකා වැඩිපුර පුහුණු කරන්න" },
    ],
  },
  inside: {
    title: "ඔබට ලැබෙන දේ",
    chaptersTitle: "eBook සහ Master Prompt මඟපෙන්වීම: පරිච්ඡේද 6",
    resourcesTitle: "FutureGen ඉගෙනුම් සම්පත්",
    chapters: [
      "AI සහ Google Gemini හැඳින්වීම",
      "Master Prompt එක සකසා ගැනීම",
      "I පත්‍රය සෑදීම",
      "II පත්‍රය සෑදීම",
      "ලකුණු දීම සහ දුර්වලතා හඳුනා ගැනීම",
      "A4 ප්‍රශ්න පත්‍ර සකසා print කිරීම",
    ],
    resources: ["වීඩියෝ පාඩම්", "ඉගෙනුම් ද්‍රව්‍ය", "ආදර්ශ ප්‍රශ්න පත්‍ර", "ලකුණු දීමේ පටිපාටි"],
  },
  how: {
    title: "පියවර තුනයි",
    steps: ["Google Gemini විවෘත කරන්න", "Master Prompt එක paste කරන්න", "පිළිතුරු පරීක්ෂා කර print කරන්න"],
    note: "පරිගණක විද්‍යා දැනුමක් අවශ්‍ය නැහැ.",
    check: "දරුවා භාවිත කිරීමට පෙර සියලු ප්‍රශ්න සහ පිළිතුරු වැඩිහිටියෙකු පරීක්ෂා කළ යුතුය.",
  },
  sample: {
    title: "ප්‍රශ්න පත්‍රයක් පෙනෙන ආකාරය",
    tabs: ["I පත්‍රය", "II පත්‍රය", "ලකුණු දීමේ පටිපාටිය"],
    pending: "නියැදිය ළඟදීම එක් කෙරේ.", // replace with approved samples
    disclaimer: "මේවා පුහුණු ප්‍රශ්න පත්‍ර වන අතර නිල විභාග ප්‍රශ්න පත්‍ර නොවේ.",
  },
  trust: {
    title: "කොළඹ YMBA FutureGen Academy වෙතින්",
  },
  register: {
    title: "ලියාපදිංචි වන්න",
    text: "FutureGen Academy හෝ WhatsApp හරහා සම්බන්ධ වන්න.",
    nasio: "Nas.io හරහා එක්වන්න",
    whatsapp: "WhatsApp හරහා විමසන්න",
    soon: "විස්තර ළඟදීම",
  },
  faq: {
    title: "නිතර අසන ප්‍රශ්න",
    items: [
      { q: "දුරකථනයකින් කළ හැකිද?", a: "ඔව්. Smartphone එකක් හෝ පරිගණකයක් භාවිත කළ හැක." },
      { q: "Gemini නොමිලේද?", a: "නොමිලේ භාවිත කළ හැකි නමුත් සීමා ඇත." },
      { q: "සිංහලෙන් ප්‍රශ්න සෑදිය හැකිද?", a: "හැකියි, නමුත් භාෂාව සහ අක්ෂර වින්‍යාසය පරීක්ෂා කරන්න." },
      { q: "පිළිතුරු සැමවිටම නිවැරදිද?", a: "නැහැ. දරුවාට දීමට පෙර පරීක්ෂා කරන්න." },
      { q: "තාක්ෂණික දැනුම අවශ්‍යද?", a: "විශේෂ දැනුමක් අවශ්‍ය නැහැ." },
      { q: "ඉගෙනුම් ද්‍රව්‍ය ලැබෙන්නේ කෙසේද?", a: "ගෙවීම තහවුරු කළ පසු ප්‍රවේශ link ලැබේ." },
      { q: "ලියාපදිංචි වන්නේ කෙසේද?", a: "Nas.io හරහා හෝ WhatsApp පණිවිඩයක් යවා." },
    ],
  },
  footer: {
    disclaimer: "මෙය විභාග දෙපාර්තමේන්තුවට අනුබද්ධ නිෂ්පාදනයක් නොවේ.",
    rights: "© YMBA FutureGen",
  },
};

export type Content = typeof si;

// Typed as Content, so TypeScript reports any missing English text
const en: Content = {
  nav: {
    items: [
      { href: "#inside", label: "What's inside" },
      { href: "#how", label: "How it works" },
      { href: "#sample", label: "Sample" },
      { href: "#faq", label: "FAQ" },
    ],
    cta: "Get started",
    switchTo: "සිංහල",
    menu: "Menu",
  },
  hero: {
    title: "Prepare for the scholarship exam calmly at home",
    text: "Make practice papers for your child with Google Gemini and FutureGen guidance.",
    primary: "Get started",
    secondary: "See a sample paper",
    imageAlt: "FutureGen eBook mockup",
  },
  problem: {
    title: "Practise at home at your child's own pace",
    cards: [
      { problem: "Too much tuition leaves children tired", solution: "Practise at home at your child's own pace" },
      { problem: "Books and classes cost a lot", solution: "Make practice papers on your phone" },
      { problem: "Not knowing how to help", solution: "A step-by-step prompt and marking schemes" },
      { problem: "Weak subjects are hard to spot", solution: "Give more practice on difficult topics" },
    ],
  },
  inside: {
    title: "What you get",
    chaptersTitle: "eBook and Master Prompt Guide: 6 chapters",
    resourcesTitle: "FutureGen learning resources",
    chapters: [
      "Introduction to AI and Google Gemini",
      "Setting up the Master Prompt",
      "Generating Paper I",
      "Generating Paper II",
      "Marking schemes and weak areas",
      "Preparing and printing A4 papers",
    ],
    resources: ["Video lessons", "Learning resources", "Model papers", "Marking schemes"],
  },
  how: {
    title: "Three simple steps",
    steps: ["Open Google Gemini", "Paste the Master Prompt", "Check the answers and print"],
    note: "You don't need a computer science background.",
    check: "An adult should check all questions and answers before the child uses them.",
  },
  sample: {
    title: "See what a paper looks like",
    tabs: ["Paper I", "Paper II", "Marking scheme"],
    pending: "Sample coming soon.",
    disclaimer: "These are practice papers, not official examination papers.",
  },
  trust: {
    title: "From Colombo YMBA FutureGen Academy",
  },
  register: {
    title: "Register",
    text: "Join through FutureGen Academy or WhatsApp.",
    nasio: "Join on Nas.io",
    whatsapp: "Ask on WhatsApp",
    soon: "Details coming soon",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "Can I use a smartphone?", a: "Yes, a smartphone or a computer." },
      { q: "Is Gemini free?", a: "There is free use, with limits." },
      { q: "Can it write questions in Sinhala?", a: "Yes, but check the language and spelling." },
      { q: "Are the answers always right?", a: "No. Check them before giving the paper to your child." },
      { q: "Do I need technical knowledge?", a: "No special skills are needed." },
      { q: "How do I receive the materials?", a: "Access links follow payment verification." },
      { q: "How do I register?", a: "Through Nas.io, or by sending a WhatsApp message." },
    ],
  },
  footer: {
    disclaimer: "Not affiliated with the Department of Examinations.",
    rights: "© YMBA FutureGen",
  },
};

export const content: Record<Lang, Content> = { si, en };