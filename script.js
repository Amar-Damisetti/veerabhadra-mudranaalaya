// ==========================================
// 1. SHOP CONFIGURATION
// ==========================================
const SHOP_CONFIG = {
  shopName: "VEERABHADRA MUDRANAALAYA",
  whatsappNumber: "918332929932", // Replace with real 91 + 10-digit WhatsApp number
  phoneDisplay: "+91 8332929932",
  address: "Majestic street, Kakinada, Andhra Pradesh",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=VEERABHADRA+MUDRANAALAYA+Kakinada",
  scriptUrl: "https://script.google.com/macros/s/AKfycby4KCGp4FbJa0-CWeGgd1PTOMz85_LaGDsAbEMAwuBe4qjAejy6jTDhekL-PGnwqYVH/exec"
};

// ==========================================
// 2. ENGLISH & TELUGU TRANSLATIONS
// ==========================================
let currentLang = "en";

const I18N = {
  en: {
    navServices: "Services",
    navWork: "Our Work",
    navCalc: "Flex Calculator",
    navContact: "Contact",
    btnCall: "Call Now",
    heroBadge: "Fast Turnaround & Custom Designs",
    heroTitle: "Creative Print & Graphic Designs for Every Occasion",
    heroSubtitle: "From traditional & modern Marriage Cards to business Bill Books, eye-catching Flex Banners, and custom branding—inspect full design details and message us directly on WhatsApp to start your order.",
    heroBrowseBtn: "Browse Designs & Details",
    heroWaBtn: "Chat on WhatsApp",
    hl1: "Custom Layouts",
    hl2: "Print-Ready Quality",
    hl3: "Quick Revisions",
    cardMostReq: "Most Requested",
    cardWedTitle: "Wedding & Event Cards",
    cardWedDesc: "Traditional, royal & digital invitation designs tailored to your ceremony.",
    cardBillTitle: "Bill Books & Forms",
    cardFlexTitle: "Flex & Hoardings",
    srvSub: "WHAT WE DESIGN",
    srvHeading: "Complete Graphic & Printing Design Solutions",
    srvDesc: "Select any service below to request a quote or share your details directly on WhatsApp.",
    enquireWa: "Enquire on WhatsApp",
    s1Title: "Marriage & Invitation Cards",
    s1Desc: "Custom Hindu, Muslim, Christian & modern wedding cards, engagement invites, and housewarming cards.",
    s2Title: "Bill Books & Receipt Pads",
    s2Desc: "GST invoices, cash memos, delivery challans, letterheads, and multi-copy carbonless bill book layouts.",
    s3Title: "Flex, Banners & Hoardings",
    s3Desc: "Shop name boards, political & event banners, birthday flex designs, vinyl stickers, and backdrop prints.",
    s4Title: "Visiting Cards & Brochures",
    s4Desc: "Single/double-sided business cards, pamphlets, flyers, restaurant menus, and tri-fold brochures.",
    s5Title: "Product Labels & Packaging",
    s5Desc: "Custom sticker labels, box packaging designs, pouch graphics, and barcode-ready layouts for local brands.",
    s6Title: "Logos & Social Media Posts",
    s6Desc: "Brand identity logos, festival greeting posters, WhatsApp status ads, and promotional flyers.",
    wrkSub: "OUR WORK SAMPLES",
    wrkHeading: "Browse Design Samples & Specifications",
    wrkDesc: "Search by card code or keyword, or tap any sample below to inspect full dimensions and material details.",
    searchPlaceholder: "Search by code (WC-101) or keyword (GST, 10x4, Hindu, Card)...",
    fltAll: "All Works",
    fltWed: "Marriage Cards",
    fltBill: "Bill Books",
    fltFlex: "Flex & Banners",
    fltBrand: "Visiting Cards & Logos",
    viewDetailsBtn: "View Full Details",
    noResults: "No matching designs found. Try another keyword or tap Chat on WhatsApp for custom work!",
    calcBadge: "Instant Flex & Banner Tool",
    calcTitle: "Flex / Banner Size & Sq. Ft. Calculator",
    calcDesc: "Enter your required banner width and height in feet to calculate total square feet and send exact dimensions on WhatsApp.",
    calcWidth: "Width (in Feet)",
    calcHeight: "Height (in Feet)",
    calcMat: "Flex Material Type",
    calcQty: "Quantity (Banners)",
    calcTotalLabel: "Total Area:",
    calcSendBtn: "Send Size Quote on WhatsApp",
    prcSub: "SIMPLE PROCESS",
    prcHeading: "How to Order Your Design",
    st1Title: "Inspect Sample Details",
    st1Desc: "Open any sample card to check available sizes, paper/material quality, and delivery time.",
    st2Title: "Chat on WhatsApp",
    st2Desc: "Tap enquire inside the sample details or call us directly to send your text, photos, or shop name.",
    st3Title: "Preview & Finalize",
    st3Desc: "We share a draft preview on WhatsApp for your approval before finalizing the print-ready design.",
    cntSub: "GET IN TOUCH",
    cntHeading: "Ready to Start Your Design?",
    cntDesc: "Reach out directly via WhatsApp or phone call, or fill out the quick requirement box to send a formatted message in one click.",
    infoWa: "WhatsApp Chat",
    infoCall: "Direct Phone Call",
    infoLoc: "Shop Location",
    infoHrs: "Working Hours",
    btnDirections: "Get Shop Directions",
    refTitle: "Have a Sample Card or Rough Sketch?",
    refDesc: "Take a photo of your existing bill book, wedding card sample, or handwritten text and send it directly to us on WhatsApp.",
    refBtn: "Send Reference Photo on WhatsApp",
    frmTitle: "Quick WhatsApp Enquiry",
    frmName: "Your Name",
    frmType: "Design Type",
    frmDetails: "Size / Quantity / Details",
    frmSubmit: "Send Details on WhatsApp",
    floatChat: "Chat Now",
    statWed: "Weddings & Events Printed",
    statBiz: "Business Bill Books & Flex",
    statFast: "Urgent Flex & Card Delivery",
    btnDirections: "Open Shop Directions in Google Maps",
    viewDesigns: "View Designs",
    enquireShort: "WhatsApp",
    fltAll: "All Folders",
    fltLabels: "Labels & Packaging",
    fltLogos: "Logos & Posters",
    showAllFolders: "Show All Folders",
  },
  te: {
    navServices: "సేవలు",
    navWork: "మా డిజైన్లు",
    navCalc: "ఫ్లెక్స్ లెక్క",
    navContact: "సంప్రదించండి",
    btnCall: "కాల్ చేయండి",
    heroBadge: "వేగవంతమైన డెలివరీ & కస్టమ్ డిజైన్లు",
    heroTitle: "ప్రతి శుభకార్యానికి మరియు వ్యాపారానికి ఆకర్షణీయమైన ప్రింటింగ్ డిజైన్లు",
    heroSubtitle: "సంప్రదాయ వివాహ శుభలేఖలు (Marriage Cards), వ్యాపార బిల్ బుక్స్, ఫ్లెక్స్ బ్యానర్లు మరియు విజిటింగ్ కార్డుల పూర్తి వివరాలు చూసి నేరుగా WhatsApp లో ఆర్డర్ చేయండి.",
    heroBrowseBtn: "డిజైన్లు & వివరాలు చూడండి",
    heroWaBtn: "WhatsApp లో చాట్ చేయండి",
    hl1: "కస్టమ్ లేఅవుట్లు",
    hl2: "అత్యుత్తమ ప్రింట్ క్వాలిటీ",
    hl3: "త్వరిత మార్పులు",
    cardMostReq: "ఎక్కువగా కోరేవి",
    cardWedTitle: "వివాహ & శుభకార్య కార్డులు",
    cardWedDesc: "మీ వేడుకకు తగినట్లుగా సంప్రదాయ, రాయల్ మరియు డిజిటల్ ఆహ్వాన పత్రికలు.",
    cardBillTitle: "బిల్ బుక్స్ & రసీదులు",
    cardFlexTitle: "ఫ్లెక్స్ & హోర్డింగ్స్",
    srvSub: "మేము చేసే డిజైన్లు",
    srvHeading: "సంపూర్ణ గ్రాఫిక్ & ప్రింటింగ్ సేవలు",
    srvDesc: "ధర మరియు వివరాల కోసం కింది సేవలపై క్లిక్ చేసి WhatsApp లో మెసేజ్ చేయండి.",
    enquireWa: "WhatsApp లో అడగండి",
    s1Title: "వివాహ శుభలేఖలు & ఆహ్వాన కార్డులు",
    s1Desc: "హిందూ, ముస్లిం, క్రిస్టియన్ పెళ్లి కార్డులు, నిశ్చితార్థం మరియు గృహప్రవేశ ఆహ్వాన పత్రికలు.",
    s2Title: "బిల్ బుక్స్ & రసీదు పుస్తకాలు",
    s2Desc: "GST ఇన్వాయిస్‌లు, క్యాష్ మెమోలు, డెలివరీ చలాన్లు, లెటర్‌హెడ్స్ మరియు కార్బన్‌లెస్ బిల్ బుక్స్.",
    s3Title: "ఫ్లెక్స్, బ్యానర్లు & షాప్ బోర్డులు",
    s3Desc: "షాప్ నేమ్ బోర్డులు, ఈవెంట్ & బర్త్‌డే ఫ్లెక్స్ బ్యానర్లు, వినైల్ స్టిక్కర్లు మరియు బ్యాక్‌డ్రాప్ ప్రింట్లు.",
    s4Title: "విజిటింగ్ కార్డులు & పాంప్లెట్స్",
    s4Desc: "సింగిల్/డబుల్ సైడ్ బిజినెస్ కార్డులు, కరపత్రాలు, మెనూ కార్డులు మరియు బ్రోచర్లు.",
    s5Title: "ప్రొడక్ట్ లేబుల్స్ & ప్యాకేజింగ్",
    s5Desc: "కస్టమ్ స్టిక్కర్ లేబుల్స్, బాక్స్ ప్యాకేజింగ్ డిజైన్లు మరియు బార్‌కోడ్ లేఅవుట్లు.",
    s6Title: "లోగోలు & సోషల్ మీడియా పోస్టర్లు",
    s6Desc: "వ్యాపార లోగోలు, పండుగ శుభాకాంక్షల పోస్టర్లు మరియు WhatsApp ప్రచార డిజైన్లు.",
    wrkSub: "మా నమూనా డిజైన్లు",
    wrkHeading: "డిజైన్ నమూనాలు & పూర్తి వివరాలు",
    wrkDesc: "కార్డ్ కోడ్ లేదా పేరుతో వెతకండి, లేదా పూర్తి కొలతలు మరియు పేపర్ వివరాల కోసం కార్డ్‌పై క్లిక్ చేయండి.",
    searchPlaceholder: "కోడ్ (WC-101) లేదా పేరు (GST, 10x4, Hindu) తో వెతకండి...",
    fltAll: "అన్ని డిజైన్లు",
    fltWed: "పెళ్లి కార్డులు",
    fltBill: "బిల్ బుక్స్",
    fltFlex: "ఫ్లెక్స్ & బ్యానర్లు",
    fltBrand: "విజిటింగ్ కార్డులు",
    viewDetailsBtn: "పూర్తి వివరాలు చూడండి",
    noResults: "మీరు వెతికిన డిజైన్ కనబడలేదు. ఇతర పదాలతో వెతకండి లేదా WhatsApp లో అడగండి!",
    calcBadge: "ఫ్లెక్స్ కొలతల టూల్",
    calcTitle: "ఫ్లెక్స్ / బ్యానర్ సైజు & చదరపు అడుగుల (Sq. Ft.) క్యాలిక్యులేటర్",
    calcDesc: "మీకు కావలసిన బ్యానర్ వెడల్పు మరియు ఎత్తు (అడుగులలో) నమోదు చేసి మొత్తం Sq. Ft. వివరాలను WhatsApp కు పంపండి.",
    calcWidth: "వెడల్పు (అడుగులలో - Feet)",
    calcHeight: "ఎత్తు (అడుగులలో - Feet)",
    calcMat: "ఫ్లెక్స్ రకం",
    calcQty: "సంఖ్య (Quantity)",
    calcTotalLabel: "మొత్తం విస్తీర్ణం:",
    calcSendBtn: "ఈ కొలతల ధర WhatsApp లో అడగండి",
    prcSub: "సులభమైన విధానం",
    prcHeading: "డిజైన్ ఆర్డర్ చేయడం ఎలా?",
    st1Title: "నమూనా వివరాలు చూడండి",
    st1Desc: "ఏదైనా కార్డ్‌పై క్లిక్ చేసి సైజులు, పేపర్ క్వాలిటీ మరియు డెలివరీ సమయం తెలుసుకోండి.",
    st2Title: "WhatsApp లో వివరాలు పంపండి",
    st2Desc: "మీ పేరు, షాప్ వివరాలు లేదా ఫోటోలను నేరుగా మా WhatsApp కు పంపండి లేదా కాల్ చేయండి.",
    st3Title: "ప్రివ్యూ చూసి ఖరారు చేయండి",
    st3Desc: "ప్రింటింగ్‌కు ముందు మేము మీకు WhatsApp లో నమూనా (Proof) పంపి మీ అనుమతి తీసుకుంటాము.",
    cntSub: "సంప్రదించండి",
    cntHeading: "మీ డిజైన్ ప్రారంభించడానికి సిద్ధమా?",
    cntDesc: "నేరుగా WhatsApp లేదా ఫోన్ ద్వారా సంప్రదించండి, లేదా కింది ఫారమ్ నింపి ఒక్క క్లిక్‌తో వివరాలు పంపండి.",
    infoWa: "WhatsApp చాట్",
    infoCall: "నేరుగా ఫోన్ కాల్",
    infoLoc: "షాప్ చిరునామా",
    infoHrs: "పని వేళలు",
    btnDirections: "షాప్ లొకేషన్ (Google Maps)",
    refTitle: "మీ దగ్గర నమూనా కార్డ్ లేదా చిత్తు కాగితం ఉందా?",
    refDesc: "మీ పాత బిల్ బుక్, పెళ్లి కార్డ్ నమూనా లేదా చేతితో రాసిన వివరాలను ఫోటో తీసి నేరుగా మా WhatsApp కు పంపండి.",
    refBtn: "WhatsApp లో రిఫరెన్స్ ఫోటో పంపండి",
    frmTitle: "త్వరిత WhatsApp ఎంక్వైరీ",
    frmName: "మీ పేరు",
    frmType: "డిజైన్ రకం",
    frmDetails: "సైజు / సంఖ్య / వివరాలు",
    frmSubmit: "WhatsApp లో వివరాలు పంపండి",
    floatChat: "చాట్ చేయండి",
    statWed: "వివాహ & వేడుక కార్డులు ప్రింట్ చేయబడ్డాయి",
    statBiz: "వ్యాపార బిల్ బుక్స్ & ఫ్లెక్స్‌లు",
    statFast: "అర్జంట్ ఫ్లెక్స్ & కార్డ్ డెలివరీ",
    btnDirections: "గూగుల్ మ్యాప్స్‌లో షాప్ రూట్ చూడండి",
    viewDesigns: "డిజైన్లు చూడండి",
    enquireShort: "వాట్సాప్",
    fltAll: "అన్ని ఫోల్డర్లు",
    fltLabels: "లేబుల్స్ & ప్యాకేజింగ్",
    fltLogos: "లోగోలు & పోస్టర్లు",
    showAllFolders: "అన్ని ఫోల్డర్లు చూపించు",
  }
};

// ==========================================
// 3. DEFAULT SAMPLES (FALLBACK + ADMIN IMPORT)
// ==========================================
const DEFAULT_SAMPLES = [
  {
    code: "WC-101",
    category: "wedding",
    categoryLabel: "Marriage Card",
    categoryLabelTe: "వివాహ శుభలేఖ",
    title: "Royal Traditional Hindu Wedding Card",
    titleTe: "రాయల్ సంప్రదాయ హిందూ వివాహ శుభలేఖ",
    shortDesc: "Gold-foil style border with Ganesha motif and custom Telugu/English text.",
    shortDescTe: "వినాయకుడి బొమ్మ, గోల్డ్ బార్డర్ మరియు తెలుగు/ఇంగ్లీష్ అక్షరాలతో.",
    fullDesc: "A classic traditional marriage invitation crafted with intricate border artwork, deity motifs, and multi-insert options for Muhurtham, Reception, and Dinner details.",
    size: "9 x 6 inches (Custom sizes available)",
    material: "300 GSM Metallic / Textured Art Board",
    turnaround: "2 to 3 Working Days",
    priceInfo: "Min. 100 Cards • Custom Quote on WhatsApp",
    keywords: "hindu marriage wedding card telugu gold foil muhurtham 9x6",
    includes: [
      "Custom Telugu & English typography layout",
      "Matching envelope design included",
      "Free digital WhatsApp invitation image",
      "2 rounds of proof corrections before printing"
    ],
    icon: "fa-solid fa-envelope-open-text",
    image: "",
    inStock: true
  },
  {
    code: "WC-102",
    category: "wedding",
    categoryLabel: "Marriage Card",
    categoryLabelTe: "వివాహ శుభలేఖ",
    title: "Floral Engagement & Reception Invite",
    titleTe: "ఫ్లోరల్ నిశ్చితార్థం & రిసెప్షన్ కార్డ్",
    shortDesc: "Clean modern layout suitable for both print cards and WhatsApp e-invites.",
    shortDescTe: "ప్రింట్ కార్డులు మరియు WhatsApp డిజిటల్ ఇన్వైట్ రెండింటికీ అనుకూలం.",
    fullDesc: "Elegant floral-themed invitation suitable for engagements, weddings, and housewarming ceremonies. Available as single-leaf luxury cards or high-resolution digital invites.",
    size: "7 x 5 inches / Digital 9:16",
    material: "280 GSM Matte Ivory / Gloss Card",
    turnaround: "1 to 2 Working Days",
    priceInfo: "Print + Digital Combo Available",
    keywords: "engagement reception floral housewarming digital e-invite 7x5",
    includes: [
      "Couple names & venue QR code map integration",
      "High-resolution PDF & image for WhatsApp sharing",
      "Color theme customization to match event decor"
    ],
    icon: "fa-solid fa-heart",
    image: "",
    inStock: true
  },
  {
    code: "BB-201",
    category: "billbook",
    categoryLabel: "Bill Book",
    categoryLabelTe: "బిల్ బుక్",
    title: "GST Tax Invoice & Cash Memo Book",
    titleTe: "GST ట్యాక్స్ ఇన్వాయిస్ & క్యాష్ మెమో బుక్",
    shortDesc: "A4/A5 duplicate & triplicate bill book layout with custom shop header and GST table.",
    shortDescTe: "షాప్ పేరు, GST పట్టిక మరియు సీరియల్ నంబర్లతో A4/A5 బిల్ బుక్.",
    fullDesc: "Professionally structured GST invoice and credit/cash bill books designed for retail stores, wholesalers, hardware shops, and agencies with sequential serial numbering.",
    size: "A4 (8.5 x 11 in) or A5 (5.5 x 8.5 in)",
    material: "60 GSM Maplitho / Carbonless NCR Paper",
    turnaround: "3 to 4 Working Days",
    priceInfo: "Min. 5 Books (100 Sets per Book)",
    keywords: "gst tax invoice bill book cash memo a4 a5 duplicate triplicate",
    includes: [
      "Custom GSTIN, HSN code & tax calculation columns",
      "Red serial numbering & perforation for easy tearing",
      "1+1 (Duplicate) or 1+2 (Triplicate) copy options"
    ],
    icon: "fa-solid fa-file-invoice-dollar",
    image: "",
    inStock: true
  },
  {
    code: "BB-202",
    category: "billbook",
    categoryLabel: "Bill Book",
    categoryLabelTe: "బిల్ బుక్",
    title: "Medical / Retail Shop Receipt Pad",
    titleTe: "మెడికల్ / రిటైల్ షాప్ రసీదు పుస్తకం",
    shortDesc: "Compact numbered receipt book design with terms, signature box, and logo.",
    shortDescTe: "షాప్ లోగో, సీరియల్ నంబర్ మరియు సంతకం బాక్స్‌తో రసీదు ప్యాడ్.",
    fullDesc: "Easy-to-fill receipt books, delivery challans, and order vouchers with clean spacing, shop logo watermark, and strong binding.",
    size: "1/8 Demy / Pocket Size",
    material: "58 GSM White + Colored Copy Sheets",
    turnaround: "2 to 3 Working Days",
    priceInfo: "Min. 10 Pads • Bulk Discounts Available",
    keywords: "medical retail receipt pad voucher challan pocket book",
    includes: [
      "Custom logo & watermark placement",
      "Strong cloth-bound top or side binding",
      "Draft preview shared on WhatsApp before print"
    ],
    icon: "fa-solid fa-receipt",
    image: "",
    inStock: true
  },
  {
    code: "FL-301",
    category: "flex",
    categoryLabel: "Flex & Banner",
    categoryLabelTe: "ఫ్లెక్స్ & బ్యానర్",
    title: "Grand Shop Opening Flex & LED Board",
    titleTe: "షాప్ ఓపెనింగ్ ఫ్లెక్స్ & LED బోర్డు",
    shortDesc: "High-contrast storefront banner layout designed for clear readability from a distance.",
    shortDescTe: "దూరం నుండి కూడా స్పష్టంగా కనిపించే షాప్ బ్యానర్ మరియు హోర్డింగ్.",
    fullDesc: "Bold, weather-resistant outdoor flex banners, inauguration hoardings, and backlit glow-sign boards designed with crisp high-DPI graphics.",
    size: "Custom Feet (e.g., 10x4 ft, 12x6 ft, 20x10 ft)",
    material: "Star Flex / Normal Flex / Backlit Vinyl",
    turnaround: "Same Day / 24 Hours",
    priceInfo: "Priced per Sq. Ft. • Instant WhatsApp Quote",
    keywords: "flex banner hoarding shop board 10x4 12x6 led star vinyl",
    includes: [
      "High-resolution photo & product cutouts",
      "Eyelets / frame-ready margin finishing",
      "Telugu & English bold display fonts"
    ],
    icon: "fa-solid fa-panorama",
    image: "",
    inStock: true
  },
  {
    code: "BR-401",
    category: "branding",
    categoryLabel: "Visiting Card & Logo",
    categoryLabelTe: "విజిటింగ్ కార్డ్ & లోగో",
    title: "Double-Sided Business Visiting Card",
    titleTe: "డబుల్ సైడ్ బిజినెస్ విజిటింగ్ కార్డ్",
    shortDesc: "Clean orange & white corporate card with QR code, location icon, and services list.",
    shortDescTe: "QR కోడ్, లొకేషన్ మరియు సేవల వివరాలతో ఆకర్షణీయమైన విజిటింగ్ కార్డ్.",
    fullDesc: "Standout single or double-sided business cards with matte/gloss lamination and scannable WhatsApp or Google Maps QR codes.",
    size: "3.5 x 2 inches (Standard)",
    material: "350 GSM Art Card with Matte / Gloss Lamination",
    turnaround: "2 Working Days",
    priceInfo: "Min. 500 or 1000 Cards",
    keywords: "visiting card business card logo qr code matte gloss 350 gsm",
    includes: [
      "Front & back custom layout",
      "WhatsApp / Location QR code generation",
      "Print-ready CMYK source file"
    ],
    icon: "fa-solid fa-id-card",
    image: "",
    inStock: true
  }
];

let DESIGN_SAMPLES = [...DEFAULT_SAMPLES];
let activeSample = null;
let activeCategory = "all";
let searchQuery = "";

// ==========================================
// 4. SYNC SAMPLES FROM GOOGLE SHEETS
// ==========================================
function applyShopSettings(st) {
  if (!st || typeof st !== "object") return;
  if (st.shopName) SHOP_CONFIG.shopName = st.shopName;
  if (st.whatsappNumber) SHOP_CONFIG.whatsappNumber = String(st.whatsappNumber).replace(/\D/g, "");
  if (st.phoneDisplay) SHOP_CONFIG.phoneDisplay = st.phoneDisplay;
  if (st.address) SHOP_CONFIG.address = st.address;
  if (st.mapsUrl) SHOP_CONFIG.mapsUrl = st.mapsUrl;

  const shopNav = document.getElementById("shopNameNav");
  const shopFooter = document.getElementById("shopNameFooter");
  const waDisplay = document.getElementById("displayWaNumber");
  const callDisplay = document.getElementById("displayCallNumber");
  const addrDisplay = document.getElementById("displayAddress");
  const hrsDisplay = document.getElementById("displayWorkingHours");
  const directionsBtn = document.getElementById("shopDirectionsBtn");

  if (shopNav) shopNav.textContent = SHOP_CONFIG.shopName;
  if (shopFooter) shopFooter.textContent = SHOP_CONFIG.shopName;
  if (waDisplay) waDisplay.textContent = SHOP_CONFIG.phoneDisplay;
  if (callDisplay) callDisplay.textContent = SHOP_CONFIG.phoneDisplay;
  if (addrDisplay) addrDisplay.textContent = SHOP_CONFIG.address;
  if (hrsDisplay && st.workingHours) hrsDisplay.textContent = st.workingHours;
  if (directionsBtn) directionsBtn.setAttribute("href", SHOP_CONFIG.mapsUrl);

  document.querySelectorAll(".direct-call-btn").forEach((btn) => {
    btn.setAttribute("href", `tel:${SHOP_CONFIG.whatsappNumber}`);
  });

  const banner = document.getElementById("shopNoticeBanner");
  const bannerText = document.getElementById("shopNoticeText");
  if (banner && bannerText) {
    if (st.noticeActive && st.noticeText) {
      bannerText.textContent = st.noticeText;
      banner.style.display = "block";
    } else {
      banner.style.display = "none";
    }
  }
}

async function syncSamplesFromSheet() {
  if (!SHOP_CONFIG.scriptUrl || SHOP_CONFIG.scriptUrl.includes("PASTE_YOUR")) return;
  try {
    const res = await fetch(`${SHOP_CONFIG.scriptUrl}?action=getSamples&t=${Date.now()}`);
    const data = await res.json();
    if (data.ok) {
      if (data.settings) applyShopSettings(data.settings);
      if (Array.isArray(data.samples) && data.samples.length > 0) {
        DESIGN_SAMPLES = data.samples.filter((s) => s.inStock !== false);
        renderSamples();
      }
    }
  } catch (err) {
    console.warn("Using default samples & settings:", err);
  }
}

// ==========================================
// 5. HELPER: OPEN WHATSAPP
// ==========================================
function openWhatsApp(message) {
  const encodedMsg = encodeURIComponent(message);
  window.open(`https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodedMsg}`, "_blank");
}

// ==========================================
// 6. LANGUAGE SWITCHER LOGIC (EN <-> తెలుగు)
// ==========================================
function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];

  document.body.classList.toggle("telugu-mode", lang === "te");
  const toggleText = document.getElementById("langToggleText");
  if (toggleText) toggleText.textContent = lang === "en" ? "తెలుగు" : "English";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const searchInput = document.getElementById("sampleSearchInput");
  if (searchInput) searchInput.placeholder = dict.searchPlaceholder;

  renderSamples();
}

// ==========================================
// 7. INITIALIZE PAGE DATA & LISTENERS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const shopNav = document.getElementById("shopNameNav");
  if (!shopNav) return; // Prevents storefront scripts from running on admin.html

  const shopFooter = document.getElementById("shopNameFooter");
  const waDisplay = document.getElementById("displayWaNumber");
  const callDisplay = document.getElementById("displayCallNumber");
  const addrDisplay = document.getElementById("displayAddress");
  const yearEl = document.getElementById("year");

  shopNav.textContent = SHOP_CONFIG.shopName;
  if (shopFooter) shopFooter.textContent = SHOP_CONFIG.shopName;
  if (waDisplay) waDisplay.textContent = SHOP_CONFIG.phoneDisplay;
  if (callDisplay) callDisplay.textContent = SHOP_CONFIG.phoneDisplay;
  if (addrDisplay) addrDisplay.textContent = SHOP_CONFIG.address;
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const directionsBtn = document.getElementById("shopDirectionsBtn");
  if (directionsBtn) directionsBtn.setAttribute("href", SHOP_CONFIG.mapsUrl);

  const sendRefPhotoBtn = document.getElementById("sendRefPhotoBtn");
  if (sendRefPhotoBtn) {
    sendRefPhotoBtn.addEventListener("click", () => {
      openWhatsApp(
        `Hello *${SHOP_CONFIG.shopName}*! I am sending a reference photo / sample image for my printing design requirement.`
      );
    });
  }

  const modalRefPhotoBtn = document.getElementById("modalRefPhotoBtn");
  if (modalRefPhotoBtn) {
    modalRefPhotoBtn.addEventListener("click", () => {
      const refCode = activeSample ? ` (similar to *${activeSample.code}*)` : "";
      openWhatsApp(
        `Hello *${SHOP_CONFIG.shopName}*! I am sending my reference photo / text details${refCode} for a custom design.`
      );
    });
  }

  const langBtn = document.getElementById("langToggleBtn");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "te" : "en");
    });
  }

  document.querySelectorAll(".direct-wa-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openWhatsApp(
        `Hello *${SHOP_CONFIG.shopName}*! I visited your website and want to enquire about a design.`
      );
    });
  });

  document.querySelectorAll(".direct-call-btn").forEach((btn) => {
    btn.setAttribute("href", `tel:${SHOP_CONFIG.whatsappNumber}`);
  });

  document.querySelectorAll(".service-wa-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const serviceName = btn.getAttribute("data-service");
      openWhatsApp(
        `Hello *${SHOP_CONFIG.shopName}*! I am interested in *${serviceName}*. Please share sample designs and pricing details.`
      );
    });
  });

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  const searchInput = document.getElementById("sampleSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      if (clearSearchBtn) clearSearchBtn.style.display = searchQuery ? "grid" : "none";
      renderSamples();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.style.display = "none";
      renderSamples();
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-filter");
      renderSamples();
    });
  });

  renderSamples();
  syncSamplesFromSheet();

  // Flex Size Calculator Setup
  const widthInput = document.getElementById("flexWidth");
  const heightInput = document.getElementById("flexHeight");
  const matSelect = document.getElementById("flexMaterial");
  const qtyInput = document.getElementById("flexQty");

  function updateFlexCalculator() {
    if (!widthInput || !heightInput || !qtyInput) return;
    const w = Math.max(0, parseFloat(widthInput.value) || 0);
    const h = Math.max(0, parseFloat(heightInput.value) || 0);
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    const totalSqFt = +(w * h * qty).toFixed(2);

    const totalEl = document.getElementById("flexTotalSqft");
    const summaryEl = document.getElementById("flexDimSummary");
    if (totalEl) totalEl.textContent = `${totalSqFt} Sq. Ft.`;
    if (summaryEl) summaryEl.textContent = `(${w} ft × ${h} ft × ${qty} qty)`;
  }

  [widthInput, heightInput, qtyInput].forEach((el) => {
    if (el) el.addEventListener("input", updateFlexCalculator);
  });

  const sendCalcBtn = document.getElementById("sendFlexCalcWaBtn");
  if (sendCalcBtn) {
    sendCalcBtn.addEventListener("click", () => {
      const w = Math.max(1, parseFloat(widthInput.value) || 10);
      const h = Math.max(1, parseFloat(heightInput.value) || 4);
      const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      const mat = matSelect ? matSelect.value : "Normal Flex";
      const totalSqFt = +(w * h * qty).toFixed(2);

      openWhatsApp(
        `Hello *${SHOP_CONFIG.shopName}*! I calculated a Flex/Banner size on your website:\n\n` +
        `• *Dimensions:* ${w} ft × ${h} ft\n` +
        `• *Quantity:* ${qty}\n` +
        `• *Total Area:* ${totalSqFt} Sq. Ft.\n` +
        `• *Material:* ${mat}\n\n` +
        `Please share design & printing price details.`
      );
    });
  }

  const modal = document.getElementById("sampleModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeSampleDetails);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeSampleDetails();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSampleDetails();
  });

  const modalWaBtn = document.getElementById("modalWaBtn");
  if (modalWaBtn) {
    modalWaBtn.addEventListener("click", () => {
      if (!activeSample) return;
      openWhatsApp(
        `Hello *${SHOP_CONFIG.shopName}*! I checked the full details for sample *${activeSample.code} - ${activeSample.title}* (${activeSample.size}, ${activeSample.material}) on your website and would like to enquire.`
      );
    });
  }

  const inquiryForm = document.getElementById("inquiryForm");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("custName").value.trim();
      const type = document.getElementById("designType").value;
      const details = document.getElementById("designDetails").value.trim();

      openWhatsApp(
        `Hello *${SHOP_CONFIG.shopName}*!\n` +
        `I would like to place a design enquiry:\n\n` +
        `• *Name:* ${name}\n` +
        `• *Design Type:* ${type}\n` +
        `• *Details:* ${details}`
      );
    });
  }
});

function openCategoryFolder(categoryKey, shouldScroll = true) {
  currentFilter = categoryKey || "all";

  document.querySelectorAll("#filterBar .filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-filter") === currentFilter);
  });

  renderSamples();

  if (shouldScroll) {
    const samplesSection = document.getElementById("samples");
    if (samplesSection) {
      samplesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

// ==========================================
// 8. RENDER SAMPLES (WITH CATEGORY + LIVE SEARCH)
// ==========================================
function renderSamples() {
  const grid = document.getElementById("samplesGrid");
  if (!grid) return;
  const dict = I18N[currentLang];

  const filtered = DESIGN_SAMPLES.filter((item) => {
    const matchesCat = activeCategory === "all" || item.category === activeCategory;
    if (!matchesCat) return false;
    if (!searchQuery) return true;

    const searchableText = [
      item.code,
      item.categoryLabel,
      item.categoryLabelTe,
      item.title,
      item.titleTe,
      item.shortDesc,
      item.shortDescTe,
      item.size,
      item.material,
      item.keywords
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(searchQuery);
  });

  const folderBar = document.getElementById("activeFolderBar");
  const folderTitleEl = document.getElementById("activeFolderTitle");
  const folderCountEl = document.getElementById("activeFolderCount");
  const activeTabBtn = document.querySelector(`#filterBar .filter-btn[data-filter="${currentFilter}"]`);

  if (folderBar && folderTitleEl && folderCountEl) {
    if (currentFilter !== "all" && activeTabBtn) {
      folderBar.style.display = "flex";
      folderTitleEl.textContent = activeTabBtn.textContent;
      folderCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? "design" : "designs"}`;
    } else {
      folderBar.style.display = "none";
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results-box">${dict.noResults}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const catText = currentLang === "te" ? (item.categoryLabelTe || item.categoryLabel) : item.categoryLabel;
      const titleText = currentLang === "te" ? (item.titleTe || item.title) : item.title;
      const descText = currentLang === "te" ? (item.shortDescTe || item.shortDesc) : item.shortDesc;

      return `
      <div class="sample-card" onclick="openSampleDetails('${item.code}')">
        <div class="sample-preview">
          <span class="sample-code">${item.code}</span>
          ${
            item.image
              ? `<img src="${item.image}" alt="${titleText}" />`
              : `<i class="${item.icon || "fa-solid fa-print"}"></i><span>${dict.viewDetailsBtn}</span>`
          }
        </div>
        <div class="sample-body">
          <span class="sample-cat">${catText}</span>
          <h3>${titleText}</h3>
          <p>${descText}</p>
          <div class="sample-meta-tag">
            <i class="fa-solid fa-ruler-combined"></i> ${item.size}
          </div>
          <button type="button" class="btn btn-primary btn-full">
            <i class="fa-solid fa-eye"></i> ${dict.viewDetailsBtn}
          </button>
        </div>
      </div>
    `;
    })
    .join("");
}

function switchModalPhoto(btnEl, imgSrc) {
  const mainImg = document.getElementById("modalMainImage");
  if (mainImg) mainImg.src = imgSrc;
  document.querySelectorAll(".modal-thumb-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
}

function openSampleDetails(code) {
  const item = DESIGN_SAMPLES.find((s) => s.code === code);
  if (!item) return;

  activeSample = item;

  const imgs = Array.isArray(item.images) && item.images.length > 0
    ? item.images
    : [item.image, item.image2, item.image3].filter((u) => u && String(u).trim() !== "");

  const viewLabels = currentLang === "te"
    ? ["ముందు / కవర్", "లోపల / వెనుక", "కవర్ / వివరాలు"]
    : ["Front / Cover", "Inner / Back", "Envelope / Detail"];

  const visualBox = document.getElementById("modalVisual");
  if (visualBox) {
    if (imgs.length > 0) {
      const thumbsHtml = imgs.length > 1
        ? `<div class="modal-thumbs-row">
            ${imgs
              .map(
                (src, idx) => `
              <button type="button" class="modal-thumb-btn ${idx === 0 ? "active" : ""}" onclick="switchModalPhoto(this, '${src}')">
                <img src="${src}" alt="${viewLabels[idx] || `View ${idx + 1}`}" />
                <span>${viewLabels[idx] || `Photo ${idx + 1}`}</span>
              </button>`
              )
              .join("")}
          </div>`
        : "";

      visualBox.innerHTML = `<img id="modalMainImage" src="${imgs[0]}" alt="${item.title}" />${thumbsHtml}`;
    } else {
      visualBox.innerHTML = `<i class="${item.icon || "fa-solid fa-print"}"></i><strong>${item.code}</strong><span style="color:#52525b;font-size:0.9rem;">Sample Preview</span>`;
    }
  }

  document.getElementById("modalCategory").textContent =
    currentLang === "te" ? (item.categoryLabelTe || item.categoryLabel) : item.categoryLabel;
  document.getElementById("modalCode").textContent = item.code;
  document.getElementById("modalTitle").textContent =
    currentLang === "te" ? (item.titleTe || item.title) : item.title;
  document.getElementById("modalDesc").textContent = item.fullDesc || item.shortDesc;
  document.getElementById("modalSize").textContent = item.size;
  document.getElementById("modalMaterial").textContent = item.material;
  document.getElementById("modalTime").textContent = item.turnaround;
  document.getElementById("modalPrice").textContent = item.priceInfo;

  const incList = Array.isArray(item.includes) && item.includes.length > 0
    ? item.includes
    : ["Custom layout & proof preview on WhatsApp"];
  document.getElementById("modalIncludesList").innerHTML = incList
    .map((point) => `<li>${point}</li>`)
    .join("");

  const modal = document.getElementById("sampleModal");
  if (modal) {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

function closeSampleDetails() {
  const modal = document.getElementById("sampleModal");
  if (modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

// ==========================================
// 9. PWA INSTALL BUTTON & AUTO-UPDATE ENGINE
// ==========================================
let deferredInstallPrompt = null;
const installBtn = document.getElementById("installAppBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (installBtn) installBtn.style.display = "inline-flex";
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.style.display = "none";
  });
}

window.addEventListener("appinstalled", () => {
  if (installBtn) installBtn.style.display = "none";
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("/sw.js", {
        updateViaCache: "none"
      });
      reg.update();
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") reg.update();
      });
    } catch (err) {
      console.error("SW registration failed:", err);
    }
  });

  let isRefreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (isRefreshing) return;
    isRefreshing = true;
    window.location.reload();
  });
}

function closeSampleModal() {
  const modal = document.getElementById("sampleModal");
  if (modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", () => {
  const closeBtn = document.getElementById("closeModalBtn");
  const backdrop = document.getElementById("sampleModal");

  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeSampleModal();
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeSampleModal();
    });
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSampleModal();
});