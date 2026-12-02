/* The Block: the rest of the site. A hash router for the inner pages, which are drawn from the content below.
   Facts come only from VF's own site and blog (read 30 Sep and 2 Oct 2026), VF's site kit, and the citations verified on
   2 Oct; anything unconfirmed is left out here and listed in docs/TK.md. Noyah Cosmetics and Nios Skin Lab appear as projects;
   the site never calls them Virtual Fudge's own brands (Vemir, 19 Oct). The homepage's verses and plain lines are read from the page itself, so
   COPY.md has one home. Inner-page copy is a draft for Vemir's approval. */
(function () {
  "use strict";
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var STUDIO = {
    email: "hi@virtualfudge.com", partners: "partnerships@virtualfudge.com", careers: "careers@virtualfudge.com", press: "pr@virtualfudge.com",
    phone: "+1 646 470 9997", tel: "+16464709997",          // the studio's number, confirmed by Vemir (7 Oct)
    book: "https://calendar.app.google/aTmHkh5B71PkiYVe7",
    // Brevo's hosted sign-up page, form "Website newsletter" -> list "Website newsletter", double opt-in (made 26 Oct); "" = the email-app fallback
    newsletter: "https://20d8c190.sibforms.com/serve/MUIFAMPXWGzD5XZJWYQ6r2o8_qxZeWLL8xuiLSaAl--UQOpoSDFBJI_XBzcP_Eh1vm-eCp4WXjK9BP4VSaL8GEbwV2DipCzjE_bVSJ0F5HhboQwVVB7e-Ta7YG8a9K4L0EsAKDcyYfe44t1TfTM4PgqNvlPYXItsUDv3il1JIVt2EDQEx8VY7NymtvPkwNdrANJ2hKAJyBjwD2B0",
    address: ["315 W. 57th St, Ste 308", "New York, NY 10019"],
    about: "We are a cross-disciplinary team in New York City, with experience in coding, design, art, marketing, and sales, and a deep understanding of consumer packaged goods.",
    about2: "We live to imagine what hasn’t been imagined yet, and to design for what exists and what’s coming.",   // VF's second sentence ("for" added; TK.md)
    tagline: "Immersion that Converts",   // VF’s slogan (Vemir, 20 Oct)
    socials: [["LinkedIn", "https://www.linkedin.com/company/virtualfudge"], ["Instagram", "https://www.instagram.com/virtual_fudge/"], ["X", "https://x.com/virtual_fudge"],
              ["Threads", "https://www.threads.net/@virtual_fudge"], ["TikTok", "https://www.tiktok.com/@virtualfudge"], ["YouTube", "https://www.youtube.com/@VirtualFudge"], ["Facebook", "https://www.facebook.com/virtualfudge"]]
  };

  // Vemir's required line (the kit's CLAUDE.md): verbatim, in About, after the existing paragraph
  var REQUIRED = "We have a lot of flexibility in build structure and ability, making our bespoke digital studio more calibrated to the needs of the field.";
  // approved public language from the AWE USA 2026 press release (the kit's docs/source/drive/press-awe-2026.md); the booth's campaign title stays off
  var FOUNDER = ["The XR industry spent a decade asking when consumers would finally put on the headset. We bet on the device already in their pocket. … Utility is not a constraint. It is the whole design.", "Joshua Gordon, Founder and CEO"];   // from the AWE release; the sentence about the show to come is left out with an ellipsis now the show is past
  var AWE = [["Gortana, the Living Hologram", "Scan a printed logo and a life-size hologram walks out of it.", "#work-gortana"],
    ["Shade Match by Noyah Cosmetics", "Real-time AR lip try-on with AI shade calibration that adapts to actual skin tone and lighting.", "#work-noyah-tryon"],
    ["The Magic Mirror", "An AR mirror that toggles between a client’s current look and a treatment result in real time.", "#work-nios-mirror"],
    ["The Fudge Hunt", "An augmented wayfinding treasure hunt that turns the venue into a gamified discovery layer.", ""]];
  // from VF's own decks in Drive (Sales Deck and VF Partnerships Deck, read 7 Oct 2026)
  var TEAM = [["Joshua Gordon", "Founder and CEO", "/assets/team/josh.png"], ["Vemir Ambartsoumean", "Sales Manager", "/assets/team/vemir.png"],
              ["Evan Muchnicki", "Project Manager", "/assets/team/evan.png"]];
  var MISSION = ["At Virtual Fudge, our mission is to design immersive AR and VR experiences that look incredible and deliver real value.",
    "Based in New York City, our cross-disciplinary team blends engineering, design, AI, and storytelling to create AR solutions for today’s reality and tomorrow’s possibilities."];
  // partners described, not named (Vemir, 19 Oct)
  var PARTNERS = [["An industry association", "We are members of a worldwide organization for the immersive technology industry."],
    ["A holographic display maker", "Our partner for 3D holographic displays."], ["A charging-kiosk network", "AR activations at its phone-charging kiosks in high-footfall venues."]];
  var WAYS = [["Project-based", "From joint ideation to delivery, for a single campaign or product."], ["Collaborative co-creation", "We augment your team: you bring brand direction, we bring AR expertise."],
    ["Pilots and prototypes", "Low-risk, low-cost pilots to prove the concept and gather real metrics."], ["Ongoing partnership", "A retainer for continuous updates, analytics, and feature growth."],
    ["White-label and integrations", "Agency and partner programs for branded AR offerings."]];

  // live demos a visitor can try now, from VF's own codes in Drive (decoded and checked 7 Oct 2026):
  // the hologram opens a Zappar WebAR page; the Noyah Cosmetics code opens the App Store (the Google Play listing returns Not Found)
  var LIVE = {
    hologram: { title: "The Living Hologram", case: "gortana", qr: "/assets/try/gortana-qr.png", url: "https://qr1.be/32QNDZ", logo: true, clip: "gortana",
      text: "Scan the code, then point your phone at the Virtual Fudge logo. Our founder appears on it and speaks.", phone: "Open it on this phone" },
    shade: { title: "Shade Match by Noyah Cosmetics", case: "noyah-tryon", qr: "/assets/try/noyah-appstore-qr.png", url: "https://apps.apple.com/us/app/noyah-augmented-reality/id6446071291", clip: "tryon-face",
      text: "Scan the code to get the Noyah Cosmetics app on iPhone, then try any shade on your own face, in your own light.", phone: "Open in the App Store" }
  };
  // scan it, or watch it: the recording shows what the code opens, for anyone looking at a desktop
  function liveCard(d, withCase) {
    var c = CLIPS[d.clip];
    return '<div class="live"><figure class="clip phone live-clip"><div class="clip-frame" style="aspect-ratio:' + c[0] + " / " + c[1] + '">' + clipVideo(d.clip, d.title + ", recorded on a phone") + "</div>" + clipTag("phone") + "</figure>" +
      '<span class="try-target"><img class="try-qr" src="' + d.qr + '" width="200" height="200" alt="QR code: ' + esc(d.title) + '"></span>' +
      '<div class="live-text"><h3>' + esc(d.title) + "</h3><p>" + esc(d.text) + "</p>" +
      (d.logo ? '<div class="live-target" aria-hidden="true">' + (window.VFLogo ? window.VFLogo.svg() : "") + "</div>" : "") +
      '<p class="try-phone"><a class="link" href="' + d.url + '" target="_blank" rel="noopener">' + d.phone + NEWTAB + "</a></p>" +
      (withCase ? '<p><a class="link" href="#work-' + d.case + '">Learn more</a></p>' : "") + "</div></div>";
  }
  function liveSection(keys, heading, lead, withCase) {
    return '<section class="block-sec try"><h2>' + heading + "</h2>" + (lead ? '<p class="lead">' + lead + "</p>" : "") + '<div class="lives">' +
      keys.map(function (k) { return liveCard(LIVE[k], withCase); }).join("") + "</div></section>";
  }

  /* ---------- the real thing: VF's own recordings and photographs ----------
     Clips come from VF's project pages on virtualfudge.com and its Drive (Current Demos, Media; Media From Conferences),
     read 7 Oct 2026, trimmed to short silent loops; none is stock (the Freepik clips on VF's site stay retired). The reel is
     cut from "VF Sizzle Reel.mp4" (LED Wall Content) with only VF's own work: its licensed stock shots and the Tokyo TV
     segment are left out until Vemir confirms them (docs/TK.md). [width, height, kind] with kind phone (a screen
     recording) or cam (a camera). */
  var MEDIA = "/assets/media/";
  var CLIPS = {
    "noyah-box": [554, 1200, "phone"], "noyah-bloom": [674, 1200, "phone"], "nrf-tablet": [676, 1200, "cam"],
    "tryon-face": [552, 1200, "phone"], "tryon-app": [554, 1200, "phone"],
    "store-walk": [676, 1200, "phone"], "store-portal": [674, 1200, "phone"],
    "mirror-window": [676, 1200, "cam", "mirror"], "mirror-live": [676, 1200, "cam", "mirror"], "mirror-guest": [676, 1200, "cam", "mirror"],
    "nrf-mirror": [676, 1200, "cam", "mirror"],
    "gortana": [676, 1200, "phone"], "awe-fountain": [676, 1200, "cam"], "awe-mirror": [1280, 720, "cam"],
    "expo-booth": [676, 1200, "cam"]
  };
  var REEL = { src: MEDIA + "reel.mp4", poster: MEDIA + "reel.jpg", length: "1:44" };
  var REEL_BTN = '<button type="button" class="reel-btn" data-reel><span class="reel-play" aria-hidden="true"></span>Watch the reel<span class="reel-len">' + REEL.length + "</span></button>";
  function clipVideo(name, label) {
    return '<video muted loop playsinline preload="none" poster="' + MEDIA + name + '.jpg" data-src="' + MEDIA + name + '.mp4" aria-label="' + esc(label) + '"></video>' +
      '<button type="button" class="clip-toggle" aria-label="Pause the clip: ' + esc(label) + '"></button>';
  }
  // what a clip is, said on the clip: a phone's screen recording is the AR itself; a camera filmed it happening. A phone's tag
  // stands under the phone, over its caption: on the screen it covered the app's own top bar (the Noyah logo, 28 Oct)
  // the classes a clip's frame takes: its kind, and "mirror" for the Magic Mirror's own picture, which gets a thin screen's
  // bezel as the phones get theirs (Vemir, 29 Oct: "a minimalist little frame around it in each instance")
  function kindOf(c) { return c[2] + (c[3] ? " " + c[3] : ""); }
  function clipTag(kind) { return '<span class="clip-tag" aria-hidden="true">' + (kind === "phone" ? "AR capture" : "Filmed live") + "</span>"; }
  function clip(name, cap, link) {
    var c = CLIPS[name];
    var ph = c[2] === "phone";
    return '<figure class="clip ' + kindOf(c) + '"><div class="clip-frame" style="aspect-ratio:' + c[0] + " / " + c[1] + '">' + clipVideo(name, cap) + (ph ? "" : clipTag(c[2])) + "</div>" +
      "<figcaption>" + (ph ? clipTag("phone") : "") + esc(cap) + (link ? ' <a class="link" href="' + link[0] + '">' + esc(link[1]) + "</a>" : "") + "</figcaption></figure>";
  }
  // a row of clips: [name, caption, optional [href, label]]
  function film(items, heading, lead) {
    return '<section class="block-sec"><h2>' + heading + "</h2>" + (lead ? '<p class="lead">' + lead + "</p>" : "") + '<div class="film">' +
      items.map(function (i) { return clip(i[0], i[1], i[2]); }).join("") + "</div></section>";
  }
  // The show-floor photos' smaller copies (tools/make-photo-copies.sh, 20 Nov 2026): the package carries each photo at
  // 1300 px on its long side, and a 640 and a 960 px wide copy where it is at least 100 px narrower than that (the same
  // rule as the script), so the browser takes the smallest sharp one. A gallery draws a photo at most 300 css px wide up to
  // 600 px windows, about half the window up to 1300 and at most 650 beyond; a post's side photo is the text's width (at
  // most 640) under 1180 px and at most 400 beside it (measured from 320 to 2560 px windows).
  var GALLERY_SIZES = "(max-width: 600px) 300px, (max-width: 1300px) 52vw, 660px";
  var ASIDE_PHOTO_SIZES = "(max-width: 672px) calc(100vw - 32px), (max-width: 1179px) 640px, 400px";
  function photoSrcset(name, w, h, sizes) {
    var full = Math.round(w * Math.min(1, 1300 / Math.max(w, h)));
    var set = [640, 960].filter(function (c) { return c < full - 100; }).map(function (c) { return "/assets/events/small/" + name + "-" + c + ".jpg " + c + "w"; });
    return set.length ? '" srcset="' + set.join(", ") + ", /assets/events/" + name + ".jpg " + full + 'w" sizes="' + sizes : "";
  }
  // a justified gallery: every photo and clip keeps its own shape, each row the same height; [kind, name, w, h, words]
  function gallery(items) {
    return '<div class="gallery">' + items.map(function (i) {
      var r = (i[2] / i[3]).toFixed(4);
      return '<figure class="g' + (i[0] === "clip" ? " g-clip" : "") + '" style="--r:' + r + '">' + (i[0] === "clip" ? clipVideo(i[1], i[4])
        : '<img src="/assets/events/' + i[1] + '.jpg' + photoSrcset(i[1], i[2], i[3], GALLERY_SIZES) + '" width="' + i[2] + '" height="' + i[3] + '" alt="' + esc(i[4]) + '" loading="lazy" decoding="async">') + "</figure>";
    }).join("") + "</div>";
  }

  /* ---------- the pages, in virtualfudge.com's own words ----------
     Vemir, 15 Oct 2026: "Bring the virtualfudge.com website text onto this one, mirror it exactly, only add text (in the same
     style) for new sections." Every industry and project page below renders VF's live page section by section, in VF's order
     and VF's words (assets/vf-copy.js, built from the crawl by docs/source/build-vf-copy.py). What VF's site doesn't have (the
     footage, Try it live, the medical simulation sections, Events) is written in VF's voice. Vemir, 19 Oct: VF's sentences may be
     edited to read well and fit this site (build-vf-copy.py EDITS); the synthetic operating room is off the site. */
  var V = window.VFCopy || { industries: {}, projects: {}, cards: {} };

  // the work: VF's five projects, in the order its homepage slider shows them
  var CASES = [
    { slug: "noyah-packaging", world: 2 }, { slug: "nios-mirror", world: 1 }, { slug: "noyah-tryon", world: 1, live: "shade" },
    { slug: "noyah-store", world: 1 }, { slug: "gortana", world: 5, live: "hologram" }
  ];
  function caseBy(slug) { if (slug === "holo-card") slug = "gortana";   // the old link keeps working
    for (var i = 0; i < CASES.length; i++) if (CASES[i].slug === slug) return CASES[i]; return null; }
  function cardOf(slug) { return V.cards[slug] || { title: slug, tags: [], excerpt: "" }; }

  // the industries, by VF's names (its homepage grid and footer); seven are chapters of the block
  var IND = {
    retail: { n: 1, num: "I", name: "Retail", cases: ["noyah-tryon", "noyah-store", "nios-mirror"] },
    cpg: { n: 2, num: "II", name: "CPG", cases: ["noyah-packaging", "noyah-store"] },
    medicine: { n: 3, num: "III", name: "Healthcare", cases: [], medical: true },
    sports: { n: 4, num: "IV", name: "Sports", cases: [] },
    events: { n: 5, num: "V", name: "Marketing", cases: ["gortana", "nios-mirror"] },
    museums: { n: 6, num: "VI", name: "Museums", cases: [] },
    training: { n: 7, num: "VII", name: "Training", cases: [] },
    tourism: { name: "Tourism", world: 11, cases: [] }, gaming: { name: "Gaming", world: 13, cases: [] }, entertainment: { name: "Entertainment", world: 13, cases: [] },
    realestate: { name: "Real estate", world: 10, cases: [] }, manufacturing: { name: "Manufacturing", world: 7, cases: [] }, education: { name: "Education", world: 12, cases: [] }
  };
  var NICHE_ORDER = ["retail", "cpg", "medicine", "sports", "events", "museums", "training", "tourism", "gaming", "entertainment", "realestate", "manufacturing", "education"];
  // the Industries list: one plain line each on what AR does there (Vemir, 19 Oct: "clean up the sub titles"), and VF's
  // examples from its homepage grid in this site's sentence case (Museums and Gaming have none there)
  var SUB = {
    retail: "Try-ons and 3D products that answer “will it fit?” before anyone buys.",
    cpg: "Packaging that opens the brand’s story, the ingredients and checkout with one scan.",
    medicine: "AR guides at the bedside and on the device, and simulated patients to practice on.",
    sports: "Live stats over the field, 3D seat views and AR games for fans.",
    events: "Booth activations people stop for, play with and share.",
    museums: "Exhibits that come back to life on a visitor’s phone.",
    training: "Step-by-step AR instructions right on the equipment.",
    tourism: "City walks where the past appears around you.",
    gaming: "Quests that turn city streets and parks into the game board.",
    entertainment: "Shows and stories the audience can step into.",
    realestate: "Homes you can walk through and furnish before they’re built.",
    manufacturing: "Work instructions, quality checks and remote expert help, right on the factory floor.",
    education: "Lessons you can see in 3D, right on the desk."
  };
  var SHORT = {
    retail: ["Store virtualization", "try before you buy", "virtual fitting rooms", "3D product models", "shopping assistants"],
    cpg: ["Augmented packaging", "portals", "try-ons"], sports: ["Live data on each athlete", "game betting"],
    training: ["Immersive training", "virtual manuals"], tourism: ["AR guides", "360° navigation tours", "wayfinding"],
    entertainment: ["Filters", "games", "music shows", "theatre", "VR movies", "virtual exhibitions"],
    medicine: ["Medical equipment", "medical training", "meditation and physical therapy apps"], events: ["AR billboards", "360° promo videos", "holograms"],
    realestate: ["Virtual building models", "property tours and showrooms", "interior design"], manufacturing: ["Field-worker manuals", "equipment visualization"],
    education: ["Virtual classrooms", "tutorials", "information overlaid on real objects"]
  };
  // VF's "Also great for these industries", in the site's own order (the menu's and the Industries page's) and with VF's two
  // industries its list leaves out, Museums and Gaming, so every industry page links to all the others (20 Oct). "AR in VR
  // Collaboration" is left out (its page says "Coming soon"), and so is the page you are on.
  var ALSO = [["AR in retail", "retail"], ["AR in CPG", "cpg"], ["AR in healthcare", "medicine"], ["AR in sports", "sports"], ["AR in marketing", "events"],
    ["AR for museums", "museums"], ["AR in training", "training"], ["AR in tourism", "tourism"], ["AR gaming", "gaming"], ["AR in entertainment", "entertainment"],
    ["AR in real estate", "realestate"], ["AR in manufacturing", "manufacturing"], ["AR in education", "education"]];   // VF's link names in this site's sentence case, as its page titles ("AR in retail: Windows that win")

  // Healthcare's own depth: the medical simulation work, which VF's healthcare page doesn't cover, in VF's voice
  var MED = {
    buyersTitle: "Who calls us for medical AR\u00a0&\u00a0VR",
    buyers: [
      ["You teach clinicians.", "Sim centers, nursing programs, residencies. We build scenarios with your faculty, from your protocols: the procedure, a simulated patient who deteriorates, the emergency your unit sees once in a blue moon. Your clinicians sign off on the script before a single polygon gets built."],
      ["You train people on a device.", "Setup, steps of use and troubleshooting, written from your current IFU and labeling, with time for medical, legal and regulatory review built into the schedule. Your CAD becomes real-time 3D for headsets, tablets and browser AR. Labeling changes? The module changes with it."]],
    stepsTitle: "Backstage: how a medical module gets made",
    stepsLead: "Clinicians sign off before anything gets built in 3D, and again before it ships. Your faculty own the clinical content; we own the design, the build, and making it run on your devices.",
    steps: [["Fit call", "A straight answer, fast. If a library or a manikin would do the job better, we’ll tell you."],
      ["Clinical discovery", "Objectives, critical actions and the mistakes learners actually make, straight from your experts."],
      ["Assessment & tech plan", "How learning gets measured, and where it runs: devices, LMS, IT."],
      ["Script", "Every cue, branch and debrief question, on paper first.", "Clinical sign-off"],
      ["Prototype", "Playable early, and tested with a handful of your real learners."],
      ["Production", "3D, voice, interaction and QA, with builds you see as we go."],
      ["Deployment", "Installed on your devices, with your faculty trained to run it.", "Final build sign-off"],
      ["Updates", "Protocol or IFU changed? It goes back to a new script and a new sign-off."]],
    researchTitle: "What the research says",
    research: "It depends on what you’re teaching. A 2025 meta-analysis of 24 nursing studies found immersive VR improved knowledge, skills and problem-solving. A 2024 meta-analysis of 24 randomized trials in anatomy found VR improved knowledge scores and AR didn’t. So we pick the medium for each learning objective, and we measure it.",
    cites: [["Hsieh JY, et al. Nurse Education Today, 2025;151:106725.", "https://doi.org/10.1016/j.nedt.2025.106725", "doi:10.1016/j.nedt.2025.106725"],
            ["Salimi S, et al. Anatomical Sciences Education, 2024.", "https://doi.org/10.1002/ase.2501", "doi:10.1002/ase.2501"]]
  };

  // the blog, moved onto this site (assets/blog.js, built from blog.virtualfudge.com by docs/source/build-blog.py), newest first
  var BLOG = window.VFBlog || [];
  function postBy(slug) { for (var i = 0; i < BLOG.length; i++) if (BLOG[i].slug === slug) return BLOG[i]; return null; }
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function day(iso) { var d = iso.split("-"); return +d[2] + " " + MONTHS[+d[1] - 1] + " " + d[0]; }

  // VF's homepage, word for word: its tech stack, the problem, the answer, the development process and About Us
  var STACK = ["Web-based", "Markerless AR", "Marker-based", "ARKit", "ARCore", "App-based", "Unity", "Vuforia", "Location-based AR", "Portals"];
  var HOME = {
    hero: "We create mind-bogglingly useful, non-gimmicky AR, MR & XR experiences",
    problem: { title: "The problem: Many AR apps are quickly forgotten. Why?", items: [["Low utility:", "Cool graphics, but not useful."], ["Small field of view:", "A phone screen shows only a fraction of what the eye sees."],
      ["Yet some AR apps stick:", "Think of placing IKEA furniture in your room, or Instagram filters."]], close: "Phone-based AR works when it’s useful." },
    fly: { title: "So we design non-gimmicky AR, VR, XR, and MR applications", text: "Our apps still earn oohs and ahhs, but they focus on utility: shareability for brands (photos and social sharing), assisted decision-making (virtual try-ons), sales conversions (click-to-buy), and more." },
    process: { title: "Our development process", sub: "From the first call to the high fives.", steps: [
      ["Matchmaking", "An initial video call to see if we’re a fit. Tell us briefly what you want, and we’ll let you know if we can help."],
      ["Ideation", "Explain your mission, goals, and objectives in depth, as well as your resources (financial, databases, creative, and more)."],
      ["Business & technical analysis", "We weigh the possible solutions against your needs, then present a shiny PowerPoint that sets out the consumer-facing features and the back-end software stack."],
      ["Design", "Prototyping, 2D and 3D models, UX/UI, graphic design, 3D modeling, rigging, rendering, shading, audio, and video."],
      ["Test", "Alpha, beta, and all the other Greek letters. Implement feedback and crush the bugs."],
      ["Build", "Back-end and front-end programming, API integration, and QC."],
      ["Deploy", "Release and distribution."],
      ["Post-release work", "Tech support, metrics, API updates, high fives, and more."]] },
    projects: { title: "Example projects", text: "From the challenge to the results, one project at a time." },
    about: { title: "About us", text: "We are a New York City-based, cross-disciplinary team with experience in coding, design, art, marketing, and sales, and a deep understanding of consumer packaged goods. We live to imagine what’s yet to be imagined, designing the best solutions for both what exists and what’s to come.", btn: "Say hi" },
    agnostic: "We’re industry-agnostic: if you dream it, we can do it.",
    blog: { title: "Our blog" }
  };

  /* ---------- templates ---------- */
  var NEWTAB = '<span class="sr"> (opens in a new tab)</span>';
  var BOOK = '<a class="book" href="' + STUDIO.book + '" target="_blank" rel="noopener">Book a call' + NEWTAB + '</a>';
  // a chapter's title, read from the homepage (one home for it): "Medical Education" for #medicine
  function chTitle(id) {
    var e = document.querySelector("#h-" + id + " .ch-name"); if (!e) return "";
    var c = e.cloneNode(true), sr = c.querySelector(".sr"); if (sr) sr.remove(); return c.textContent.trim();
  }
  function hero(opts) {
    return '<section class="page-hero' + (opts.cls ? " " + opts.cls : "") + '"><div class="col">' + (opts.num ? (opts.ch ? '<p class="ch"><span class="num" aria-hidden="true">' + opts.num + '</span><span class="ch-name">' + esc(opts.ch) + "</span></p>"
      : '<p class="num" aria-hidden="true">' + opts.num + '</p>') : "") +
      '<h1 class="display" tabindex="-1">' + opts.title + "</h1>" + (opts.verse ? '<p class="verse">' + esc(opts.verse) + "</p>" : "") +
      (opts.lede ? '<p class="plain">' + opts.lede + "</p>" : "") + (opts.lede2 ? '<p class="plain">' + opts.lede2 + "</p>" : "") + '<div class="acts">' + (opts.acts || BOOK) + "</div></div></section>";
  }
  // a VF button: every one of VF's opens its "Let's talk AR!" pop-up, which is #start here; a call goes to the calendar
  function btn(b, cls) {
    if (!b || !b[0]) return "";
    if (/\bcall\b/i.test(b[0])) return '<a class="' + (cls || "book") + '" href="' + STUDIO.book + '" target="_blank" rel="noopener">' + esc(b[0]) + NEWTAB + "</a>";
    return '<a class="' + (cls || "book") + '" href="' + esc(b[1] || "#start") + '">' + esc(b[0]) + "</a>";
  }
  // a decision point (Josh, 11 Nov): VF's own button keeps its words, and the other way in stands beside it, so each one offers
  // "Get a quote" (the form) on the left and "Book a call" (the calendar) on the right; a button to another page stays alone
  var QUOTE = '<a class="book" href="#start">Get a quote</a>';
  function pair(b) {
    if (!b || !b[0]) return "";
    if (/\bcall\b/i.test(b[0])) return QUOTE + btn(b);
    return (b[1] || "#start") === "#start" ? btn(b) + BOOK : btn(b);
  }
  function paras(list, lead) { return (list || []).map(function (p, k) { return "<p" + (k || !lead ? "" : ' class="lead"') + ">" + esc(p) + "</p>"; }).join(""); }
  // a long paragraph read as a wall (Josh, 11 Nov): cut it into shorter ones at its own sentence ends, nearest the middle,
  // every word kept in its order (Vemir: same words, new layout). Only over 60 words, and each part keeps 18 or more
  // A post's paragraph holds VF's links and emphasis (html): there it is cut only outside a tag, and its words are counted
  // without the tags
  function chunk(p, html) {
    var words = function (s) { return (html ? s.replace(/<[^>]+>/g, "") : s).split(/\s+/).filter(Boolean).length; }, n = words(p);
    if (n <= 60) return [p];
    var re = html ? /[.!?][”"’)]?(?:<\/(?:em|strong|b|i)>)?\s+(?=[A-Z“"‘(0-9]|<(?:a|em|strong|b|i)\b)/g : /[.!?][”"’)]?\s+(?=[A-Z“"‘(0-9])/g, m, best = -1, bestD = 1e9;
    while ((m = re.exec(p))) {
      var cut = m.index + m[0].length, before = p.slice(0, m.index + 1), head = p.slice(0, cut);
      if (/\b(e\.g|i\.e|vs|Dr|Mr|Ms|St|U\.S|etc|No|Inc|Co|[A-Z])\.$/i.test(before)) continue;
      if (html && ((head.match(/<(?:a|em|strong|b|i|span|sup|code)\b/g) || []).length !== (head.match(/<\/(?:a|em|strong|b|i|span|sup|code)>/g) || []).length || /<[^>]*$/.test(head))) continue;
      var a = words(head);
      if (a < 18 || n - a < 18) continue;
      if (Math.abs(a - n / 2) < bestD) { bestD = Math.abs(a - n / 2); best = cut; }
    }
    if (best < 0) return [p];
    return chunk(p.slice(0, best).replace(/\s+$/, ""), html).concat(chunk(p.slice(best), html));
  }
  function parasShort(list, lead) { var out = "", k = 0; (list || []).forEach(function (p) { chunk(p).forEach(function (c) { out += "<p" + (k++ || !lead ? "" : ' class="lead"') + ">" + esc(c) + "</p>"; }); }); return out; }
  // VF's points as cards: [title, text] each, its text in short paragraphs
  function tiles(items, cls) { return '<div class="three tiles ' + cls + '">' + items.map(function (i) { return "<div><h3>" + esc(i[0]) + "</h3>" + parasShort([i[1]]) + "</div>"; }).join("") + "</div>"; }
  // VF's run-in heads ("Fewer Returns: …", "Manufacturing & Automotive: …") stay bold, as on its pages
  function runIn(p) { var m = /^([^:.]{3,40}): (.+)$/.exec(p); return m ? "<strong>" + esc(m[1]) + ":</strong> " + esc(m[2]) : esc(p); }
  function points(list) { return (list || []).map(function (p, k) { return k ? "<p>" + runIn(p) + "</p>" : chunk(p).map(function (c, j) { return "<p" + (j ? "" : ' class="lead"') + ">" + esc(c) + "</p>"; }).join(""); }).join(""); }   // a first point over 60 words in two, at its own sentence end
  function grid(items) { return '<div class="three">' + items.map(function (i) { return "<div><h3>" + esc(i[0]) + "</h3><p>" + esc(i[1]) + "</p></div>"; }).join("") + "</div>"; }
  function sec(inner, cls) { return '<section class="block-sec' + (cls ? " " + cls : "") + '">' + inner + "</section>"; }
  function faqHtml(f) {
    if (!f || !f.items || !f.items.length) return "";
    return sec("<h2>" + esc(f.title || "FAQ") + "</h2>" + (f.text ? '<p class="lead">' + esc(f.text) + "</p>" : "") +
      '<div class="faq-list">' + f.items.map(function (q) { return '<details class="qa"><summary>' + esc(q[0]) + "</summary>" + q[1].split("\n").map(function (a, k) { return k ? "<p>" + runIn(a) + "</p>" : parasShort([a]); }).join("") + "</details>"; }).join("") + "</div>");
  }
  // VF's banner under every page, said for this site: its homepage is the story of the block
  function story(s) {
    s = s || { title: "See the whole story", text: "Our homepage is one block of fudge that becomes seven industries as you scroll. Start at the top and see where it takes you.", btn: "Start the story" };
    return sec("<h2>" + esc(s.title) + '</h2><p class="lead">' + esc(s.text) + '</p><div class="acts"><a class="book" href="#top">' + esc(s.btn || "Start the story") + "</a>" + REEL_BTN + "</div>", "story");
  }
  // each case's recordings, in the order they tell it; the first is the card's picture
  var CASE_FILM = {
    "noyah-packaging": [["noyah-box", "Scan the box, and a flower blooms right over the Brooklyn Bridge."], ["noyah-bloom", "Same box, different table: the story springs out wherever you are."],
                        ["nrf-tablet", "On a tablet at our booth, NRF 2026."]],
    "noyah-tryon": [["tryon-face", "Real face, real light, real shade."], ["tryon-app", "From the product page to the try-on in one tap."]],
    "noyah-store": [["store-walk", "Step inside the Noyah Cosmetics virtual store."], ["store-portal", "The store’s portal, opened on a New York rooftop."]],
    "nios-mirror": [["mirror-window", "In the window of the Nios Skin Lab spa."], ["mirror-live", "Hair on, hair off: smooth results, live in the mirror."], ["mirror-guest", "A guest meets the Magic Mirror."]],
    "gortana": [["gortana", "A printed card, a phone, and our founder steps out to say hi."]]
  };
  var CARD_STILL = { "nios-mirror": "mirror-live" };   // the picture that says it fastest, where that isn't the first clip
  // a project's own top: its real clip, framed as AR sees it, in place of the 3D block (Josh, 11 Nov: "putting real media on
  // project from the header"). The clip and its words are the project's own (CASE_FILM)
  function heroClip(slug) {
    var f = CASE_FILM[slug]; if (!f) return "";
    var name = CARD_STILL[slug] || f[0][0], cap = f.filter(function (x) { return x[0] === name; })[0][1], k = CLIPS[name];
    return '<figure class="ar-photo hero-clip"><div class="ar-photo-in"><figure class="clip ' + kindOf(k) + '"><div class="clip-frame" style="aspect-ratio:' + k[0] + " / " + k[1] + '">' +
      clipVideo(name, cap) + "</div></figure>" + '<span class="finder-lock" aria-hidden="true"><span class="finder-scan"></span></span></div>' +
      '<figcaption class="finder-read"><span class="finder-tag"><i></i>' + (k[2] === "phone" ? "AR capture" : "Filmed live") + '</span><span class="finder-name">' + esc(cap) + "</span></figcaption></figure>";
  }
  function cards(slugs, heading, text) {
    if (!slugs.length) return "";
    return sec("<h2>" + heading + "</h2>" + (text ? '<p class="lead">' + esc(text) + "</p>" : "") + '<ul class="cards">' + slugs.map(function (s, k) {
      var c = cardOf(s), f = CASE_FILM[s], still = CARD_STILL[s] || (f && f[0][0]);
      var pic = f ? '<span class="card-media"><img src="' + MEDIA + still + '.jpg" width="' + CLIPS[still][0] + '" height="' + CLIPS[still][1] + '" alt="" loading="lazy" decoding="async">' +
        '<video muted loop playsinline preload="none" aria-hidden="true" data-card-src="' + MEDIA + still + '.mp4"></video>' + clipTag(CLIPS[still][2]) + '<span class="card-scan"></span></span>' : '<span class="card-media blank"><span>Private client</span></span>';
      return '<li style="--i:' + k + '"><a class="card" href="#work-' + s + '">' + pic + '<span class="card-who">' + esc(tagLine(c.tags)) + '</span><span class="card-title">' + esc(c.title) +
        '</span><span class="card-line">' + esc(c.excerpt) + '</span><span class="card-more">Learn more</span></a></li>'; }).join("") + "</ul>");
  }
  function closing() {
    return sec("<h2>Tell us briefly what you want, and we’ll let you know if we can help</h2><div class=\"acts\">" + '<a class="book" href="#start">Get a quote</a>' + BOOK +
      '<a class="link" href="mailto:' + STUDIO.email + '">' + STUDIO.email + "</a></div>", "closing");
  }

  // Projects (Josh, 28 Oct: "kill the box on the projects page, can make projects more animated in the same style"): no block
  // here; the projects' own footage stands in a row, and the AR frame locks onto one clip at a time, names it and plays it, as
  // the homepage's frame tracks its world. A hover or a focus moves the frame to that clip; each clip opens its project
  var FINDER = [["noyah-tryon", "tryon-face", "Noyah Cosmetics try-on"], ["noyah-packaging", "noyah-box", "Noyah Cosmetics packaging"],
                ["nios-mirror", "mirror-live", "The Magic Mirror at Nios Skin Lab"], ["noyah-store", "store-walk", "The Noyah Cosmetics virtual store"],
                ["gortana", "gortana", "Gortana, the Living Hologram"]];
  function finder() {
    return '<div class="finder"><div class="finder-row">' + FINDER.map(function (f, k) {
      var c = CLIPS[f[1]];
      // (25 Nov 2026: a clip here is a small tile, 65 px wide on a phone, and a phone fetched the full 1200 px films for it, about
      // 9.5 MB in 22 s. Where the tile is at most 300 device pixels wide it gets the 288 px copy and poster, assets/media/small.
      // The tile's width as block.css lays the row out: stacked, a fifth of the page less its gutters and gaps; side by side, 148 px at most)
      var vw = window.innerWidth, tile = window.matchMedia && matchMedia("(orientation: portrait), (max-width: 760px) and (min-height: 521px)").matches ? (vw - 2 * Math.max(16, Math.min(0.04 * vw, 64)) - 32) / 5 : Math.min(0.094 * vw, 148);
      var dir = MEDIA + (tile * (window.devicePixelRatio || 1) > 300 ? "" : "small/");
      return '<a class="finder-clip ' + kindOf(c) + '" href="#work-' + f[0] + '" data-k="' + k + '" data-name="' + esc(f[2]) + '"><video muted loop playsinline preload="none" aria-hidden="true" poster="' + dir + f[1] +
        '.jpg" data-finder-src="' + dir + f[1] + '.mp4"></video><span class="sr">' + esc(f[2]) + "</span></a>";
    }).join("") + '</div><span class="finder-lock" aria-hidden="true"><span class="finder-scan"></span></span>' +
      '<p class="finder-read" aria-hidden="true"><span class="finder-tag"><i></i>Tracking</span><span class="finder-name"></span></p></div>';
  }
  function pageWork() {
    return hero({ title: "Projects", lede: "Oohs and ahhs, with a job to do. Here’s what we’ve built, and two you can try on your phone right now.", acts: QUOTE + BOOK + REEL_BTN }).replace(/<\/section>$/, finder() + "</section>").replace('<section class="page-hero">', '<section class="page-hero has-finder">') +
      '<div class="page-body">' + cards(CASES.map(function (c) { return c.slug; }), esc(HOME.projects.title), HOME.projects.text) +
      liveSection(["hologram", "shade"], "Try it live", "Two of our builds are live right now. Point your phone at a code, or watch the recording right beside it.", true) +
      story() + closing() + "</div>";
  }

  // a project: VF's own page, section by section
  function pageCase(c) {
    var p = V.projects[c.slug], body = "";
    if (CASE_FILM[c.slug] && CASE_FILM[c.slug].length > 1) body += film(CASE_FILM[c.slug], "See it in action", "");   // one clip: it is already the hero (Vemir, 18 Nov)
    // Josh, 11 Nov: no page should read as a wall. Same words, as on About us and the industries (17 Nov evening): the
    // challenge, the solution and the result as cards under a brass AR corner on a cream band, the features as cards,
    // the results on a band, long paragraphs cut at their own sentence ends
    body += sec(headSplit(esc(p.about.title), parasShort(p.about.text, true)) + tiles(p.about.items, "answer"), "band");
    if (p.features && p.features.items.length) body += sec("<h2>" + esc(p.features.title) + '</h2><div class="three tiles feats">' + p.features.items.map(function (f) {
      var i = f.indexOf(": "); return i > 0 ? "<div><h3>" + esc(f.slice(0, i)) + "</h3>" + parasShort([f.slice(i + 2)]) + "</div>" : "<div>" + parasShort([f]) + "</div>"; }).join("") + "</div>");
    if (p.banner && p.banner.title) body += sec("<h2>" + esc(p.banner.title) + "</h2>" + paras(p.banner.text, true) + '<div class="acts">' + pair(p.banner.btn) + "</div>", "tagline");
    if (c.live) body += liveSection([c.live], "Try it live", "", false);
    if (p.results && p.results.title) {
      var rb = p.results.btn, to = /marketing/i.test(rb) ? "#for-events" : /CPG/.test(rb) ? "#for-cpg" : /retail/i.test(rb) ? "#for-retail" : "#industries";
      // the heading and lead on the left, the rest beside them as a note (17 Nov evening: three plain paragraphs before)
      var resP = parasShort(p.results.text, true), resCut = resP.indexOf("</p>") + 4;
      var resMore = resP.slice(resCut) + (p.results.statement.length && p.results.statement.every(function (t) { return t.length < 60 && t.indexOf(".") < 0; })
          ? '<ul class="plainlist points">' + p.results.statement.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : parasShort(p.results.statement));
      var resLink = rb ? '<p class="other"><a class="link" href="' + to + '">' + esc(rb) + "</a></p>" : "";
      body += sec(resMore ? '<div class="split why-head"><div><h2>' + esc(p.results.title) + "</h2>" + resP.slice(0, resCut) + '</div><div class="why-more">' + resMore + resLink + "</div></div>"
        : "<h2>" + esc(p.results.title) + "</h2>" + resP + resLink.replace(' class="other"', ""), "band");   // nothing beyond the lead: as before
    }
    if (p.tech && p.tech.items.length) body += sec("<h2>" + esc(p.tech.title) + "</h2>" + (p.tech.text ? '<p class="lead">' + esc(p.tech.text) + "</p>" : "") +
      (p.tech.preview ? "<p>" + esc(p.tech.preview) + "</p>" : "") + '<ul class="data">' + p.tech.items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>");
    // VF's order from here: its "More projects" slider (the others, in the order that page gives them), then the FAQ
    var others = p.more && p.more.order && p.more.order.length ? p.more.order
      : CASES.filter(function (o) { return o.slug !== c.slug; }).slice(0, 4).map(function (o) { return o.slug; });
    body += cards(others, (p.more && p.more.title) || "More projects", (p.more && p.more.text) || "");
    if (p.faq) body += faqHtml(p.faq);
    if (c.note) body += sec('<p class="note">' + esc(c.note) + "</p>");
    var top = hero({ title: esc(p.hero.title), lede: esc(p.hero.text), lede2: p.hero.extra ? esc(p.hero.extra) : "", acts: pair(p.hero.btn) + '<a class="link" href="#work">All projects</a>' });
    if (CASE_FILM[c.slug]) top = top.replace(/<\/section>$/, heroClip(c.slug) + "</section>").replace('<section class="page-hero">', '<section class="page-hero has-photo">');
    return top +
      '<div class="page-body about-body ind-body case-body">' + body + story(p.story && p.story.title ? p.story : null) + closing() + "</div>";
  }

  function nicheName(k) { return (IND[k] && IND[k].name) || k; }
  // the industries where VF's own work is on film
  var IND_FILM = {
    retail: [[["mirror-live", "The Magic Mirror, live: hair on, hair off.", ["#work-nios-mirror", "The project"]], ["tryon-face", "The Noyah Cosmetics try-on, on a real face.", ["#work-noyah-tryon", "The project"]],
              ["store-portal", "The Noyah Cosmetics store’s portal, on a rooftop.", ["#work-noyah-store", "The project"]]], "See our AR in action"],
    cpg: [[["noyah-box", "The Noyah Cosmetics box springs to life.", ["#work-noyah-packaging", "The project"]], ["noyah-bloom", "Same box, any table."],
           ["store-walk", "The Noyah Cosmetics virtual store.", ["#work-noyah-store", "The project"]]], "See our AR in action"],
    events: [[["nrf-mirror", "The Magic Mirror at our booth, NRF 2026."], ["awe-fountain", "Our booth at AWE USA 2026 (yes, that’s a chocolate fountain)."],
              ["gortana", "The Living Hologram, straight off a printed card.", ["#work-gortana", "The project"]]], "See our AR on the show floor"],
    // the pages with no project of VF's own: real recordings from VF's projects, early on the page, so it isn't all words (Vemir, 20 Oct)
    medicine: [[["mirror-live", "The Magic Mirror: a treatment’s result, previewed live.", ["#work-nios-mirror", "The project"]], ["gortana", "The Living Hologram: the founder, life-like, standing on a business card.", ["#work-gortana", "The project"]],
                ["nrf-tablet", "AR anchored to a real object, on a tablet.", ["#work-noyah-packaging", "The project"]]], "Recorded live from our projects", ""],
    sports: [[["store-portal", "The Noyah Cosmetics store’s portal, opened on a New York rooftop.", ["#work-noyah-store", "The project"]], ["gortana", "The Living Hologram: the founder, life-like, standing on a business card.", ["#work-gortana", "The project"]],
              ["nrf-mirror", "The Magic Mirror at our booth, NRF 2026.", ["#work-nios-mirror", "The project"]]], "Recorded live from our projects", ""],
    museums: [[["gortana", "The Living Hologram: the founder, life-like, standing on a business card.", ["#work-gortana", "The project"]], ["noyah-box", "The Noyah Cosmetics box springs to life when you scan it.", ["#work-noyah-packaging", "The project"]],
               ["store-walk", "Walking through the Noyah Cosmetics virtual store.", ["#work-noyah-store", "The project"]]], "Recorded live from our projects", ""],
    training: [[["nrf-tablet", "AR anchored to a real object, on a tablet.", ["#work-noyah-packaging", "The project"]], ["mirror-live", "A live overlay that follows the person in the mirror.", ["#work-nios-mirror", "The project"]],
                ["gortana", "The Living Hologram: the founder, life-like, standing on a business card.", ["#work-gortana", "The project"]]], "Recorded live from our projects", ""],
    tourism: [[["noyah-box", "Scan the box, and a flower blooms right over the Brooklyn Bridge.", ["#work-noyah-packaging", "The project"]], ["store-portal", "The Noyah Cosmetics store’s portal, opened on a New York rooftop.", ["#work-noyah-store", "The project"]],
               ["gortana", "The Living Hologram: the founder, life-like, standing on a business card.", ["#work-gortana", "The project"]]], "Recorded live from our projects", ""],
    gaming: [[["store-portal", "The Noyah Cosmetics store’s portal, opened on a New York rooftop.", ["#work-noyah-store", "The project"]], ["noyah-box", "The Noyah Cosmetics box springs to life when you scan it.", ["#work-noyah-packaging", "The project"]],
              ["tryon-face", "The Noyah Cosmetics try-on, tracking a real face.", ["#work-noyah-tryon", "The project"]]], "Recorded live from our projects", ""],
    entertainment: [[["gortana", "The Living Hologram: the founder, life-like, standing on a business card.", ["#work-gortana", "The project"]], ["mirror-guest", "A guest meets the Magic Mirror.", ["#work-nios-mirror", "The project"]],
                     ["awe-fountain", "Our booth at AWE USA 2026 (yes, that’s a chocolate fountain)."]], "Recorded live from our projects", ""],
    realestate: [[["store-walk", "Walking through the Noyah Cosmetics virtual store.", ["#work-noyah-store", "The project"]], ["store-portal", "The Noyah Cosmetics store’s portal, opened on a New York rooftop.", ["#work-noyah-store", "The project"]],
                  ["nrf-tablet", "AR anchored to a real object, on a tablet.", ["#work-noyah-packaging", "The project"]]], "Recorded live from our projects", ""],
    manufacturing: [[["noyah-box", "The Noyah Cosmetics box springs to life when you scan it.", ["#work-noyah-packaging", "The project"]], ["nrf-tablet", "AR anchored to a real object, on a tablet.", ["#work-noyah-packaging", "The project"]],
                     ["tryon-app", "From the product page to the try-on in one tap.", ["#work-noyah-tryon", "The project"]]], "Recorded live from our projects", ""],
    education: [[["gortana", "The Living Hologram: the founder, life-like, standing on a business card.", ["#work-gortana", "The project"]], ["store-walk", "Walking through the Noyah Cosmetics virtual store.", ["#work-noyah-store", "The project"]],
                 ["mirror-live", "A live overlay that follows the person in the mirror.", ["#work-nios-mirror", "The project"]]], "Recorded live from our projects", ""]
  };
  // a strip of real photos from the show floor partway down an industry page, where its words run longest (Vemir, 28 Oct:
  // "break up text walls"): people meeting VF's AR at its booths, captioned with the shows they were taken at
  var PLATE = {
    retail: ["awe-mirror", "nrf-demo"], cpg: ["expo-booth", "expo-team"], medicine: ["awe-scan", "nrf-talk"], sports: ["awe-crowd", "nrf-photo"],
    events: ["awe-wall", "awe-booth"], museums: ["awe-scan", "awe-mirror"], training: ["nrf-demo", "expo-front"], tourism: ["awe-booth", "nrf-talk"],
    gaming: ["awe-crowd", "awe-scan"], entertainment: ["awe-wall", "nrf-photo"], realestate: ["expo-front", "awe-booth"], manufacturing: ["expo-booth", "nrf-demo"],
    education: ["nrf-talk", "awe-crowd"]
  };
  var SHOW_SHORT = { awe: "AWE USA 2026", expo: "Expo West 2026", nrf: "NRF 2026" };
  function plate(names) {
    var found = (names || []).map(photoOf).filter(Boolean), shows = [];
    if (!found.length) return "";
    SHOWS.forEach(function (s) { if (found.some(function (f) { return f[1] === s; })) shows.push(SHOW_SHORT[s.id]); });
    return '<figure class="block-sec plate">' + gallery(found.map(function (f) { return f[0]; })) +
      "<figcaption>On the show floor at " + shows.join(" and ") + '. <a class="link" href="#shows">See the shows</a></figcaption></figure>';
  }
  // an industry: VF's page for it, in purposeful blocks (Josh, 23 Oct; Vemir, 27 Oct: "make those sections better"): why AR,
  // the challenges beside the answer, the proof, how it launches, one call to action, examples and questions
  // a section's heading on the left and its words beside it, so no paragraph sits alone under a heading with the right half
  // empty (Vemir, 18 Nov: "too much text dump")
  // with two or more paragraphs, the first goes under the heading and the rest beside it, so neither column stands empty
  // (Vemir, 18 Nov: the heading alone over a blank half looked off); the heading takes its own row, so both columns of
  // words start on the same line (Vemir, 18 Nov: "things should be on the same line")
  function headSplit(title, html) {
    var cut = html.indexOf("</p>") + 4, rest = cut > 3 ? html.slice(cut) : "";
    if (/<p[\s>]/.test(rest)) return '<div class="split answer-head lead-split"><h2>' + title + "</h2><div>" + html.slice(0, cut) + "</div><div>" + rest + "</div></div>";
    return '<div class="split answer-head"><h2>' + title + "</h2><div>" + html + "</div></div>";
  }
  function pageIndustry(id) {
    var d = IND[id] || {}, v = V.industries[id], body = "";
    if (!v) return hero({ title: esc(nicheName(id)) }) + '<div class="page-body">' + closing() + "</div>";
    // Josh, 11 Nov: the words are good but the page reads as a wall. Same words, as on About us (17 Nov): the challenges as
    // numbered cards on a cream band, what VF builds as cards beside its own short paragraphs, long paragraphs cut at their
    // own sentence ends, the results and the steps on bands
    // the why: its heading and lead on the left, the rest beside it as a note (17 Nov evening: three plain paragraphs before)
    var whyP = parasShort(v.why.text, true), whyCut = whyP.indexOf("</p>") + 4;
    body += sec('<div class="split why-head"><div><h2>' + esc(v.why.title) + "</h2>" + whyP.slice(0, whyCut) + '</div><div class="why-more">' + whyP.slice(whyCut) +
      '<p class="other">' + esc(v.why.other) + ' <a class="link" href="#industries">' + esc((v.why.btn || ["See all industries"])[0]) + "</a></p></div></div>");
    // healthcare: how fast the market is growing, up top (Vemir, 18 Nov: "a booming and opportune industry for AR"),
    // from Global Market Insights' report page, read 18 Nov 2026
    if (d.medical) body += sec('<div class="boom"><p class="boom-fig">$30B</p><div><p class="boom-head">A booming market for AR</p>' +
      "<p>AR and VR in healthcare is forecast to grow from $4.7 billion in 2025 to $30 billion by 2034, about 22.9% a year.</p>" +
      '<p class="fig-src">Source: <a href="https://www.gminsights.com/industry-analysis/augmented-and-virtual-reality-in-healthcare-market" target="_blank" rel="noopener">Global Market Insights' + NEWTAB + "</a></p></div></div>");
    body += sec("<h2>" + esc(v.challenges.title) + "</h2>" + parasShort(v.challenges.text, true) + tiles(v.challenges.items, "problem row"), "band ask-sec");
    body += sec(headSplit(esc(v.solution.title), parasShort(v.solution.text, true)) + tiles(v.solution.items, "answer"), "answer-sec");
    if (IND_FILM[id] && IND_FILM[id].length > 2) body += film(IND_FILM[id][0], IND_FILM[id][1], IND_FILM[id][2]);
    var late = !(IND_FILM[id] && IND_FILM[id].length > 2);   // the film comes after the examples: the photos go before the results
    if (late) body += plate(PLATE[id]);
    if (d.medical) {
      body += sec("<h2>" + esc(MED.buyersTitle) + "</h2>" + grid(MED.buyers));
      body += sec("<h2>" + esc(MED.stepsTitle) + '</h2><p class="lead">' + esc(MED.stepsLead) + '</p><ol class="steps">' +
        MED.steps.map(function (s, k) { return '<li><span class="step-n" aria-hidden="true">' + (k + 1) + "</span><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p>" + (s[2] ? '<p class="signoff">' + s[2] + "</p>" : "") + "</li>"; }).join("") + "</ol>");
      body += plate(["nrf-photo", "awe-crowd"]);   // healthcare runs longest: a second strip, before the research
      body += sec("<h2>" + esc(MED.researchTitle) + '</h2><p class="lead">' + esc(MED.research) + '</p><ul class="cites">' +
        MED.cites.map(function (c) { return "<li>" + esc(c[0]) + ' <a href="' + c[1] + '" target="_blank" rel="noopener">' + c[2] + NEWTAB + "</a></li>"; }).join("") + "</ul>");
    }
    if (v.results.items.length) body += sec(headSplit(esc(v.results.title), parasShort(v.results.text, true)) + '<ul class="figures">' + v.results.items.map(function (r) {
      // a finding without a number (tourism, entertainment, education: "Raises...", "Boosts...", "Higher...") gets a rising line
      // in the number's place, a picture only (30 Nov), so its words line up with the figures beside it; no word added
      return '<li>' + (r[0] ? '<span class="fig">' + esc(r[0]) + "</span>" : '<span class="fig fig-up" aria-hidden="true"><svg viewBox="0 0 48 24" focusable="false"><path pathLength="1" d="M2 21 L15 13 L24 16 L42 5"/><circle cx="42" cy="5" r="2.6"/></svg></span>') + '<span class="fig-what">' + esc(r[1]) + '</span><span class="fig-src">Source: ' +
        (r[3] ? '<a href="' + esc(r[3]) + '" target="_blank" rel="noopener">' + esc(r[2]) + NEWTAB + "</a>" : esc(r[2])) + "</span></li>"; }).join("") + "</ul>", "band");
    var f = v.featured;
    if (f.title) body += sec('<div class="split feat-split"><div><h2>' + esc(f.title) + "</h2>" + points(f.text) + '</div><div class="feat-side">' +
      (f.blockTitle ? "<h3 class=\"feat-ask\">" + esc(f.blockTitle) + "</h3>" : "") +
      f.slides.map(function (s) { return '<div class="example"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p>" + (s[2] ? '<p><a class="link" href="' + esc(s[2]) + '">' + esc(s[3] || "Learn more") + "</a></p>" : "") + "</div>"; }).join("") + "</div></div>");
    if (IND_FILM[id] && IND_FILM[id].length < 3) body += film(IND_FILM[id][0], IND_FILM[id][1], "") + (id === "events" ? '<p class="after-film"><a class="link" href="#shows">See the shows we exhibited at</a></p>' : "");
    if (!late) body += plate(PLATE[id]);
    if (v.steps) body += sec(headSplit(esc(v.steps.title), paras(v.steps.text, true)) + '<ol class="steps three-steps">' + v.steps.items.map(function (s, k) {
      return '<li><span class="step-no">Step ' + (k + 1) + "</span><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></li>"; }).join("") + "</ol>", "band");
    body += sec('<div class="tag-words"><h2>' + esc(v.banner.title) + "</h2>" + paras(v.banner.text, true) + '<div class="acts">' + pair(v.banner.btn) + "</div></div>" +
      (IND_ART[id] ? '<figure class="tag-art" aria-hidden="true"><canvas class="line-art" data-shape="' + IND_ART[id] + '"></canvas></figure>' : ""), "tagline" + (IND_ART[id] ? " has-art" : ""));   // the page's one call to action, after how it launches
    body += cards(d.cases || [], "Example projects", "");
    body += faqHtml(v.faq);
    body += sec("<h2>" + esc(v.also) + '</h2><ul class="niches">' + ALSO.filter(function (a) { return a[1] !== id; }).map(function (a) {
      return '<li><a href="#for-' + a[1] + '">' + esc(a[0]) + "</a></li>"; }).join("") + "</ul>");
    body += story(v.story);   // the banner to the homepage story comes last before the form, as on the project pages
    var lede = chunk(v.hero.text);   // a hero line over 60 words (museums, entertainment, real estate) in two, at its own sentence end
    return hero({ num: d.num, ch: d.num ? chTitle(id) : "", title: esc(v.hero.title), lede: esc(lede[0]), lede2: lede[1] ? esc(lede[1]) : "", acts: pair(v.hero.btn) }) + '<div class="page-body about-body ind-body">' + body + closing() + "</div>";
  }
  function pageIndustries() {
    return hero({ title: "Industries", lede: esc(HOME.agnostic), acts: QUOTE + BOOK }) +
      '<div class="page-body"><section class="block-sec"><ul class="index-list">' + NICHE_ORDER.map(function (k) {
        var t = SUB[k] || "";
        return '<li><a href="#for-' + k + '"><span class="il-num" aria-hidden="true">' + (IND[k].num || "") + '</span><span class="il-name">' + esc(nicheName(k)) +
          '</span><span class="il-line">' + esc(t) + (SHORT[k] ? '<span class="il-tags">' + esc(SHORT[k].join(", ")) + "</span>" : "") + "</span></a></li>"; }).join("") + "</ul>" +
        "</section>" + story() + closing() + "</div>";
  }
  function teamList() {
    return '<ul class="team">' + TEAM.map(function (t) { return '<li><img src="' + t[2] + '" width="76" height="76" alt="" loading="lazy" decoding="async"><span class="team-name">' + esc(t[0]) + '</span><span class="team-role">' + esc(t[1]) + "</span></li>"; }).join("") + "</ul>";
  }
  // About us: VF's homepage story in its order (About Us, the problem, the answer, the process, the stack), then the people
  // Josh, 28 Oct: "about us more dynamic right now its just a wall of text". The hero is the team itself, at its NRF booth, seen
  // as a phone's AR would see it: the frame locks on and a tag pins each name to its face (where they stand in the photo)
  var TEAM_PHOTO = { src: "/assets/events/nrf-team.jpg", w: 1600, h: 1067, alt: "Evan Muchnicki and Joshua Gordon at the Virtual Fudge booth, NRF 2026.",
    pins: [["Evan Muchnicki", "Project Manager", 29, 30, "left"], ["Joshua Gordon", "Founder and CEO", 73, 25, "right"]] };
  // its copies (20 Nov 2026): the smaller ones of the gallery's, the package's 1300 px file and the 1600 px camera file
  // (assets/events/large, tools/make-photo-copies.sh), since a 2x laptop draws it up to 1720 device px. It fills the
  // width less the gutters (at most 92%) when the page stands (portrait, or a phone), else 52% of the window up to 860 px
  // (measured from 320 to 2560 px windows)
  var TEAM_PHOTO_SRCSET = photoSrcset("nrf-team", 1600, 1067, "(orientation: portrait) 92vw, (max-width: 760px) and (min-height: 521px) 92vw, (max-width: 1654px) 52vw, 860px")
    .replace('" sizes=', ", /assets/events/large/nrf-team-1600.jpg 1600w\" sizes=");
  function teamPhoto() {
    var t = TEAM_PHOTO;
    return '<figure class="ar-photo"><div class="ar-photo-in"><img src="' + t.src + TEAM_PHOTO_SRCSET + '" width="' + t.w + '" height="' + t.h + '" alt="' + esc(t.alt) + '" decoding="async">' +
      t.pins.map(function (p, k) { return '<span class="ar-pin ' + p[4] + '" style="--x:' + p[2] + "%;--y:" + p[3] + "%;--k:" + k + '" aria-hidden="true"><i></i><span class="ar-pin-tag">' + esc(p[0]) + "<small>" + esc(p[1]) + "</small></span></span>"; }).join("") +
      '<span class="finder-lock" aria-hidden="true"><span class="finder-scan"></span></span></div><figcaption class="finder-read"><span class="finder-tag"><i></i>Tracking</span><span class="finder-name">Our booth at NRF 2026</span></figcaption></figure>';
  }
  // the story VF's first website told (Josh, 6 Nov 2026: "a preview (hopfully animated too) from the about us page and then
  // allow those who want to continue"): its opening scene in a window, played by the scroll, as it was there. A hand raises a
  // phone to the mountain, the other taps it, and the one-eyed monster appears. The whole painted story is its own page,
  // /story/, ported from the old homepage; the paintings are that site's own (story/img). Under reduced motion it stands still
  // at its last moment
  var PEEK = "/story/img/";
  function peekImg(n, w, cls, sizes) {
    return '<img class="' + cls + '" src="' + PEEK + n + '.webp" srcset="' + PEEK + n + "-mobile.webp " + Math.round(w / 2) + "w, " + PEEK + n + ".webp " + w + 'w" sizes="' + sizes +
      '" alt="" loading="lazy" decoding="async">';
  }
  // the whole window is the way in, and its button stands on the painting from the start (Josh, 6 Nov: "VERY unclear one
  // should click in ... calling people's attention to it, which should be the main thing")
  function storyPeek() {
    return '<div class="peek"><a class="peek-win" href="/story/"><span class="peek-scene" aria-hidden="true">' +
      peekImg("sky", 2091, "pk-sky", "(max-width: 760px) 100vw, 1200px") + peekImg("main-mount", 2273, "pk-mount", "(max-width: 760px) 90vw, 700px") +
      peekImg("clouds", 1920, "pk-clouds", "(max-width: 760px) 120vw, 1300px") +
      '<span class="pk-phone"><span class="pk-screen"><span class="pk-lens"></span>' + peekImg("hand-phone-cyclop", 563, "pk-cyclop", "(max-width: 760px) 30vw, 200px") + "</span>" +
      peekImg("hand-phone", 900, "pk-hand", "(max-width: 760px) 45vw, 400px") + "</span>" + peekImg("left-hand", 900, "pk-tap", "(max-width: 760px) 40vw, 360px") +
      '</span><span class="peek-call"><span class="peek-line">The story our first website told, in paintings.</span> ' +
      '<span class="peek-go"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4.5 2.8v10.4L13 8z"/></svg>Play the whole story</span></span>' +
      '<span class="finder-lock" aria-hidden="true"><span class="finder-scan"></span></span></a></div>';
  }
  function pageStudio() {
    return hero({ title: esc(HOME.about.title), lede: esc(HOME.about.text), lede2: esc(REQUIRED), acts: '<a class="book" href="#start">' + esc(HOME.about.btn) + "</a>" + BOOK })
        .replace(/<\/section>$/, teamPhoto() + "</section>").replace('<section class="page-hero">', '<section class="page-hero has-photo">') +
      '<div class="page-body about-body">' + sec(storyPeek(), "peek-sec") +
      // Josh, 11 Nov: the words are good but the page read as a wall of text. Same words, laid out as cards, a call-out,
      // VF's own clips beside the answer, numbered steps and the team beside its people (Vemir: keep every word)
      sec("<h2>" + esc(HOME.problem.title) + "</h2>" + grid(HOME.problem.items).replace('class="three"', 'class="three tiles problem"') + '<p class="callout">' + esc(HOME.problem.close) + "</p>", "band") +
      sec('<div class="split"><div><h2>' + esc(HOME.fly.title) + '</h2><p class="lead">' + esc(HOME.fly.text) + '</p></div><div class="split-media">' +
        clip("mirror-live", "Hair on, hair off: smooth results, live in the mirror.", ["#work-nios-mirror", "The project"]) +
        clip("tryon-app", "From the product page to the try-on in one tap.", ["#work-noyah-tryon", "The project"]) + "</div></div>", "fly-sec") +
      sec("<h2>" + esc(HOME.process.title) + '</h2><p class="lead">' + esc(HOME.process.sub) + '</p><ol class="steps">' + HOME.process.steps.map(function (s, k) {
        return '<li><span class="step-n" aria-hidden="true">' + (k + 1) + "</span><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></li>"; }).join("") + "</ol>", "band") +
      sec('<h2>Tech stack</h2><ul class="data">' + STACK.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul><p class="note">And much more.</p>') +
      sec('<div class="split team-split"><div><h2>Meet the team</h2>' + MISSION.map(function (p, k) { return "<p" + (k ? "" : ' class="lead"') + ">" + esc(p) + "</p>"; }).join("") +
        "<p>Between us, we bring years of experience in AI, medicine, CPG, and beauty.</p></div><div>" + teamList() + "</div></div>" +
        '<blockquote class="quote"><p>“' + esc(FOUNDER[0]) + '”</p><footer>' + esc(FOUNDER[1]) + "</footer></blockquote>") +
      sec("<h2>On the show floor</h2><p class=\"lead\">In 2026 we took our AR on the road to NRF, Expo West and AWE USA, with four live activations at AWE alone. At NRF, TV Tokyo’s World Business Satellite stopped by to film our booth and interview Josh.</p>" +
        gallery([["img", "nrf-demo", 1600, 1067, "The team demoing at the Virtual Fudge booth, NRF 2026."], ["img", "awe-crowd", 1600, 1200, "Visitors at our booth at AWE USA 2026, talking with the team."],
                 ["img", "expo-team", 1600, 1408, "The team at the Virtual Fudge booth, Expo West 2026."]]) +
        "<p class=\"after-film\"><a class=\"link\" href=\"#shows\">Photos and film from all three</a></p>") +
      sec("<h2>How we can work together</h2>" + grid(WAYS).replace('class="three"', 'class="three tiles"'), "band") +
      sec("<h2>Partnerships & memberships</h2>" + grid(PARTNERS).replace('class="three"', 'class="three tiles"') + '<p>Hardware makers, agencies, integrators and venues, come say hi: <a class="link" href="mailto:' + STUDIO.partners + '">' + STUDIO.partners + "</a></p>") +
      sec("<h2>Why a small studio?</h2><p class=\"lead\">Bigger isn’t always better, and we wrote down why.</p><p><a class=\"link\" href=\"#blog-small-ar-studio-advantages\">" + esc((postBy("small-ar-studio-advantages") || { title: "On our blog" }).title) + "</a></p>") +
      story() + closing() + "</div>";
  }
  // the shows VF exhibited at, newest first. Dates and venues from the organizers (AWE from VF's press release; NRF and
  // Expo West checked 8 Oct 2026); what was shown from VF's press release, its NRF blog post, and the footage itself.
  // Fast Company Festival and Advertising Week (Drive, 2025) look like attendance, not a booth, so they stay off.
  // VF's site has no events page: the words are new, in its voice.
  var SHOWS = [
    { id: "awe", name: "AWE USA 2026", when: "15 – 18 June 2026", where: "Long Beach Convention Center, booth 1235",
      lead: "Four live activations at the world’s largest XR event. And yes, that’s a chocolate fountain.", awe: true, quote: true,
      items: [["img", "awe-wall", 1200, 1600, "The Virtual Fudge booth at AWE USA 2026: the LED wall, the chocolate fountain and the red plinths."],
              ["clip", "awe-fountain", 676, 1200, "The chocolate fountain in front of the LED wall."],
              ["img", "awe-booth", 1600, 1200, "The whole booth from the aisle."],
              ["img", "awe-crowd", 1600, 1200, "Visitors at the booth, talking with the team."],
              ["img", "awe-mirror", 1200, 1600, "The Magic Mirror, running on the show floor."],
              ["clip", "awe-mirror", 1280, 720, "Visitors trying the Magic Mirror."],
              ["img", "awe-scan", 1600, 1200, "A visitor scanning a demo with a phone."]] },
    { id: "expo", name: "Natural Products Expo West 2026", when: "3 – 6 March 2026", where: "Anaheim Convention Center",
      lead: "North America’s largest natural and organic products show. We brought our own booth, and our AR packaging demo ran on tablets for every CPG brand that stopped by.",
      items: [["img", "expo-team", 1600, 1408, "The team at the Virtual Fudge booth, Expo West 2026."],
              ["img", "expo-booth", 1600, 1200, "The booth: Bespoke Augmented Reality Studio, Immersion that Converts."],
              ["clip", "expo-booth", 676, 1200, "Walking through the booth."],
              ["img", "expo-front", 1600, 1200, "The front of the booth."]] },
    { id: "nrf", name: "NRF 2026: Retail’s Big Show", when: "11 – 13 January 2026", where: "Javits Center, New York",
      lead: "Three of our builds under one roof: the Magic Mirror, the Noyah Cosmetics try-on and Gortana, our holographic business card.",
      post: ["What we took home from NRF, on our blog", "#blog-augmented-reality-retail-nrf-2026"], tv: true,
      items: [["img", "nrf-demo", 1600, 1067, "The team demoing at the Virtual Fudge booth, NRF 2026."],
              ["clip", "nrf-mirror", 676, 1200, "The Magic Mirror at the booth, with its Try Me knob."],
              ["img", "nrf-talk", 1600, 1067, "A visitor trying a demo on a phone."],
              ["img", "nrf-photo", 1600, 1067, "Demoing at the booth."],
              ["clip", "nrf-tablet", 676, 1200, "The AR packaging demo on a tablet."],
              ["img", "nrf-team", 1600, 1067, "At the booth, NRF 2026."]] }
  ];
  // TV Tokyo's World Business Satellite at NRF 2026: the segment as the reel carries it (a phone recording of the broadcast),
  // with its sound, played only on request. Its caption is translated from the Japanese on screen. Shown with Vemir's OK (8 Oct).
  var TV = '<div class="press"><figure class="press-clip"><video class="press-video" controls playsinline preload="none" poster="' + MEDIA + 'tv-wbs.jpg" data-src="' + MEDIA + 'tv-wbs.mp4" ' +
    'aria-label="TV Tokyo’s World Business Satellite at the Virtual Fudge booth, NRF 2026"></video></figure>' +
    '<div class="press-text"><h3>On TV Tokyo’s World Business Satellite</h3><p>Reporting on AI shopping from NRF 2026, WBS stopped by our booth: the Noyah Cosmetics virtual store on a tablet, and an interview with Josh.</p>' +
    '<p class="press-quote">“Product information in its own virtual space, showing customers a product’s world and what sets it apart.”</p><p class="press-src">From WBS’s on-screen caption, translated from Japanese.</p></div></div>';
  function pageShows() {
    return hero({ title: "On the show floor", lede: "In 2026 we packed up our own booth for three of the biggest shows in the business and let people try every build for themselves.", acts: QUOTE + BOOK + REEL_BTN }) +
      '<div class="page-body">' + SHOWS.map(function (s) {
        return '<section class="block-sec show" id="show-' + s.id + '" aria-labelledby="h-' + s.id + '"><h2 id="h-' + s.id + '">' + esc(s.name) + "</h2>" +
          '<p class="show-when">' + s.when + "<span>" + esc(s.where) + '</span></p><p class="lead">' + esc(s.lead) + "</p>" +
          (s.awe ? '<div class="four">' + AWE.map(function (a) { return "<div><h3>" + esc(a[0]) + "</h3><p>" + esc(a[1]) + "</p>" + (a[2] ? '<p><a class="link" href="' + a[2] + '">Learn more</a></p>' : "") + "</div>"; }).join("") + "</div>" : "") +
          gallery(s.items) +
          (s.tv ? TV : "") +
          (s.quote ? '<blockquote class="quote"><p>“' + esc(FOUNDER[0]) + '”</p><footer>' + esc(FOUNDER[1]) + "</footer></blockquote>" : "") +
          (s.post ? '<p class="after-film"><a class="link" href="' + s.post[1] + '">' + esc(s.post[0]) + "</a></p>" : "") + "</section>";
      }).join("") +
      sec("<h2>Bring it to your booth</h2><p class=\"lead\">Give people a reason to stop at your booth, let one scan sign them up, and send them home with the experience on their phone. Let’s build yours.</p>" +
        '<div class="acts">' + QUOTE + BOOK + '<a class="link" href="#for-events">AR in marketing</a></div>') + "</div>";
  }
  function tagLine(tags) { return tags.map(function (t, k) { return k && !/^[A-Z]{2}/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; }).join(", "); }
  // meta in plain words, commas between (the brief: no middle-dot meta strings); a date or a reading time never breaks across lines
  function nw(t) { return '<span class="nw">' + t + "</span>"; }
  function readTime(p) { return nw(p.minutes + " min read"); }
  function postMeta(p) { return esc(p.category) + ", " + nw(day(p.date)) + ", " + readTime(p); }
  // A card crops its cover to 3:2, so the picture is drawn 1.58 times the card's width (mostly 450 to 710 css px), the
  // lead card up to 1013: covers wider than 1080 px offer the 640 and 1080 px copies tools/make-blog-cards.sh
  // makes, and the sizes below (measured 10 Nov 2026 from 320 to 2560 px windows) let the browser take the smallest sharp one.
  function coverSrcset(p, sizes) {
    if (p.hero[1] <= 1080) return "";
    var b = p.hero[0].replace(/^\/assets\/blog\//, "/assets/blog/card/").replace(/\.jpg$/, "");
    return '" srcset="' + b + "-640.jpg 640w, " + b + "-1080.jpg 1080w, " + p.hero[0] + " " + p.hero[1] + 'w" sizes="' + sizes;
  }
  function cardSrcset(p, lead) {
    return coverSrcset(p, lead ? "(max-width: 1099px) 93vw, (max-width: 1299px) 54vw, (max-width: 1599px) 685px, 815px"
                               : "(max-width: 640px) 146vw, (max-width: 1099px) 71vw, (max-width: 1299px) 46vw, (max-width: 1599px) 590px, 705px");
  }
  // A post's own cover is drawn 92% of the window wide up to 1180 css px (measured 11 Nov 2026 from 320 to 2560 px), so a
  // phone takes the 1080 px copy (about 40% lighter) and a wide screen the full cover. tools/build-public.py gives the
  // hidden copy of the post in a real page the same srcset and sizes, so the browser fetches one picture, not two.
  var POST_COVER_SIZES = "(max-width: 1279px) 92vw, 1180px";
  function postCard(p, lead) {
    return '<li class="post-card' + (lead ? " lead-post" : "") + '"><a href="#blog-' + p.slug + '">' +
      (p.hero ? '<span class="post-pic"><img src="' + p.hero[0] + cardSrcset(p, lead) + '" width="' + p.hero[1] + '" height="' + p.hero[2] + '" alt="" loading="' + (lead ? "eager" : "lazy") + '" decoding="async"></span>' : "") +
      '<span class="post-text"><span class="post-meta">' + postMeta(p) + '</span><span class="post-title">' + esc(p.title) + '</span><span class="post-line">' + esc(p.desc) + "</span></span></a></li>";
  }
  // the blog's picture (Vemir, 18 Nov: the flat book looked cheap): an open book in fine wireframe ink, a page turning and
  // fudge dripping off the cover, drawn like the torus beside the quote form
  function pageJournal() {
    return hero({ title: esc(HOME.blog.title), lede: "Fresh out of the fudge kitchen: notes on AR, packaging, retail and everything in between.", acts: QUOTE + BOOK })
      .replace(/<\/section>$/, '<figure class="ar-photo book-fig" aria-hidden="true"><canvas class="line-art book-art" data-shape="book"></canvas></figure></section>')
      .replace('<section class="page-hero">', '<section class="page-hero has-photo">') +
      '<div class="page-body"><section class="block-sec blog-sec" aria-label="Posts"><ul class="post-grid">' + BLOG.map(function (p, k) { return postCard(p, k === 0); }).join("") + "</ul></section>" +
      closing() + "</div>";   // (the footer's newsletter form follows: the page's own was a second one, 10 Nov review)
  }
  // one post: VF's words as published, in this site's reading column; links out open in a new tab
  function block(b) {
    switch (b[0]) {
      case "p": return "<p>" + chunk(b[1], true).join("</p><p>") + "</p>";   // a long paragraph in shorter ones, at its own sentence ends (Josh, 11 Nov)
      case "h": return "<h" + b[1] + ">" + b[2] + "</h" + b[1] + ">";
      case "ul": case "ol": return "<" + b[0] + ">" + b[1].map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</" + b[0] + ">";
      case "hr": return '<hr>';
      case "quote": return "<blockquote><p>" + b[1] + "</p></blockquote>";
      case "img": return '<figure class="post-fig"><img src="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" alt="' + esc(b[4]) + '" loading="lazy" decoding="async">' + (b[5] ? "<figcaption>" + b[5] + "</figcaption>" : "") + "</figure>";
      // VF's AR, MR and VR diagram, set as text (20 Oct): the umbrella term over its three kinds, from low immersion to high
      case "xr": return '<figure class="post-xr"><p class="xr-axis"><span><span class="xr-arr" aria-hidden="true">←</span> ' + esc(b[1]) + '</span><span>' + esc(b[2]) + ' <span class="xr-arr" aria-hidden="true">→</span></span></p>' +
        '<p class="xr-top"><strong>' + esc(b[3][0]) + "</strong>" + esc(b[3][1]) + '</p><ul class="xr-three">' +
        b[4].map(function (k) { return "<li><strong>" + esc(k[0]) + "</strong>" + esc(k[1]) + "</li>"; }).join("") + "</ul></figure>";
      case "gallery": return '<div class="post-gallery">' + b[1].map(function (i) { return '<figure style="--r:' + (i[1] / i[2]).toFixed(4) + '"><img src="' + i[0] + '" width="' + i[1] + '" height="' + i[2] + '" alt="' + esc(i[3]) + '" loading="lazy" decoding="async"></figure>'; }).join("") + "</div>";
      case "table": return '<div class="post-table" tabindex="0" role="region" aria-label="Table"><table>' + (b[1].length ? "<thead><tr>" + b[1].map(function (c) { return '<th scope="col">' + c + "</th>"; }).join("") + "</tr></thead>" : "") +
        "<tbody>" + b[2].map(function (r) { return "<tr>" + r.map(function (c, k) { return '<td data-label="' + esc((b[1][k] || "").replace(/<[^>]+>/g, "")) + '">' + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    }
    return "";
  }
  // pictures beside a long post, so it never reads as a wall of words (Vemir, 28 Oct): VF's own recordings, its show-floor
  // photos and the homepage's block of fudge, each chosen for the post's subject and captioned with what it truly shows. On
  // a wide screen they stand in the margin beside the column; narrower, they sit between its sections. A post gets about one
  // for every 2,600 characters, set evenly at its headings. [kind, name, words]: a clip (CLIP_CAP), a photo from the shows
  // (its own words) or the block (the industry it becomes on the homepage)
  var CLIP_CAP = {
    "noyah-box": ["Scan the box, and a flower blooms right over the Brooklyn Bridge.", "#work-noyah-packaging"],
    "noyah-bloom": ["Same box, different table: the story springs out wherever you are.", "#work-noyah-packaging"],
    "nrf-tablet": ["The Noyah Cosmetics box on a tablet at our booth, NRF 2026.", "#work-noyah-packaging"],
    "tryon-face": ["The Noyah Cosmetics try-on, on a real face.", "#work-noyah-tryon"],
    "tryon-app": ["From the product page to the try-on in one tap.", "#work-noyah-tryon"],
    "store-walk": ["Walking through the Noyah Cosmetics virtual store.", "#work-noyah-store"],
    "store-portal": ["The Noyah Cosmetics store’s portal, opened on a New York rooftop.", "#work-noyah-store"],
    "mirror-live": ["The Magic Mirror, live: hair on, hair off.", "#work-nios-mirror"],
    "nrf-mirror": ["The Magic Mirror at our booth, NRF 2026, with its Try Me knob.", "#work-nios-mirror"],
    "gortana": ["The Living Hologram: the founder, life-like, standing on a business card.", "#work-gortana"],
    "awe-fountain": ["Our booth at AWE USA 2026 (yes, that’s a chocolate fountain).", "#show-awe"]
  };
  var BLOCK_CAP = { cpg: "poured into a carton", retail: "set out on a shelf", museums: "carved into a bust", events: "built into an archway" };
  var ASIDES = {
    "ar-product-packaging": [["clip", "noyah-box"], ["block", "cpg"], ["clip", "noyah-bloom"], ["clip", "nrf-tablet"]],
    "augmented-reality-education": [["clip", "gortana"], ["photo", "awe-scan", "A visitor scanning one of our demos with a phone, AWE USA 2026."], ["block", "museums"], ["clip", "nrf-tablet"]],
    "difference-ar-mr-vr-xr": [["clip", "gortana"], ["clip", "mirror-live"], ["clip", "store-walk"]],
    "agentic-commerce-ar": [["clip", "tryon-app"], ["block", "retail"], ["clip", "store-walk"]],
    "augmented-reality-retail-nrf-2026": [["clip", "nrf-mirror"], ["photo", "nrf-talk", "A visitor trying one of our demos on a phone, NRF 2026."], ["clip", "nrf-tablet"]],
    "ar-customer-education": [["clip", "noyah-box"], ["block", "cpg"], ["clip", "tryon-face"]],
    "benefits-ar-architecture": [["clip", "store-portal"], ["clip", "store-walk"]],
    "xr-trends-a-glimpse-into-the-future": [["clip", "mirror-live"], ["clip", "store-walk"]],
    "choosing-an-xr-agency": [["photo", "nrf-demo", "The team demoing at the Virtual Fudge booth, NRF 2026."], ["clip", "gortana"]],
    "how-ar-can-help-create-engaging-product-demos": [["clip", "noyah-box"], ["clip", "tryon-app"]],
    "virtual-try-ons-ar": [["clip", "tryon-face"], ["clip", "tryon-app"]],
    "top-ar-niches": [["clip", "tryon-face"], ["clip", "mirror-live"]],
    "kpis-xr-marketing-campaign": [["clip", "awe-fountain"], ["block", "events"]],
    "small-ar-studio-advantages": [["photo", "expo-team", "The team at the Virtual Fudge booth, Expo West 2026."]]
  };
  // a show-floor photo by name: [the gallery item, its show]
  function photoOf(name) {
    for (var i = 0; i < SHOWS.length; i++) for (var j = 0; j < SHOWS[i].items.length; j++) if (SHOWS[i].items[j][0] === "img" && SHOWS[i].items[j][1] === name) return [SHOWS[i].items[j], SHOWS[i]];
    return null;
  }
  function aside(a) {
    if (a[0] === "clip") { var c = CLIP_CAP[a[1]]; return clip(a[1], c[0], [c[1], c[1].indexOf("#show") === 0 ? "See the show" : "The project"]).replace('<figure class="clip', '<figure class="aside clip'); }
    if (a[0] === "photo") { var f = photoOf(a[1]); if (!f) return "";
      return '<figure class="aside aside-photo"><img src="/assets/events/' + a[1] + '.jpg' + photoSrcset(a[1], f[0][2], f[0][3], ASIDE_PHOTO_SIZES) + '" width="' + f[0][2] + '" height="' + f[0][3] + '" alt="' + esc(a[2]) + '" loading="lazy" decoding="async">' +
        "<figcaption>" + esc(a[2]) + ' <a class="link" href="#show-' + f[1].id + '">See the show</a></figcaption></figure>'; }
    var name = (ALSO.filter(function (x) { return x[1] === a[1]; })[0] || [""])[0];
    return '<figure class="aside aside-block"><img src="/assets/stills/' + a[1] + '.jpg" width="1200" height="1200" alt="" loading="lazy" decoding="async">' +
      "<figcaption>The block of fudge from our homepage, " + BLOCK_CAP[a[1]] + '. <a class="link" href="#for-' + a[1] + '">' + esc(name) + "</a></figcaption></figure>";
  }
  // the post's blocks with its pictures set in, and its opening paragraph marked for the drop cap
  function postBody(p) {
    var list = ASIDES[p.slug] || [], at = [], total = 0, heads = [], put = {}, last = -1, opener = -1;
    p.body.forEach(function (b, i) {
      at.push(total); total += JSON.stringify(b).replace(/<[^>]+>/g, "").length;
      if (b[0] === "h" && i > 0) heads.push(i);
      if (opener === -1 && b[0] === "h") opener = -2;   // the drop cap opens the post: never under a heading
      if (opener === -1 && b[0] === "p" && !/^</.test(b[1])) opener = b[1].replace(/<[^>]+>/g, "").length >= 160 ? i : -2;   // the first paragraph, when it runs past three lines
    });
    var n = Math.min(list.length, Math.max(1, Math.round(total / 2600)));
    for (var k = 0; k < n; k++) {
      var goal = total * (k + 1) / (n + 1), best = -1;
      heads.forEach(function (i) { if (i > last && (best < 0 || Math.abs(at[i] - goal) < Math.abs(at[best] - goal))) best = i; });
      if (best < 0) break;
      put[best] = aside(list[k]); last = best;
    }
    return postShape(p.body, put, opener);
  }
  // a long post without the wall of text (Vemir, 17 Nov: none anywhere): the same blocks in the same order, set differently.
  // Every h2 stands on a cream band (a numbered one shows its number large in brass); two or more paragraphs in a row that
  // each open on a bold lead or a number become cards; a FAQ's questions open and close; and in a section of three
  // paragraphs or more its shortest plain one (or one set all in bold) stands large as a callout (two in six or more). Not one word changes.
  function plainOf(h) { return h.replace(/<[^>]+>/g, ""); }
  function wordsOf(h) { return plainOf(h).split(/\s+/).filter(Boolean).length; }
  function leadOf(b) {
    if (!b || b[0] !== "p" || wordsOf(b[1]) < 15) return "";
    if (/^(<strong>)?\d+\.\s/.test(b[1])) return "num";
    return /^<strong>[^<]+<\/strong>\s*[^\s<]/.test(b[1]) ? "lead" : "";
  }
  function hNum(h) { return h.replace(/^(\d+\.)(\s)/, '<span class="hn">$1</span>$2'); }
  function postShape(body, put, opener) {
    var say = {}, card = {}, qa = {}, faq = false, i, k;
    // the sections: from the top, then from each h2
    var starts = [0]; body.forEach(function (b, j) { if (b[0] === "h" && b[1] === 2) starts.push(j); });
    starts.push(body.length);
    for (k = 0; k + 1 < starts.length; k++) {
      var from = starts[k], to = starts[k + 1], ps = [], cand = [];
      var isFaq = body[from][0] === "h" && /frequently asked|^faq/i.test(plainOf(body[from][2]));
      for (i = from; i < to; i++) {
        var b = body[i];
        if (isFaq && b[0] === "hr") break;   // a FAQ ends at its rule: the closing call to act stays as it is
        if (isFaq && b[0] === "p") {
          var m = b[1].match(/^<strong>([^<]+\?)<\/strong>\s*([\s\S]+)$/) || b[1].match(/^([^<]{5,200}?\?)\s+([\s\S]+)$/);
          if (m) { qa[i] = [m[1], m[2]]; continue; }
        }
        if (isFaq && b[0] === "h" && b[1] > 2 && /\?$/.test(plainOf(b[2])) && body[i + 1] && body[i + 1][0] === "p") {
          var j2 = i + 1, ans = []; while (j2 < to && body[j2][0] === "p") { ans.push(j2); j2++; }
          qa[i] = [b[2], ans]; ans.forEach(function (a) { qa[a] = "in"; }); i = j2 - 1; continue;
        }
        if (b[0] !== "p") continue;
        ps.push(i);
        var t = b[1], w = wordsOf(t), all = /^<strong>(?:(?!<\/strong>)[\s\S])*<\/strong>$/.test(t);
        if (i === opener || ps.length === 1 || /<a\b/.test(t) || /[?:]$/.test(plainOf(t).trim()) || /^(Book|Sign up|Published|Virtual Fudge is)/.test(plainOf(t))) continue;
        if (leadOf(b) || w < 6 || w > 30) continue;
        cand.push([all ? 0 : w, i]);
      }
      // one callout in a section of three paragraphs or more, two in one of six or more (never side by side)
      cand.sort(function (x, y) { return x[0] - y[0]; });
      var want = ps.length >= 6 ? 2 : ps.length >= 3 ? 1 : 0, got = [];
      cand.forEach(function (c) { if (got.length < want && got.every(function (g) { return Math.abs(ps.indexOf(g) - ps.indexOf(c[1])) > 1; })) got.push(c[1]); });
      got.forEach(function (g) { say[g] = 1; });
    }
    // runs of lead or numbered paragraphs
    for (i = 0; i < body.length; i++) {
      var kind = leadOf(body[i]);
      if (!kind || qa[i]) continue;
      var e = i; while (e + 1 < body.length && leadOf(body[e + 1]) === kind && !qa[e + 1] && !put[e + 1]) e++;
      if (e > i) { for (k = i; k <= e; k++) card[k] = kind; card[i] += " first"; card[e] += " last"; }
      i = e;
    }
    // three or more plain paragraphs in a row (Vemir, 18 Nov: no wall of text anywhere) sit on a light panel with VF's AR dot grid
    // drifting faintly behind them, its glow taking turns right and left (nothing ever draws across the words)
    var runAt = {}, runEnd = {}, nRun = 0, KINDS = ["dots", "dots-l"];
    function plainP(j) { var b0 = body[j]; return b0 && b0[0] === "p" && !say[j] && !card[j] && !qa[j] && j !== opener && !put[j] && !/^<(img|figure|div|table)/.test(b0[1]); }
    for (i = 0; i < body.length; i++) {
      if (!plainP(i)) continue;
      var e2 = i; while (plainP(e2 + 1)) e2++;
      if (e2 - i >= 2) { runAt[i] = KINDS[nRun % KINDS.length]; runEnd[e2] = 1; nRun++; }
      i = e2;
    }
    var out = [], inFaq = false;
    body.forEach(function (b, j) {
      if (qa[j] === "in") return;
      if (runAt[j]) out.push('<div class="prun prun-' + runAt[j] + '">' + "");
      var html;
      if (qa[j]) {
        html = '<details class="qa"><summary>' + qa[j][0] + "</summary>" +
          (typeof qa[j][1] === "string" ? block(["p", qa[j][1]]) : qa[j][1].map(function (a) { return block(body[a]); }).join("")) + "</details>";
        if (!inFaq) { html = '<div class="post-faq">' + html; inFaq = true; }
        var nx = j + 1; while (qa[nx] === "in") nx++;
        if (!qa[nx]) { html += "</div>"; inFaq = false; }
        out.push((put[j] || "") + html); return;
      }
      if (b[0] === "h") html = "<h" + b[1] + ">" + hNum(b[2]) + "</h" + b[1] + ">";
      else if (say[j]) html = '<p class="say">' + b[1] + "</p>";
      else html = j === opener ? block(b).replace("<p>", '<p class="opener">') : block(b);
      if (card[j]) {
        var c = card[j];
        if (c.indexOf("num") === 0) html = html.replace(/^<p>(<strong>)?(\d+\.)/, '<p>$1<span class="pn">$2</span>');
        html = '<div class="pcard">' + html + "</div>";
        if (/first/.test(c)) html = '<div class="pcards' + (c.indexOf("num") === 0 ? " num" : "") + '">' + html;
        if (/last/.test(c)) html += "</div>";
      }
      out.push((put[j] || "") + html + (runEnd[j] ? "</div>" : ""));
    });
    return out.join("");
  }
  function pagePost(p) {
    var body = postBody(p).replace(/<a href="(https?:\/\/[^"]+)">([\s\S]*?)<\/a>/g, '<a href="$1" target="_blank" rel="noopener">$2' + NEWTAB + "</a>");
    var more = BLOG.filter(function (o) { return o.slug !== p.slug && o.category === p.category; })
      .concat(BLOG.filter(function (o) { return o.slug !== p.slug && o.category !== p.category; })).slice(0, 3);
    return '<section class="page-hero post-hero"><div class="col"><p class="over"><a href="#blog">' + esc(HOME.blog.title) + "</a>: " + esc(p.category) + "</p>" +
      '<h1 class="display" tabindex="-1">' + esc(p.title) + '</h1><p class="post-byline">' + (p.author ? "By " + esc(p.author) + ", " : "") +
      '<time datetime="' + p.date + '">' + nw(day(p.date)) + "</time>, " + readTime(p) + "</p></div></section>" +
      '<div class="page-body post-body">' + (p.hero ? '<figure class="post-lead"><img src="' + p.hero[0] + coverSrcset(p, POST_COVER_SIZES) + '" width="' + p.hero[1] + '" height="' + p.hero[2] + '" alt="' + esc(p.hero[3]) + '" decoding="async"></figure>' : "") +
      '<article class="post">' + body + "</article>" +
      '<section class="block-sec more-posts"><h2>Keep reading</h2><ul class="post-grid">' + more.map(function (o) { return postCard(o, false); }).join("") + '</ul><p><a class="link" href="#blog">All posts</a></p></section>' +
      closing() + "</div>";
  }
  // an address may break after its @ when a column is narrower than it ("partnerships@ / virtualfudge.com"), never mid-word
  function addr(a) { return esc(a).replace("@", "@<wbr>"); }
  function pageContact() {
    // the ways to reach us beside the words, where the block stood (Vemir, 18 Nov: "contact page should make more sense")
    var card = '<aside class="contact-card" aria-labelledby="reach-h"><h2 class="sr" id="reach-h">How to reach us</h2>' +   // headings in order for screen readers
      '<div><h3>Write</h3><p><a class="link" href="mailto:' + STUDIO.email + '">' + addr(STUDIO.email) + "</a></p></div>" +
      '<div><h3>Call</h3><p><a class="link" href="tel:' + STUDIO.tel + '">' + STUDIO.phone + "</a></p></div>" +
      "<div><h3>Visit</h3><address>" + STUDIO.address.join("<br>") + "</address></div></aside>";
    return hero({ title: "Say hi", lede: "Tell us briefly what you want, and we’ll let you know if we can help. Fastest way in? Book a call.", acts: BOOK + QUOTE })
        .replace(/<\/section>$/, card + "</section>").replace('<section class="page-hero">', '<section class="page-hero has-photo has-card">') +
      '<div class="page-body">' +
      sec("<h2>Who you’ll talk to</h2>" + teamList()) +
      // careers, press and partners side by side, each address the same size as the studio's own
      sec('<h2 class="sr">More ways in</h2><div class="three contact"><div><h3>Careers</h3><p><a class="link" href="mailto:' + STUDIO.careers + '">' + addr(STUDIO.careers) + '</a></p></div>' +
        '<div><h3>Press</h3><p><a class="link" href="mailto:' + STUDIO.press + '">' + addr(STUDIO.press) + "</a></p></div>" +
        '<div><h3>Partners</h3><p><a class="link" href="mailto:' + STUDIO.partners + '">' + addr(STUDIO.partners) + '</a></p><p class="contact-note">Hardware makers, creative and marketing agencies, integrators and venues: let’s make something sweet together.</p></div></div>') +
      sec("<h2>Let’s talk AR!</h2><p class=\"lead\">Looking to create a project, collaborate, join our team, or anything else?</p><div class=\"acts\"><a class=\"book\" href=\"#start\">Get a quote</a><a class=\"link\" href=\"#careers\">Join the team</a></div>") +
      sec('<h2>Elsewhere</h2><ul class="social">' + STUDIO.socials.map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + NEWTAB + "</a></li>"; }).join("") + "</ul>") + "</div>";
  }

  // VF's three forms: its "Let's talk AR!" pop-up on virtualfudge.com, word for word (read 15 Oct 2026), in this site's type.
  // VF's own forms post to its WordPress behind a captcha, so here "Submit" opens the visitor's email app with the form filled
  // in: project quotes to partnerships@, general questions to hi@, careers to careers@ (the routing in VF's "Website Form
  // Structure", the kit's docs/source/drive/forms-spec.md). Its longer multi-step quote form, as v42 ran it, is kept in
  // docs/source/forms-multistep-v42.js for when VF launches it.
  // the newsletter: VF's own form words ("subscribe to our email newsletter", "Email address", "Subscribe"), on this site.
  // Subscribe posts the address to VF's Brevo form (STUDIO.newsletter; Brevo answers {success, message} and lets this site read
  // it), which sends the double opt-in email; if that fails, the status line offers Brevo's own sign-up page. With no link
  // set, it opens the visitor's email app addressed to the studio, like the forms.
  function newsForm(id) {
    return '<form class="news-form" novalidate><label for="' + id + '">Subscribe to our email newsletter</label><div class="news-field">' +
      '<input id="' + id + '" type="email" name="email" placeholder="Email address" autocomplete="email" required><button type="submit" class="book">Subscribe</button></div>' +
      '<p class="news-status" role="status"></p></form>';
  }
  document.addEventListener("submit", function (e) {
    var f = e.target.closest && e.target.closest(".news-form"); if (!f) return;
    e.preventDefault();
    var input = $("input", f), st = $(".news-status", f), v = input.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { st.textContent = "Please check your email address."; input.setAttribute("aria-invalid", "true"); input.focus(); return; }
    input.removeAttribute("aria-invalid");
    if (STUDIO.newsletter && window.fetch && window.FormData) {
      var btn = $("button", f), data = new FormData();
      data.append("EMAIL", v); data.append("email_address_check", ""); data.append("locale", "en");   // Brevo's own fields
      btn.disabled = true; st.textContent = "Signing you up…";
      fetch(STUDIO.newsletter, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.success) throw new Error("not accepted");
          st.textContent = "Thank you! Check your inbox and click the link to confirm your subscription.";
          input.value = "";
        })
        .catch(function () {
          st.innerHTML = 'That didn’t go through. Please try again, or use <a class="link" href="' + esc(STUDIO.newsletter) +
            '" target="_blank" rel="noopener">our sign-up page</a>.';
        })
        .then(function () { btn.disabled = false; });
      return;
    }
    location.href = "mailto:" + STUDIO.email + "?subject=" + encodeURIComponent("Newsletter") + "&body=" + encodeURIComponent("Please add me to the Virtual Fudge newsletter: " + v + "\n");
    st.textContent = "Your email app opened with your address. Send it, and you’re on the list.";
  });
  document.addEventListener("input", function (e) { if (e.target.closest && e.target.closest(".news-form")) e.target.removeAttribute("aria-invalid"); });
  var FORMS = [
    { id: "quote", tab: "Get a quote", pick: "Tell us about your project, budget and timeline. Attach a brief if you have one.", title: "Get a quote", subject: "Project quote", to: "partners", send: "Submit",
      lead: "Thank you for your interest in building with us at Virtual Fudge. We look forward to working with you! Please fill out this form to the best of your ability, and we will get back to you shortly.",
      done: "Thank you for your interest in collaborating with us at Virtual Fudge! We will review and get back to you shortly. (Your email app opened with your answers: send it to reach us.)",
      fields: [["First name", "text", 1, "given-name", null, null, "First name"], ["Last name", "text", 1, "family-name", null, null, "Last name"],
               ["Company name", "text", 1, "organization", null, null, "Company name or N/A"], ["Phone", "tel", 1, "tel", null, null, "Phone"],
               ["Email", "email", 1, "email", null, null, "Email"], ["Website", "url", 0, "url", null, null, "Website"],
               ["Location", "text", 0, "street-address", null, null, "Address"], ["Project budget (estimated)", "text", 1, "", null, null, "A rough, wide range is fine."],
               ["Describe your project", "area", 1, "", null, null, "Briefly describe scope, goals, key deliverables"],
               ["What is your project’s timeline or deadline?", "select", 1, "", ["Within 3 months", "3 to 6 months", "6 to 12 months", "Over a year or multi-year", "Not sure yet", "Other"]],
               ["If “Other,” please specify", "text", 0, "", null, "What is your project’s timeline or deadline?=Other", "Other timeline"],
               ["@attach"],   // VF's place for the attachments: before "How did you find us?"
               ["How did you find us?", "text", 1, "", null, null, "e.g., Google, LinkedIn, Referral"]],
      groups: [["How to reach you", 7], ["Your project", 5], [null, 1]],
      attach: { label: "Feel free to attach any documents relevant to your project.", button: "Choose files", multiple: true, required: false, maxMB: 20,
        accept: ".pdf,.doc,.docx,.txt,.pages,.jpg,.jpeg,.png,.gif,.mp4,.mov,.mp3,.wav,.zip",
        note: "Max 20 MB. Allowed formats: PDF, DOC, DOCX, TXT, PAGES, JPG, JPEG, PNG, GIF, MP4, MOV, MP3, WAV, ZIP. For large files (3D models, hi-res video, PSD/AI) upload to a cloud service and paste the link in your description." } },
    { id: "general", tab: "Ask a question", pick: "Anything else, big or small.", title: "General inquiry", subject: "General inquiry", to: "email", send: "Send",
      done: "Your email app opened with your message. Send it, and we’ll get back to you.",
      fields: [["First name", "text", 1, "given-name", null, null, "First name"], ["Last name", "text", 0, "family-name", null, null, "Last name"],
               ["Email address", "email", 1, "email", null, null, "Email address"], ["Phone number", "tel", 0, "tel", null, null, "Phone number"], ["Message", "area", 1, "", null, null, "Message"]] },
    { id: "careers", tab: "Join the team", pick: "Send us your resume.", title: "Interested in working with us?", subject: "Careers", to: "careers", send: "Submit",
      lead: "We’re always looking for great people. Drop your resume below, and we’ll keep you in mind for future roles.",
      done: "Your email app opened with your details. Attach your resume and send it: our team will review your qualifications and keep your profile on file for future openings.",
      fields: [["Full name", "text", 1, "name", null, null, "Full name"], ["Email address", "email", 1, "email", null, null, "Email address"],
               ["@attach"],   // VF asks for the résumé right after the email address
               ["LinkedIn profile", "url", 0, "url", null, null, "LinkedIn profile"], ["Message", "area", 0, "", null, null, "Message"]],
      // numbered like the quote form (19 Nov): VF's own "How to reach you", then each field under its own label, so no new words
      groups: [["How to reach you", 2], [null, 1], [null, 1], [null, 1]],
      attach: { label: "Attach resume/CV", button: "Choose file", multiple: false, required: true, maxMB: 5, accept: ".pdf,.docx,.doc", note: "Max 5 MB. Allowed formats: PDF, DOCX, DOC." } }
  ];
  function fieldHtml(f, d, k) {
    var id = f.id + "-" + k, req = d[2] ? " required" : "", name = esc(d[0]), ac = d[3] ? ' autocomplete="' + d[3] + '"' : "";
    var cond = d[5] ? ' data-when="' + esc(d[5]) + '" hidden' : "", ph = d[6] ? ' placeholder="' + esc(d[6]) + '"' : "";
    var lab = '<label for="' + id + '">' + name + (d[2] ? " *" : "") + "</label>";
    var ctl = d[1] === "area" ? '<textarea id="' + id + '" name="' + name + '" rows="5" maxlength="2000"' + ph + req + "></textarea>"
      : d[1] === "select" ? null
      : '<input id="' + id + '" name="' + name + '" type="' + d[1] + '"' + ac + ph + req + ">";
    if (d[1] === "select") return '<fieldset class="vf-field wide vf-pills"' + cond + '><legend>' + name + (d[2] ? " *" : "") + '</legend><div class="vf-pill-row">' +
      d[4].map(function (t, j) { return '<label class="vf-pill"><input type="radio" id="' + id + (j ? "-" + j : "") + '" name="' + name + '" value="' + esc(t) + '"' + req + "><span>" + esc(t) + "</span></label>"; }).join("") + "</div></fieldset>";
    return '<div class="vf-field' + (d[1] === "area" ? " wide" : "") + '"' + cond + ">" + lab + ctl + "</div>";
  }
  // VF's attachment field: a button (or drop the files on it), the chosen files listed with their size, and VF's limits
  function attachHtml(f) {
    var a = f.attach, id = f.id + "-files";
    return '<div class="vf-field wide vf-attach" data-max="' + a.maxMB + '" data-accept="' + a.accept + '">' +
      '<label class="vf-attach-label" for="' + id + '">' + esc(a.label) + (a.required ? " *" : "") + "</label>" +
      '<label class="vf-drop" for="' + id + '"><input type="file" id="' + id + '" name="' + esc(a.label) + '" accept="' + a.accept + '"' + (a.multiple ? " multiple" : "") + (a.required ? " required" : "") +
      ' aria-describedby="' + id + '-note"><span class="vf-drop-btn">' + a.button + '</span><span class="vf-drop-hint">or drop ' + (a.multiple ? "them" : "it") + " here</span></label>" +
      '<ul class="vf-file-list"></ul><p class="note vf-attach-note" id="' + id + '-note">' + esc(a.note) + "</p></div>";
  }
  function formHtml(f, on) {
    var to = STUDIO[f.to], k = 0, at = 0;
    var one = function (d) { return d[0] === "@attach" ? attachHtml(f) : fieldHtml(f, d, k++); };
    var num = function (n) { return (n < 9 ? "0" : "") + (n + 1); };
    var body = f.groups ? f.groups.map(function (g, n) {
        var part = f.fields.slice(at, at += g[1]);
        return '<div class="vf-group' + (g[0] ? "" : " vf-group-solo") + '" data-group="' + n + '" id="' + f.id + "-group-" + n + '"><span class="vf-group-num" aria-hidden="true">' + num(n) + '<i class="vf-tick"></i></span>' +
          '<div class="vf-group-body">' + (g[0] ? '<h3 class="vf-group-title">' + esc(g[0]) + "</h3>" : "") + '<div class="vf-fields">' + part.map(one).join("") + "</div></div></div>";
      }).join("") : '<div class="vf-fields">' + f.fields.map(one).join("") + "</div>";
    var at2 = 0, sum = f.groups ? '<nav class="vf-sum" aria-label="' + esc(f.title) + '"><span class="vf-sum-bar" aria-hidden="true"><i></i></span><ol>' + f.groups.map(function (g, n) {
        var first = f.fields[at2]; at2 += g[1];
        return '<li><a href="#' + f.id + "-group-" + n + '" data-step="' + n + '"><span class="vf-sum-num">' + num(n) + '<i class="vf-tick"></i></span><span class="vf-sum-title">' + esc(g[0] || (first[0] === "@attach" ? f.attach.label : first[0])) + '</span><span class="vf-sum-said"></span></a></li>';
      }).join("") + "</ol></nav>" : "";
    return '<form class="vf-form' + (f.groups ? " vf-grouped" : "") + '" id="form-' + f.id + '" data-subject="' + f.subject + '" data-to="' + to + '" data-done="' + esc(f.done) + '" novalidate' + (on ? "" : " hidden") + '><h2>' + esc(f.title) + "</h2>" + (f.lead ? '<p class="lead">' + esc(f.lead) + "</p>" : "") +
      (f.groups ? '<div class="vf-body"><div class="vf-main">' + body : body) +
      '<div class="vf-final">' +
      '<div class="acts"><a class="book vf-send" href="mailto:' + to + '">' + f.send + '</a><span class="vf-status" role="status"></span></div>' +
      '<div class="vf-after" hidden><p class="lead"></p><div class="acts">' + BOOK + "</div></div>" +
      '<p class="vf-alt">Or write to <a class="link" href="mailto:' + to + '">' + to + "</a>.</p></div>" + (f.groups ? "</div>" + sum + "</div>" : "") + "</form>";
  }
  // Start: the three ways in, each a card that says what it is for; #careers opens it on the careers form (Vemir, 19 Oct)
  // the top of Start and of Careers (one page, two addresses): its title, line and button follow the choice below
  // the two ways in, side by side (Josh, 11 Nov): "Get a quote" glides to the quote form (and picks it, if another card
  // was chosen), "Book a call" opens the calendar; the cards and the form start in the first screen, under this short top
  var START_TOP = { start: ["Let’s talk AR!", "What would you like to do today?", BOOK],   // the options are right below; a second "Get a quote" here confused (Vemir, 18 Nov)
    careers: ["Careers", "Send us your resume, or choose another option below.", '<a class="link" href="#studio">Meet the team</a>'] };
  function pageStart(pick) {
    var on = FORMS.some(function (f) { return f.id === pick; }) ? pick : "quote";
    var top = START_TOP[on === "careers" ? "careers" : "start"];
    return hero({ title: top[0], lede: top[1], acts: top[2], cls: "page-hero-start" })
        .replace(/<\/section>$/, '<canvas class="line-art start-art" data-shape="' + (on === "careers" ? "sphere" : "torus") + '" aria-hidden="true"></canvas></section>') +
      '<div class="page-body page-body-start"><section class="block-sec"><p class="choose-label" id="choose-label">Choose your option:</p><div class="vf-choose" role="group" aria-labelledby="choose-label">' + FORMS.map(function (f) {
        return '<button type="button" class="vf-tab" data-form="' + f.id + '" aria-pressed="' + (f.id === on) + '"><span class="vf-tab-title">' + esc(f.tab) + '</span><span class="vf-tab-text">' + esc(f.pick) + "</span></button>"; }).join("") + "</div>" +
      FORMS.map(function (f) { return formHtml(f, f.id === on); }).join("") + "</section>" +
      sec('<h2>Rather call or write?</h2><p class="lead"><a class="link" href="mailto:' + STUDIO.email + '">' + STUDIO.email + '</a></p><p><a class="link" href="tel:' + STUDIO.tel + '">' + STUDIO.phone + "</a></p>") +
      "</div>";   // the newsletter is in the footer, once (11 Nov meeting)
  }
  // the forms: the chooser shows one form; "Send" carries what was typed into an email, once the required fields are filled
  function formMail(form) {
    var lines = [], missing = null;
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      var wrap = el.closest("[data-when]"); if (wrap && wrap.hidden) return;
      if (el.type === "radio") {
        var row = form.querySelectorAll('input[type="radio"][name="' + el.name + '"]'), pick = form.querySelector('input[type="radio"][name="' + el.name + '"]:checked');
        if (el !== row[0]) return;
        if (el.required && !pick && !missing) missing = el;
        if (pick) lines.push(el.name + ": " + pick.value);
        return;
      }
      if (el.type === "file") {
        var fl = filesOf(form);
        if (el.required && !fl.length && !missing) missing = el;
        if (fl.length) lines.push(el.name + ": " + fl.map(function (x) { return x.name; }).join(", "));
        return;
      }
      var v = el.value.trim(); if (el.required && !v && !missing) missing = el;
      if (v) lines.push(el.name + ": " + v);
    });
    var mailEl = form.querySelector('input[type="email"]'), bad = null;
    if (!missing && mailEl && mailEl.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mailEl.value.trim())) bad = mailEl;
    // the subject names the company, or the person when there's none ("Company name or N/A")
    var who = form.querySelector('[autocomplete="organization"]'), whoV = who && who.value.trim() && !/^n\/?a$/i.test(who.value.trim()) ? who.value.trim() : "";
    if (!whoV) { var nm = form.querySelector('[autocomplete="name"]') || form.querySelector('[autocomplete="given-name"]'); whoV = nm && nm.value.trim() ? nm.value.trim() : ""; }
    var href = "mailto:" + form.getAttribute("data-to") + "?subject=" + encodeURIComponent(form.getAttribute("data-subject") + (whoV ? ": " + whoV : "")) + "&body=" + encodeURIComponent(lines.join("\n") + "\n");
    return { href: href, missing: missing, bad: bad };
  }
  var FILES = new WeakMap();
  function filesOf(form) { return FILES.get(form) || []; }
  function size(b) { return b < 1048576 ? Math.max(1, Math.round(b / 1024)) + " KB" : (b / 1048576).toFixed(1) + " MB"; }
  function addFiles(form, list) {
    var box = $(".vf-attach", form); if (!box) return;
    var input = $("input[type=file]", box), max = +box.getAttribute("data-max") * 1048576, ok = box.getAttribute("data-accept").split(",");
    var have = input.multiple ? filesOf(form).slice() : [], refused = [];
    [].forEach.call(list, function (fl) {
      var ext = (fl.name.match(/\.[^.]+$/) || [""])[0].toLowerCase();
      if (ok.indexOf(ext) < 0) refused.push(fl.name + " (not an allowed format)");
      else if (fl.size > max) refused.push(fl.name + " (over " + box.getAttribute("data-max") + " MB)");
      else if (!have.some(function (h) { return h.name === fl.name && h.size === fl.size; })) have.push(fl);
    });
    if (!input.multiple) have = have.slice(-1);
    FILES.set(form, have); if (have.length) input.removeAttribute("aria-invalid");
    drawFiles(form); drawHint(form);
    $(".vf-status", form).textContent = refused.length ? "Not added: " + refused.join("; ") + "." : "";
    $(".vf-send", form).href = formMail(form).href; sumUpdate(form);
  }
  function drawFiles(form) {
    var ul = $(".vf-file-list", form); if (!ul) return;
    ul.innerHTML = filesOf(form).map(function (fl, k) {
      return '<li><span class="vf-file-name">' + esc(fl.name) + '</span><span class="vf-file-size">' + size(fl.size) + '</span><button type="button" class="vf-file-remove" data-k="' + k + '" aria-label="Remove ' + esc(fl.name) + '">Remove</button></li>';
    }).join("");
  }
  // honest about where the files go: a phone with a share sheet hands them over itself; anywhere else the email opens with the
  // answers, and the visitor adds the files there (a web page can't attach them to an email)
  function shareFiles() { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(["x"], "x.pdf", { type: "application/pdf" })] })); } catch (e) { return false; } }
  function drawHint(form) {
    var box = $(".vf-attach", form); if (!box || form.id !== "form-quote") return;
    var h = $(".vf-file-hint", box); if (!h) { h = document.createElement("p"); h.className = "vf-file-hint"; $(".vf-file-list", box).after(h); }
    h.hidden = !filesOf(form).length || shareFiles();
    h.textContent = "When you press Submit, your email opens with your answers: add these files to that email before you send it.";
  }
  document.addEventListener("change", function (e) {
    var input = e.target; if (!input.matches || !input.matches(".vf-attach input[type=file]")) return;
    addFiles(input.closest("form"), input.files); input.value = "";   // the list keeps them; the field is free for more
  });
  ["dragenter", "dragover"].forEach(function (ev) { document.addEventListener(ev, function (e) { var d = e.target.closest && e.target.closest(".vf-drop"); if (d) { e.preventDefault(); d.classList.add("over"); } }); });
  ["dragleave", "drop"].forEach(function (ev) { document.addEventListener(ev, function (e) { var d = e.target.closest && e.target.closest(".vf-drop"); if (!d) return; d.classList.remove("over");
    if (ev === "drop") { e.preventDefault(); if (e.dataTransfer && e.dataTransfer.files.length) addFiles(d.closest("form"), e.dataTransfer.files); } }); });
  function whenUpdate(form) {
    form.querySelectorAll("[data-when]").forEach(function (w) {
      var rule = w.getAttribute("data-when").split("="), src = form.querySelector('select[name="' + rule[0] + '"], input[type="radio"][name="' + rule[0] + '"]:checked');
      w.hidden = !(src && rule[1].split("|").indexOf(src.value) > -1);
    });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    var see = t.closest("[data-see-options]");
    if (see) {
      var lab = $("#choose-label"), quote = $('.vf-tab[data-form="quote"]');
      if (quote && quote.getAttribute("aria-pressed") !== "true") quote.click();
      if (lab) {
        // the page's own short glide, held frame by frame: a browser cancels a smooth scrollIntoView when late media
        // below still shifts the page, as it does right after this page opens; 124 leaves air under the fixed header
        var to = lab.getBoundingClientRect().top + window.scrollY - 124, from = window.scrollY, d = to - from, t0 = performance.now();
        if (REDUCE || !d) window.scrollTo(0, to);
        else requestAnimationFrame(function step(now) { var k = Math.min(1, (now - t0) / 450); window.scrollTo(0, from + d * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); });
        var on = $('.vf-tab[aria-pressed="true"]'); if (on) on.focus({ preventScroll: true });
      }
      return;
    }
    // a step on the card glides to its group and puts the cursor in its first field (no # change: the site routes by #)
    var step = t.closest(".vf-sum a[data-step]");
    if (step) {
      e.preventDefault();
      var grp = $("#" + step.getAttribute("href").slice(1)), first = grp && grp.querySelector("input, textarea");
      if (grp) {
        var y = grp.getBoundingClientRect().top + window.scrollY - 124;
        window.scrollTo({ top: y, behavior: REDUCE ? "auto" : "smooth" });
        if (first) first.focus({ preventScroll: true });
      }
      return;
    }
    var tab = t.closest(".vf-tab");
    if (tab) {
      document.querySelectorAll(".vf-tab").forEach(function (b) { b.setAttribute("aria-pressed", String(b === tab)); });
      document.querySelectorAll(".vf-form").forEach(function (f) { f.hidden = f.id !== "form-" + tab.getAttribute("data-form"); });
      // the address and the tab's title follow the choice, so a copied link opens the form on screen (no re-render)
      var want = tab.getAttribute("data-form") === "careers" ? "careers" : "start", cur = asked();
      if ((cur === "start" || cur === "careers") && cur !== want) {
        history.replaceState(null, "", PATHS[want] || "#" + want); seen = location.href;
        document.title = route(want).title + ", Virtual Fudge";
        var top = START_TOP[want], h1 = $("#page h1"), lede = $("#page .page-hero .plain"), acts = $("#page .page-hero .acts");   // the page's top follows too
        if (h1) h1.textContent = top[0]; if (lede) lede.textContent = top[1]; if (acts) acts.innerHTML = top[2];
        document.querySelectorAll("[data-nav]").forEach(function (a) { if (a.getAttribute("data-nav") === want) a.setAttribute("aria-current", "page"); else if (a.getAttribute("data-nav") === cur) a.removeAttribute("aria-current"); });
      }
      return;
    }
    var send = t.closest(".vf-send");
    if (send) {
      var f2 = send.closest("form"), m2 = formMail(f2), st = $(".vf-status", f2);
      if (m2.missing || m2.bad) {
        e.preventDefault();
        var el = m2.missing || m2.bad;
        // the field itself says what's wrong too, for screen readers; the mark goes once it's answered
        f2.querySelectorAll("[aria-invalid]").forEach(function (x) { x.removeAttribute("aria-invalid"); }); el.setAttribute("aria-invalid", "true");
        el.focus(); st.textContent = m2.missing ? "Please answer: " + m2.missing.name + (/\?$/.test(m2.missing.name) ? "" : ".") : "Please check your email address.";
        return;
      }
      send.href = m2.href; st.textContent = "";
      var after = $(".vf-after", f2), done = f2.getAttribute("data-done"), fl = filesOf(f2);
      if (fl.length) {
        var names = fl.map(function (x) { return x.name; }).join(", "), to = f2.getAttribute("data-to");
        var canShare = false; try { canShare = !!(navigator.canShare && navigator.canShare({ files: fl })); } catch (err) { canShare = false; }
        if (canShare) {
          e.preventDefault();
          var body = decodeURIComponent(m2.href.split("&body=")[1] || "");
          navigator.share({ files: fl, title: f2.getAttribute("data-subject"), text: "To: " + to + "\n\n" + body }).then(function () {
            $(".lead", after).textContent = "Sent from your share sheet with " + (fl.length > 1 ? "your files" : names) + ". If it didn’t go to " + to + ", write to us there."; after.hidden = false;
          }).catch(function (err) {
            if (err && err.name === "AbortError") return;   // the visitor closed the sheet: nothing to say
            $(".lead", after).innerHTML = esc("This browser can’t hand files to your email app. Open your email with your answers, then add " + names + " before you send it.") +
              ' <a class="link" href="' + esc(m2.href) + '">Open your email</a>'; after.hidden = false;
          });
          return;
        }
        done = "Your email app opened with your answers. Add " + names + " to that email before you send it: a web page can’t attach files for you.";
      }
      $(".lead", after).textContent = done; after.hidden = false;
    }
    var rm = t.closest(".vf-file-remove");
    if (rm) {
      var f3 = rm.closest("form"), k3 = +rm.getAttribute("data-k"), list = filesOf(f3).slice(); list.splice(k3, 1); FILES.set(f3, list); drawFiles(f3); drawHint(f3); $(".vf-send", f3).href = formMail(f3).href; sumUpdate(f3);
      // the button just went with its file: focus moves to the next file's Remove, or back to the field once the list is empty
      var rest = f3.querySelectorAll(".vf-file-remove"), next = rest[Math.min(k3, rest.length - 1)] || $(".vf-attach input[type=file]", f3);
      if (next) next.focus();
      return;
    }
  });
  function sumUpdate(form) {
    var sum = $(".vf-sum", form); if (!sum) return;
    var need = 0, have = 0;
    form.querySelectorAll(".vf-group").forEach(function (g) {
      var n = g.getAttribute("data-group"), gNeed = 0, gHave = 0, gAny = 0, said = [];
      g.querySelectorAll("input, textarea").forEach(function (el) {
        if (el.closest("[data-when]") && el.closest("[data-when]").hidden) return;
        if (el.type === "radio") {
          if (el !== g.querySelector('input[type="radio"][name="' + el.name + '"]')) return;
          var pk = g.querySelector('input[type="radio"][name="' + el.name + '"]:checked');
          if (el.required) { gNeed++; if (pk) gHave++; } if (pk) { gAny = 1; said.push(pk.value); } return;
        }
        if (el.type === "file") { var fl = filesOf(form); if (el.required) { gNeed++; if (fl.length) gHave++; } if (fl.length) { gAny = 1; said.push(fl.map(function (x) { return x.name; }).join(", ")); } return; }
        var v = el.value.trim(); if (el.required) { gNeed++; if (v) gHave++; } if (v) gAny = 1;
        if (!v || el.tagName === "TEXTAREA" || el.type === "email" || el.type === "tel") return;
        if (el.getAttribute("autocomplete") === "family-name" && said.length && g.querySelector('[autocomplete="given-name"]').value.trim()) said[said.length - 1] += " " + v; else said.push(v);
      });
      need += gNeed; have += gHave;
      // a group of optional fields (careers' LinkedIn, Message) ticks once something is in it
      var ok = gNeed ? gHave === gNeed : !!gAny, a = $('a[data-step="' + n + '"]', sum);
      g.classList.toggle("is-done", ok); if (a) { a.classList.toggle("is-done", ok); $(".vf-sum-said", a).textContent = said.join(" · "); }
    });
    $(".vf-sum-bar i", sum).style.transform = "scaleX(" + (need ? have / need : 0) + ")";
  }
  document.addEventListener("input", function (e) { var form = e.target.closest && e.target.closest(".vf-form"); if (!form) return; whenUpdate(form); $(".vf-send", form).href = formMail(form).href;
    if (e.target.type === "radio") form.querySelectorAll('input[type="radio"][name="' + e.target.name + '"]').forEach(function (r) { r.removeAttribute("aria-invalid"); });
    else if (e.target.value && e.target.value.trim()) e.target.removeAttribute("aria-invalid");
    sumUpdate(form); });
  document.addEventListener("change", function (e) { var form = e.target.closest && e.target.closest(".vf-form"); if (form) { whenUpdate(form); sumUpdate(form); } });

  // virtualfudge.com's privacy policy, word for word (the pop-up on its homepage, read 7 Oct 2026; docs/source/vf-site/privacy-policy.md).
  // Only VF's own slip is mended: the "Third Party Privacy Policies" heading also opened its first paragraph.
  // Its headings are set in this site's sentence case, like every other heading (19 Oct). Since Vemir's notes of 19 Oct its
  // grammar and punctuation are mended too, never its meaning; legal should still read it before launch (docs/TK.md).
  var PRIVACY = [
    ["", ["At Virtual Fudge, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains the types of information that are collected and recorded by Virtual Fudge and how we use them.",
      "If you have additional questions or require more information about our Privacy Policy, do not hesitate to <a class=\"link\" href=\"#contact\">contact us</a>."]],
    ["Log files", ["Virtual Fudge follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as part of hosting services’ analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users’ movement on the website, and gathering demographic information."]],
    ["Cookies and web beacons", ["Like any other website, Virtual Fudge uses “cookies.” These cookies are used to store information including visitors’ preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users’ experience by customizing our web page content based on visitors’ browser type and/or other information."]],
    ["Privacy policies", ["The Noyah Cosmetics AR app respects your privacy.",
      "We only collect the same basic information as a standard online purchase: your login and order history. You can find our full privacy policy on this page. Any additional data used by the AR features (like the virtual try-on) stays on your device. We don’t collect or share it. For example, the Noyah Cosmetics AR app uses a selfie AR feature using ARKit and ARCore true-depth technology to recognize users’ face data so users can try cosmetics on their face in real time, then capture a selfie to share or save for later.",
      "This information is not transmitted or stored by us."]],
    ["Third-party privacy policies", ["Virtual Fudge’s Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt out of certain options.",
      "Third-party websites, ad servers, or ad networks use technologies like cookies, JavaScript, or web beacons that are used in their respective advertisements and links that appear on Virtual Fudge, which are sent directly to users’ browsers. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.",
      "You can choose to disable cookies through your individual browser options. More detailed information about cookie management with specific web browsers can be found at the browsers’ respective websites.",
      "Note that Virtual Fudge has no access to or control over cookies that are used by third-party advertisers."]],
    ["Children’s information", ["Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.",
      "Virtual Fudge does not knowingly collect any Personally Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately, and we will do our best to promptly remove such information from our records."]],
    ["Online privacy policy only", ["This Privacy Policy applies only to our online activities and is valid for visitors to our website with regard to the information that they shared and/or collect in Virtual Fudge. This policy is not applicable to any information collected offline or via channels other than this website."]],
    ["Consent", ["By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions."]]
  ];
  function pageLegal() {
    return hero({ title: "Privacy policy", lede: PRIVACY[0][1][0], acts: '<p class="plain">' + PRIVACY[0][1][1] + "</p>" }) +
      '<div class="page-body">' + PRIVACY.slice(1).map(function (sec) {
        return '<section class="block-sec"><h2>' + sec[0] + "</h2>" + sec[1].map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</section>";
      }).join("") +
      // what this page itself does that VF's policy can't cover: the finale sends the visitor's line to Claude
      '<section class="block-sec"><h2>Cut me a sketch</h2><p>If you use “Cut me a sketch,” the line you type is sent to Claude, Anthropic’s AI model, so it can write the sketch. A sketch link carries the sketch in the link itself; nothing is saved on a server.</p></section></div>';
  }

  /* ---------- the clips: they play while on screen, always silent, and never against data saver (on every computer whatever
     its motion setting, 28 Oct) ---------- */
  var autoplay = !(navigator.connection && navigator.connection.saveData);
  function srcFor(v) {
    if (v.getAttribute("src") || !v.dataset.src) return;
    v.src = v.dataset.src;
    // a host that can't answer byte ranges keeps Safari from playing a file in place; then the clip plays from memory
    v.addEventListener("error", function once() {
      v.removeEventListener("error", once);
      if (v.dataset.blob) return; v.dataset.blob = "1";
      fetch(v.dataset.src).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) {
        if (b) { v.src = URL.createObjectURL(b); if (v.dataset.seen && !v.dataset.stopped) tryPlay(v); } }).catch(function () {});
    });
  }
  function tryPlay(v) { srcFor(v); var p = v.play(); if (p && p.catch) p.catch(function () { syncBtn(v); }); }
  function syncBtn(v) {
    var b = v.parentNode.querySelector(".clip-toggle"); if (!b) return;
    b.classList.toggle("on", !v.paused); b.setAttribute("aria-label", (v.paused ? "Play" : "Pause") + " the clip: " + v.getAttribute("aria-label"));
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting && e.intersectionRatio >= 0.35) { v.dataset.seen = "1"; if (autoplay && !v.dataset.stopped) tryPlay(v); }
      else { delete v.dataset.seen; if (!v.paused) v.pause(); }
    });
  }, { threshold: [0, 0.35, 0.7] }) : null;
  // back from another tab: what is on screen picks up where it was
  document.addEventListener("visibilitychange", function () {
    if (document.hidden || !autoplay) return;
    document.querySelectorAll("video[data-seen]").forEach(function (v) { if (!v.dataset.stopped && v.paused && !v.closest(".reel")) tryPlay(v); });
  });
  function wireClips(root) {
    root.querySelectorAll(".press-video").forEach(function (v) { if (!v.getAttribute("src")) srcFor(v); });
    root.querySelectorAll("video[data-src]:not(.press-video)").forEach(function (v) {
      if (v.dataset.wired) return; v.dataset.wired = "1";
      v.addEventListener("play", function () { syncBtn(v); }); v.addEventListener("pause", function () { syncBtn(v); });
      if (io) io.observe(v); else if (autoplay) tryPlay(v);
      syncBtn(v);
    });
  }
  // the galleries: every picture keeps its shape, each row is one height and ends flush. Rows are chosen together (the
  // breaks that keep every row nearest the target height), so no row is squeezed to fit a straggler.
  function justify(g) {
    var W = g.clientWidth; if (!W) return;
    var gap = parseFloat(getComputedStyle(g).columnGap) || 10, H = W < 560 ? 124 : Math.min(300, Math.max(150, window.innerWidth * 0.21));
    var els = [].slice.call(g.children), r = els.map(function (el) { return parseFloat(el.style.getPropertyValue("--r")) || 1; }), n = els.length;
    var best = [0], cut = [0], i, j, q, sum;
    for (i = 1; i <= n; i++) {
      best[i] = Infinity;
      for (j = i - 1, sum = 0; j >= 0; j--) {
        sum += r[j];
        var h = (W - gap * (i - j - 1)) / sum;
        if (h < H * 0.45) break;
        var cost = best[j] + (h - H) * (h - H) * (h < H ? 3 : i === n ? 0.35 : 1);   // small rows cost most; the last row may stand a little taller
        if (cost < best[i]) { best[i] = cost; cut[i] = j; }
      }
    }
    for (i = n; i > 0; i = cut[i]) {
      for (q = cut[i], sum = 0; q < i; q++) sum += r[q];
      var count = i - cut[i], fit = (W - gap * (count - 1)) / sum, ht = Math.min(fit, H * 1.6), used = 0;
      for (q = cut[i]; q < i; q++) {
        var w = q === i - 1 && ht === fit ? W - gap * (count - 1) - used - 0.5 : Math.floor(r[q] * ht * 100) / 100;
        used += w; els[q].style.flex = "none"; els[q].style.width = w + "px"; els[q].style.height = ht + "px";
      }
    }
  }
  var ro = "ResizeObserver" in window ? new ResizeObserver(function (es) { es.forEach(function (e) { justify(e.target); }); }) : null;
  function wireGalleries(root) { root.querySelectorAll(".gallery").forEach(function (g) { justify(g); if (ro) ro.observe(g); }); }
  // a hyphenated word in a heading stays whole, as "mind-bogglingly" does in the homepage's headline: a phone would
  // otherwise break "AR-guided" or "app-based" at its hyphen (20 Oct); captions too, where "life-like" broke in a narrow column
  function keepHyphens(root) {
    root.querySelectorAll("h1, h2, h3, .card-title, .vf-tab-title, figcaption").forEach(function (h) {
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = [], n;
      while ((n = w.nextNode())) if (/\S-\S/.test(n.textContent) && !(n.parentNode.classList && n.parentNode.classList.contains("nw"))) nodes.push(n);
      nodes.forEach(function (t) {
        var f = document.createDocumentFragment();
        t.textContent.split(/(\S*\S-\S\S*)/).forEach(function (part, k) {
          if (!part) return;
          if (k % 2) { var s = document.createElement("span"); s.className = "nw"; s.textContent = part; f.appendChild(s); }
          else f.appendChild(document.createTextNode(part));
        });
        t.parentNode.replaceChild(f, t);
      });
    });
  }
  if (!ro) window.addEventListener("resize", function () { document.querySelectorAll(".gallery").forEach(justify); });
  // the Projects finder: the frame locks onto one clip, plays it, names it, and moves on every few seconds (not under reduced
  // motion: there it stays until a hover or a focus moves it); off screen or in a background tab it waits
  var finderTimer = 0, finderStop = null;
  function wireFinder(root) {
    if (finderStop) { finderStop(); finderStop = null; }
    var f = $(".finder", root); if (!f) return;
    var clips = [].slice.call(f.querySelectorAll(".finder-clip")), lock = $(".finder-lock", f), name = $(".finder-name", f), cur = -1, held = false, seen = true;
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function to(k) {
      if (k === cur) return;
      var a = clips[k], pad = 7;
      clips.forEach(function (c, j) { c.classList.toggle("on", j === k); var v = $("video", c); if (j !== k && !v.paused) v.pause(); });
      lock.style.transform = "translate(" + (a.offsetLeft - pad) + "px, " + (a.offsetTop - pad) + "px)";
      lock.style.width = a.offsetWidth + 2 * pad + "px"; lock.style.height = a.offsetHeight + 2 * pad + "px";
      lock.classList.remove("scan"); void lock.offsetWidth; lock.classList.add("scan");
      name.textContent = a.dataset.name; cur = k;
      var v = $("video", a);
      if (autoplay && seen) { if (!v.getAttribute("src")) v.src = v.dataset.finderSrc; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function tick() { if (!held && seen && !document.hidden) to((cur + 1) % clips.length); }
    clips.forEach(function (c, k) {
      c.addEventListener("mouseenter", function () { held = true; to(k); });
      c.addEventListener("mouseleave", function () { held = false; });
      c.addEventListener("focus", function () { held = true; to(k); });
      c.addEventListener("blur", function () { held = false; });
    });
    var io2 = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      seen = es[0].isIntersecting;
      var v = cur > -1 && $("video", clips[cur]);
      if (v) { if (!seen) v.pause(); else if (autoplay && v.getAttribute("src")) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
    }) : null;
    if (io2) io2.observe(f);
    function place() { var k = cur; cur = -1; to(k < 0 ? 0 : k); }
    window.addEventListener("resize", place);
    requestAnimationFrame(place);
    if (!still) finderTimer = setInterval(tick, 5200);
    finderStop = function () { clearInterval(finderTimer); window.removeEventListener("resize", place); if (io2) io2.disconnect(); clips.forEach(function (c) { $("video", c).pause(); }); };
  }
  // the pages build in as they scroll (Josh, 28 Oct: "more dynamic", "integrate media with animations to make more clearly
  // AR"): a row of points, steps or chips comes up one after another; a photo or a clip comes into view as a phone's AR frame
  // finds it, brackets closing on it and one scan line passing. Never under reduced motion; without the observer, all just there
  var revealIo = null;
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // line drawings that turn slowly (after the wireframes in VF's decks, "the sweetest season"): a torus or a sphere in thin
  // ink lines on the paper, drawn only while on screen; still under reduced motion
  var ART = [], artIO = null, artRaf = 0;
  function artShape(kind) {
    var L = [], i, j, a, t, N = 64;
    if (kind === "torus") {
      var R = 1, r = .46;
      for (i = 0; i < 22; i++) { a = i / 22 * Math.PI * 2; var c = []; for (j = 0; j <= N; j++) { t = j / N * Math.PI * 2; c.push([(R + r * Math.cos(t)) * Math.cos(a), (R + r * Math.cos(t)) * Math.sin(a), r * Math.sin(t)]); } L.push(c); }
      [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach(function (t0) { var c = []; for (j = 0; j <= N * 2; j++) { a = j / (N * 2) * Math.PI * 2; c.push([(R + r * Math.cos(t0)) * Math.cos(a), (R + r * Math.cos(t0)) * Math.sin(a), r * Math.sin(t0)]); } L.push(c); });
    } else {
      for (i = 0; i < 9; i++) { a = i / 9 * Math.PI; var m = [], m2 = []; for (j = 0; j <= N; j++) { t = .12 + j / N * (Math.PI - .24); m.push([Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), Math.cos(t)]); m2.push([-Math.sin(t) * Math.cos(a), -Math.sin(t) * Math.sin(a), Math.cos(t)]); } L.push(m2); L.push(m); }
      for (i = 1; i < 8; i++) { var z = Math.cos(i / 8 * Math.PI), rr = Math.sin(i / 8 * Math.PI), p2 = []; for (j = 0; j <= N; j++) { t = j / N * Math.PI * 2; p2.push([rr * Math.cos(t), rr * Math.sin(t), z]); } L.push(p2); }
    }
    return L;
  }
  function bookLines(time) {
    var L = [], N = 24, H = .78, W = 1.05, i, j;
    function page(prof, rows, cols) {   // prof(u) -> [x, z]; rows: ruled lines across the page; cols: lines along the spine
      var P = []; for (j = 0; j <= N; j++) P.push(prof(j / N));
      [-H, H].concat(rows).forEach(function (v) { L.push(P.map(function (q) { return [q[0], v, q[1]]; })); });
      cols.forEach(function (u) { var q = prof(u); L.push([[q[0], -H, q[1]], [q[0], H, q[1]]]); });
    }
    function bend(angle, lift) {   // walk out from the spine in 12 steps, each at angle(step)
      return function (u) { var x = 0, z = 0, s, n = Math.round(u * 12); for (s = 1; s <= n; s++) { var a = angle(s / 12); x += Math.cos(a) * W / 12; z += Math.sin(a) * W / 12; } return [x, z + lift]; };
    }
    var ruled = []; for (i = 0; i < 9; i++) ruled.push(-.58 + i * .145);
    for (i = 0; i < 3; i++) [0, 1].forEach(function (left) {
      var lift = .42 - i * .08, f = bend(function (u) { var a = lift * Math.pow(1 - u, 2.2); return left ? Math.PI - a : a; }, -i * .018);
      page(f, i ? [] : ruled, [1]);
    });
    var t = (time * .000045) % 1, e = t < .7 ? (1 - Math.cos(t / .7 * Math.PI)) / 2 : 1, th = .12 + e * (Math.PI - .24);
    if (t < .7) page(bend(function (u) { return th + Math.sin(u * Math.PI) * .32 * Math.sin(e * Math.PI); }, .03), ruled.filter(function (v, k) { return k % 2 === 0; }), []);
    [1, -1].forEach(function (sd) { L.push([[0, -H - .06, -.1], [sd * (W + .06), -H - .06, -.1], [sd * (W + .06), H + .06, -.1], [0, H + .06, -.1]]); });
    L.push([[0, -H - .06, -.1], [0, H + .06, -.1]]);
    [[-.78, .55, 0], [-.41, .9, 2.1], [-.08, .4, 4.3], [.3, 1, 1.2], [.66, .62, 3.3], [.9, .35, 5.1]].forEach(function (d) {
      var len = .12 + d[1] * .55 * (.62 + .38 * Math.sin(time * .00055 + d[2])), y = H + .06, r = .028 + d[1] * .018, c = [];
      L.push([[d[0] - r * .7, y, -.1], [d[0] - r * .7, y, -.1 - len], [d[0] + r * .7, y, -.1 - len], [d[0] + r * .7, y, -.1]]);
      for (j = 0; j <= 16; j++) { var q = j / 16 * Math.PI * 2; c.push([d[0] + Math.cos(q) * r, y, -.1 - len - r + Math.sin(q) * r]); }
      L.push(c);
    });
    return L;
  }
  // one drawing per industry, beside its call to action (Vemir, 18 Nov: "a nice design on the right here for all of them,
  // those wireframe things from our decks"): drawn in code in the decks' copper line, after their gears, terrain, grid boxes
  // and wave. z is up; each returns its lines for the moment `time`. up: turns about its own upright axis (else it sways)
  function circ(cx, cy, cz, r, n, f) { var c = [], j; for (j = 0; j <= n; j++) { var t = j / n * Math.PI * 2; c.push(f ? f(t) : [cx + r * Math.cos(t), cy + r * Math.sin(t), cz]); } return c; }
  function boxLines(L, x0, x1, y0, y1, z0, z1, k) {   // a box ruled into a grid of k on each side face (the decks' grid boxes)
    var i, u; for (i = 0; i <= k; i++) {
      u = i / k; var x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, z = z0 + (z1 - z0) * u;
      L.push([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [x0, y0, z]]);
      L.push([[x, y0, z0], [x, y0, z1]], [[x, y1, z0], [x, y1, z1]], [[x0, y, z0], [x0, y, z1]], [[x1, y, z0], [x1, y, z1]]);
      if (i % k === 0) L.push([[x, y0, z1], [x, y1, z1]], [[x0, y, z1], [x1, y, z1]]);
    }
  }
  function ico(freq, rad) {   // an icosahedron's edges, each face cut into freq² and pushed out onto the sphere
    var p = (1 + Math.sqrt(5)) / 2, V = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]];
    var F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    var L = [], seen = {};
    function pt(a, b, c, i, j) { var w = freq - i - j, q = [0, 1, 2].map(function (d) { return (a[d] * w + b[d] * i + c[d] * j) / freq; }), m = Math.hypot(q[0], q[1], q[2]); return q.map(function (d) { return d / m * rad; }); }
    function edge(P, Q) { var key = [P, Q].map(function (v) { return v.map(function (d) { return d.toFixed(3); }).join(","); }).sort().join("|"); if (!seen[key]) { seen[key] = 1; L.push([P, Q]); } }
    F.forEach(function (f) {
      var a = V[f[0]], b = V[f[1]], c = V[f[2]], i, j;
      for (i = 0; i < freq; i++) for (j = 0; j < freq - i; j++) {
        var A = pt(a, b, c, i, j), B = pt(a, b, c, i + 1, j), C = pt(a, b, c, i, j + 1);
        edge(A, B); edge(B, C); edge(C, A);
      }
    });
    return L;
  }
  function gear(cx, cy, R, n, rot, L) {   // a toothed wheel, front and back faces, triangulated to its hub like the decks' gears
    var o = [], k, h = R * .2, hub = R * .38, d = .09;
    for (k = 0; k < n * 4; k++) { var a = rot + k / (n * 4) * Math.PI * 2, r = (k % 4 === 1 || k % 4 === 2) ? R + h : R; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    [-d, d].forEach(function (z) {
      L.push(o.concat([o[0]]).map(function (q) { return [q[0], q[1], z]; }));
      L.push(circ(cx, cy, z, hub, 24));
      o.forEach(function (q, j) { if (j % 2 === 0) { var a = Math.atan2(q[1] - cy, q[0] - cx); L.push([[cx + hub * Math.cos(a), cy + hub * Math.sin(a), z], [q[0], q[1], z]]); } });
    });
    o.forEach(function (q, j) { if (j % 4 === 1 || j % 4 === 2) L.push([[q[0], q[1], -d], [q[0], q[1], d]]); });
  }
  var SHAPES = {
    // retail: a cut gem, table and girdle, turning
    gem: { up: 1, f: function () {
      var L = [], n = 16, T = [], G = [], j;
      for (j = 0; j < n; j++) { var a = j / n * Math.PI * 2; G.push([.95 * Math.cos(a), .95 * Math.sin(a), .12]); if (j % 2 === 0) T.push([.52 * Math.cos(a + Math.PI / n), .52 * Math.sin(a + Math.PI / n), .52]); }
      L.push(G.concat([G[0]]), T.concat([T[0]]), G.map(function (q) { return [q[0], q[1], .02]; }).concat([[G[0][0], G[0][1], .02]]));
      T.forEach(function (t, i) { L.push([G[(i * 2 + n - 1) % n], t, G[(i * 2 + 1) % n]], [t, G[i * 2]]); });
      G.forEach(function (g) { L.push([[g[0], g[1], .02], [g[0] * .45, g[1] * .45, -.42], [0, 0, -.98]]); });
      return L;
    } },
    // CPG: a package, its sides ruled into a grid
    box: { up: 1, tilt: 1.0, f: function () { var L = []; boxLines(L, -.62, .62, -.62, .62, -.62, .62, 4); return L; } },
    // healthcare: a double helix, its rungs between
    helix: { up: 1, f: function () {
      var L = [], A = [], B = [], j, N = 120;
      for (j = 0; j <= N; j++) { var z = -1.05 + j / N * 2.1, t = z * 4.2; A.push([.42 * Math.cos(t), .42 * Math.sin(t), z]); B.push([.42 * Math.cos(t + Math.PI), .42 * Math.sin(t + Math.PI), z]); }
      L.push(A, B, A.map(function (q) { return [q[0] * .86, q[1] * .86, q[2]]; }), B.map(function (q) { return [q[0] * .86, q[1] * .86, q[2]]; }));
      for (j = 0; j <= N; j += 6) L.push([A[j], [A[j][0] * .1, A[j][1] * .1, A[j][2]], B[j]]);
      return L;
    } },
    // sports: a ball, cut into triangles
    ball: { up: 1, f: function () { return ico(3, 1); } },
    // museums: an amphora turned on a wheel, two handles
    vase: { up: 1, f: function () {
      var K = [[-1, .26], [-.9, .2], [-.6, .36], [-.2, .56], [.15, .5], [.45, .26], [.62, .17], [.85, .18], [1, .3]];
      var L = [], prof = function (z) { for (var q = 1; q < K.length; q++) if (z <= K[q][0]) { var u = (z - K[q - 1][0]) / (K[q][0] - K[q - 1][0]), e = u * u * (3 - 2 * u); return K[q - 1][1] + (K[q][1] - K[q - 1][1]) * e; } return K[K.length - 1][1]; };
      var i, j, M = 40, zs = []; for (j = 0; j <= M; j++) zs.push(-1 + j / M * 2);
      for (i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2; L.push(zs.map(function (z) { return [prof(z) * Math.cos(a), prof(z) * Math.sin(a), z]; })); }
      for (j = 0; j <= M; j += 4) L.push(circ(0, 0, zs[j], prof(zs[j]), 40));
      [1, -1].forEach(function (s) { var c = []; for (j = 0; j <= 20; j++) { var t = j / 20 * Math.PI; c.push([s * (.18 + .3 * Math.sin(t)), 0, .72 - .42 * (1 - Math.cos(t)) / 2]); } L.push(c); });
      return L;
    } },
    // marketing and events: a ring of attention around one point
    rings: { up: 1, live: 1, tilt: .92, f: function (time) {
      var L = ico(1, .34).map(function (l) { return l.map(function (q) { return [q[0], q[1], q[2] + .25]; }); }), k;
      for (k = 0; k < 5; k++) { var p = (time * .0001 + k / 5) % 1; L.push(circ(0, 0, -.3, .42 + p * .78, 72)); }
      L.push([[0, 0, -.09], [0, 0, -.3]], circ(0, 0, -.3, .2, 32));
      return L;
    } },
    // training: grid blocks rising step by step
    blocks: { up: 1, sway: 1, tilt: 1.3, f: function () {
      var L = []; boxLines(L, -.9, -.3, -.4, .4, -.6, -.2, 3); boxLines(L, -.3, .3, -.4, .4, -.6, .15, 3); boxLines(L, .3, .9, -.4, .4, -.6, .5, 3);
      return L;
    } },
    // tourism: mountains, triangulated, the way the decks draw them
    terrain: { live: 1, tilt: 1.12, f: function (time) {
      var L = [], N = 16, i, j, P = [], pk = [[-.35, .1, .95], [.35, -.25, .7], [.7, .45, .45], [-.75, -.5, .4]];
      for (i = 0; i <= N; i++) { P.push([]); for (j = 0; j <= N; j++) {
        var x = -1.2 + i / N * 2.4, y = -1.2 + j / N * 2.4, z = -.35 + .03 * Math.sin(x * 4 + time * .0005) * Math.cos(y * 3);
        pk.forEach(function (p) { var d = Math.hypot(x - p[0], y - p[1]); z += p[2] * Math.max(0, 1 - d / .55); });
        P[i].push([x, y, z]); } }
      for (i = 0; i <= N; i++) { L.push(P[i]); L.push(P.map(function (r) { return r[i]; })); }
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) L.push([P[i][j], P[i + 1][j + 1]]);
      return L;
    } },
    // gaming: a twenty-sided die, tumbling
    die: { up: 1, tumble: 1, f: function () { return ico(1, 1); } },
    // entertainment: a wave rolling through a sheet of light
    wave: { live: 1, tilt: 1.05, f: function (time) {
      var L = [], i, j, NX = 26, NY = 12, P = [];
      for (i = 0; i <= NX; i++) { P.push([]); for (j = 0; j <= NY; j++) {
        var x = -1.35 + i / NX * 2.7, y = -.8 + j / NY * 1.6;
        P[i].push([x, y, .22 * Math.sin(x * 3.2 - time * .0011 + y * 1.4) * Math.cos(y * 1.7) + .18 * Math.exp(-Math.pow((x - .35 * Math.sin(time * .0003)) / .35, 2))]); } }
      for (i = 0; i <= NX; i++) L.push(P[i]);
      for (j = 0; j <= NY; j++) L.push(P.map(function (r) { return r[j]; }));
      return L;
    } },
    // real estate: a house drawn as a frame, its floor ruled
    house: { up: 1, sway: 1, tilt: 1.25, f: function () {
      var L = [], w = .7, d = .55, z0 = -.6, z1 = .15, zr = .65, i;
      boxLines(L, -w, w, -d, d, z0, z1, 4);
      L.push([[-w, -d, z1], [-w, 0, zr], [-w, d, z1]], [[w, -d, z1], [w, 0, zr], [w, d, z1]], [[-w, 0, zr], [w, 0, zr]]);
      for (i = 1; i < 4; i++) { var x = -w + i / 4 * 2 * w; L.push([[x, -d, z1], [x, 0, zr], [x, d, z1]]); }
      L.push([[-.15, -d - .001, z0], [-.15, -d - .001, -.35], [.15, -d - .001, -.35], [.15, -d - .001, z0]]);
      return L;
    } },
    // manufacturing: three gears turning together
    gears: { live: 1, tilt: .42, f: function (time) {
      var L = [], a = time * .00025;
      gear(-.42, .28, .5, 10, a, L); gear(.5, .14, .36, 7, -a * 10 / 7 + .19, L); gear(.12, -.68, .3, 6, -a * 10 / 6 + .3, L);
      return L;
    } },
    // education: a small world and its orbits, a moon on each
    orbits: { up: 1, live: 1, f: function (time) {
      var L = artShape("sphere").map(function (l) { return l.map(function (q) { return [q[0] * .34, q[1] * .34, q[2] * .34]; }); });
      [[1.05, .35, 0, .00034], [.8, -.6, 1.2, .0005], [1.25, .15, 2.4, .00022]].forEach(function (o) {
        var ct = Math.cos(o[1]), st = Math.sin(o[1]), rot = function (t, r) { var x = r * Math.cos(t + o[2]), y = r * Math.sin(t + o[2]); return [x, y * ct, y * st]; };
        L.push(circ(0, 0, 0, 0, 96, function (t) { return rot(t, o[0]); }));
        var m = rot(time * o[3] * 6, o[0]); L.push(circ(0, 0, 0, 0, 20, function (t) { return [m[0] + .055 * Math.cos(t), m[1] + .055 * Math.sin(t) * ct, m[2] + .055 * Math.sin(t) * st]; }));
      });
      return L;
    } }
  };
  var IND_ART = { retail: "gem", cpg: "box", medicine: "helix", sports: "ball", events: "rings", museums: "vase", training: "blocks",
    tourism: "terrain", gaming: "die", entertainment: "wave", realestate: "house", manufacturing: "gears", education: "orbits" };
  function artDraw(o, time) {
    var cv = o.cv, r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
    if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var x = cv.getContext("2d"); x.clearRect(0, 0, W, H);
    var book = o.kind === "book", sh = SHAPES[o.kind], spin = book ? Math.sin(time * .00009) * .14 : time * .00011 + o.seed, tilt = book ? .9 : o.kind === "torus" ? 1.08 : .42 + Math.sin(time * .00007) * .08;
    if (sh) { spin = sh.up && !sh.sway ? time * .00012 + .6 : sh.sway ? .62 + Math.sin(time * .0001) * .3 : .5 + Math.sin(time * .00009) * .32; tilt = sh.tilt || (sh.tumble ? 1.1 + Math.sin(time * .0002) * .35 : 1.22); }
    var cz = Math.cos(spin), sz = Math.sin(spin), cx = Math.cos(tilt), sx = Math.sin(tilt), PV = sh ? 8 : 3.2;
    var S = Math.min(W, H) * (book ? .31 : sh ? .34 : o.kind === "torus" ? .34 : .4), X0 = W / 2, Y0 = H * (book ? .5 : .5);
    x.lineWidth = dpr; x.strokeStyle = book || sh ? "rgba(122, 66, 30, .42)" : "rgba(26, 13, 5, .16)"; x.lineJoin = "round";
    (book ? bookLines(time) : sh && sh.live ? sh.f(time) : o.lines).forEach(function (l) {
      x.beginPath();
      l.forEach(function (q, k) {
        var x1 = q[0] * cz - q[1] * sz, y1 = q[0] * sz + q[1] * cz, z1 = q[2];
        var y2 = y1 * cx - z1 * sx, z2 = y1 * sx + z1 * cx, f = PV / (PV + z2);
        var px = X0 + x1 * S * f, py = Y0 + y2 * S * f;
        if (k) x.lineTo(px, py); else x.moveTo(px, py);
      });
      x.stroke();
    });
  }
  function artLoop(time) {
    artRaf = 0; var any = false;
    ART.forEach(function (o) { if (o.on && document.contains(o.cv)) { artDraw(o, time); any = true; } });
    ART = ART.filter(function (o) { return document.contains(o.cv); });
    if (any && !REDUCE) artRaf = requestAnimationFrame(artLoop);
  }
  function wireArt(root) {
    var cvs = root.querySelectorAll("canvas.line-art:not([data-on])");
    if (!cvs.length) return;
    if (!artIO && "IntersectionObserver" in window) artIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { ART.forEach(function (o) { if (o.cv === e.target) o.on = e.isIntersecting; }); });
      if (!artRaf) artRaf = requestAnimationFrame(artLoop);
    }, { rootMargin: "120px 0px" });
    [].forEach.call(cvs, function (cv, k) {
      cv.setAttribute("data-on", "");
      var sh = cv.getAttribute("data-shape"), o = { cv: cv, kind: sh === "torus" || sh === "book" || SHAPES[sh] ? sh : "sphere", seed: k * 1.7, on: !artIO };
      o.lines = o.kind === "book" || (SHAPES[sh] && SHAPES[sh].live) ? [] : SHAPES[sh] ? SHAPES[sh].f(0) : artShape(o.kind); ART.push(o);
      if (artIO) artIO.observe(cv);
      if (REDUCE) requestAnimationFrame(function () { artDraw(o, o.kind === "book" ? 9000 : 0); });
    });
    if (!artRaf) artRaf = requestAnimationFrame(artLoop);
  }
  // an industry's figures count up as they come in (backlog F, 19 Nov): the first number in each runs from 0 to its value in
  // step with the card's own fade (80 ms apart), the rest of the text ("%", "×", "/10", "≤", "+") stays as written, and the
  // last frame writes the original text back, so the words are exactly VF's. Never under reduced motion (wireReveal returns first)
  function countFigs(list) {
    [].forEach.call(list.querySelectorAll(".fig"), function (f, k) {
      var txt = f.textContent, m = /\d+(?:\.\d+)?/.exec(txt); if (!m) return;
      var to = parseFloat(m[0]), dp = (m[0].split(".")[1] || "").length, a = txt.slice(0, m.index), b = txt.slice(m.index + m[0].length);
      var t0 = performance.now() + k * 80 + 120, dur = 1100;
      f.classList.add("counting"); f.textContent = a + (0).toFixed(dp) + b;
      (function step(now) {
        if (!f.isConnected) return;
        var t = Math.min(1, Math.max(0, (now - t0) / dur)), e = 1 - Math.pow(1 - t, 3);
        if (t < 1) { f.textContent = a + (to * e).toFixed(dp) + b; requestAnimationFrame(step); }
        else { f.textContent = txt; f.classList.remove("counting"); }
      })(performance.now());
    });
  }
  function wireReveal(root) {
    if (revealIo) { revealIo.disconnect(); revealIo = null; }
    if (REDUCE || !("IntersectionObserver" in window)) return;
    revealIo = new IntersectionObserver(function (es) { var n = 0; es.forEach(function (e) { if (e.isIntersecting) { if (e.target.classList.contains("rv-card")) e.target.style.setProperty("--i", n++); e.target.classList.add("in"); revealIo.unobserve(e.target); if (e.target.classList.contains("figures")) countFigs(e.target); } }); }, { rootMargin: "0px 0px -10% 0px" });
    root.querySelectorAll(".page-body .three, .page-body .steps, .page-body .data, .page-body .team, .page-body .four, .page-body .figures, .post .pcards, .page-body .faq-list, .post .post-faq, .page-body .index-list, .post .xr-three").forEach(function (g) {   // the industries list and a post's AR/MR/VR trio too (backlog F, 24 Nov afternoon)
      g.classList.add("rv"); [].forEach.call(g.children, function (c, k) { c.style.setProperty("--i", k); }); revealIo.observe(g);
    });
    root.querySelectorAll(".page-body .clip-frame, .page-body .g, .page-body .press-clip, .ar-photo-in").forEach(function (m) {
      if (!m.querySelector(".ar-rv-lock") && !m.classList.contains("ar-photo-in")) { var l = document.createElement("span"); l.className = "ar-rv-lock"; l.setAttribute("aria-hidden", "true"); l.innerHTML = '<span class="ar-rv-scan"></span>'; m.appendChild(l); }
      m.classList.add("ar-rv"); revealIo.observe(m);
    });
    root.querySelectorAll(".post .say").forEach(function (q) { q.classList.add("rv-say"); revealIo.observe(q); });
    // the blog's cards (/blog/ and a post's "Keep reading") come in one by one as they reach the screen, like the project cards:
    // those arriving together stagger 90 ms apart, and each picture settles from a slight zoom. The wide newest post at the top
    // of /blog/ stays as it is (it is the first thing seen). Never under reduced motion (returned above)
    root.querySelectorAll(".post-grid > li:not(.lead-post)").forEach(function (c) { c.classList.add("rv-card"); revealIo.observe(c); });   // a callout's brass rule draws down as it comes in (backlog F)
  }
  // About's window on the old story: where the window stands in the screen is how far the scene has played (0 as its top comes
  // in under the screen, 1 as its bottom leaves over the top), so scrolling back plays it back. Off screen it does nothing
  // a post's reading line (backlog F, 17 Nov evening): how far down the post's own text the window has come, 0 to 1; one
  // read per frame at most, only while a post is open
  var readStop = null;
  function wireRead(root) {
    if (readStop) { readStop(); readStop = null; }
    var body = $(".post-body", root); if (!body) return;
    var line = document.createElement("div"); line.className = "read-line"; line.setAttribute("aria-hidden", "true"); document.body.appendChild(line);   // over the header, outside the page's own layer
    var queued = false, draw = function () { queued = false; var r = body.getBoundingClientRect(), span = r.height - innerHeight;
      line.style.transform = "scaleX(" + (span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1).toFixed(4) + ")"; };
    var on = function () { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on); draw();
    readStop = function () { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (line.parentNode) line.parentNode.removeChild(line); };
  }
  var peekStop = null;
  function wirePeek(root) {
    if (peekStop) { peekStop(); peekStop = null; }
    var w = $(".peek-win", root); if (!w) return;
    if (REDUCE) { w.classList.add("still"); return; }
    var phone = $(".pk-phone", w), tap = $(".pk-tap", w), cyc = $(".pk-cyclop", w), lens = $(".pk-lens", w), mount = $(".pk-mount", w), clouds = $(".pk-clouds", w), raf = 0;
    function seg(p, a, b) { return Math.min(1, Math.max(0, (p - a) / (b - a))); }
    function out(t) { return 1 - Math.pow(1 - t, 3); }
    function draw() {
      raf = 0;
      var r = w.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < -40 || r.top > vh + 40) return;
      var p = seg(vh - r.top, 0, vh + r.height);
      var up = out(seg(p, 0.1, 0.4)), reach = out(seg(p, 0.36, 0.5)) * (1 - seg(p, 0.56, 0.68)), pop = out(seg(p, 0.49, 0.57));
      phone.style.transform = "translate3d(0, " + ((1 - up) * 78).toFixed(2) + "%, 0)";
      tap.style.transform = "translate3d(" + ((1 - reach) * -18).toFixed(2) + "%, " + ((1 - reach) * 92).toFixed(2) + "%, 0)";
      cyc.style.opacity = pop.toFixed(3); cyc.style.transform = "scale(" + (0.82 + 0.18 * pop).toFixed(3) + ")";
      lens.style.opacity = (1 - pop).toFixed(3);
      mount.style.transform = "translate3d(0, " + ((1 - seg(p, 0, 0.6)) * 6).toFixed(2) + "%, 0) scale(" + (1.06 - 0.06 * seg(p, 0, 0.6)).toFixed(3) + ")";
      clouds.style.transform = "translate3d(" + ((p - 0.5) * 6).toFixed(2) + "%, 0, 0)";
    }
    function ask() { if (!raf) raf = requestAnimationFrame(draw); }
    window.addEventListener("scroll", ask, { passive: true }); window.addEventListener("resize", ask);
    draw();
    peekStop = function () { window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); if (raf) cancelAnimationFrame(raf); };
  }
  // the project cards: each rises into place and its frame locks on as it comes into view; its clip plays under the pointer, or,
  // on a touch screen, while it is the card most in view
  var cardIo = null, cardPlayIo = null;
  function wireCards(root) {
    var cs = [].slice.call(root.querySelectorAll(".cards > li"));
    if (cardIo) cardIo.disconnect(); if (cardPlayIo) cardPlayIo.disconnect();
    if (!cs.length) return;
    if (!("IntersectionObserver" in window)) { cs.forEach(function (c) { c.classList.add("in"); }); return; }
    root.querySelector(".cards").classList.add("reveal");
    cardIo = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); cardIo.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    cs.forEach(function (c) { cardIo.observe(c); });
    function play(li, on) {
      var v = li.querySelector("video[data-card-src]"); if (!v) return;
      if (on && autoplay) { if (!v.getAttribute("src")) v.src = v.dataset.cardSrc; li.classList.add("playing"); var p = v.play(); if (p && p.catch) p.catch(function () { li.classList.remove("playing"); }); }
      else { v.pause(); li.classList.remove("playing"); }
    }
    var hover = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (hover) cs.forEach(function (li) {
      var a = li.querySelector(".card");
      a.addEventListener("mouseenter", function () { play(li, true); }); a.addEventListener("mouseleave", function () { play(li, false); });
      a.addEventListener("focus", function () { play(li, true); }); a.addEventListener("blur", function () { play(li, false); });
    });
    else {
      var ratio = new Map();
      cardPlayIo = new IntersectionObserver(function (es) {
        es.forEach(function (e) { ratio.set(e.target, e.intersectionRatio); });
        var best = null, br = 0.6; ratio.forEach(function (r, li) { if (r > br) { br = r; best = li; } });
        cs.forEach(function (li) { play(li, li === best); });
      }, { threshold: [0, 0.3, 0.6, 0.8, 1] });
      cs.forEach(function (li) { cardPlayIo.observe(li); });
    }
  }
  function unwireClips(root) { if (ro) root.querySelectorAll(".gallery").forEach(function (g) { ro.unobserve(g); }); root.querySelectorAll("video[data-src]").forEach(function (v) { if (io) io.unobserve(v); v.pause(); }); }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    var hit = t.closest(".clip-toggle, .clip-frame video, .g-clip video"); if (!hit) return;
    var v = hit.tagName === "VIDEO" ? hit : hit.parentNode.querySelector("video"), b = v.parentNode.querySelector(".clip-toggle");
    // the button's own state decides, so a second tap while the clip is still loading pauses it
    if (b ? !b.classList.contains("on") : v.paused) { delete v.dataset.stopped; v.dataset.seen = "1"; if (b) { b.classList.add("on"); b.setAttribute("aria-label", "Pause the clip: " + v.getAttribute("aria-label")); } tryPlay(v); }
    else { v.dataset.stopped = "1"; v.pause(); syncBtn(v); }
  });

  // the reel: a dialog with the cut and its sound, opened only on purpose
  var reelBox = null, reelFrom = null;
  function openReel(from) {
    if (!reelBox) {
      reelBox = document.createElement("dialog"); reelBox.className = "reel"; reelBox.setAttribute("aria-label", "The Virtual Fudge reel");
      reelBox.innerHTML = '<div class="reel-in"><video controls playsinline preload="none" poster="' + REEL.poster + '" data-src="' + REEL.src + '"></video>' +
        '<p class="reel-note">Only work we built: Noyah Cosmetics, the Magic Mirror, Gortana, our booths, and our booth on TV Tokyo’s World Business Satellite.</p><button type="button" class="reel-close">Close</button></div>';
      document.body.appendChild(reelBox);
      reelBox.addEventListener("close", function () { var v = $("video", reelBox); v.pause(); delete v.dataset.seen; if (reelFrom) reelFrom.focus(); });
      reelBox.addEventListener("click", function (e) { if (e.target === reelBox || (e.target.closest && e.target.closest(".reel-close"))) reelBox.close(); });
    }
    reelFrom = from;
    document.querySelectorAll(".press-video").forEach(function (p) { p.pause(); });   // one soundtrack at a time
    var v = $("video", reelBox); v.dataset.seen = "1";
    if (reelBox.showModal) reelBox.showModal(); else reelBox.setAttribute("open", "");
    tryPlay(v);
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-reel]"); if (b) openReel(b); });
  // an FAQ's answer glides open and shut instead of jumping (backlog F, 24 Nov): the question's box grows to the answer's
  // height (or back to the question's), the answer fading in; a second press mid-way turns it round from where it is. The
  // details element stays a details element (keyboard, find-in-page, screen readers as before). Never under reduced motion
  document.addEventListener("click", function (e) {
    var sum = !REDUCE && e.target.closest && e.target.closest(".qa > summary"), d = sum && sum.parentNode;
    if (!d || !d.animate || !d.closest(".post, .faq-list")) return;
    e.preventDefault();
    var from = d.offsetHeight, opening = d._qaShut || !d.open, to;
    if (d._qa) { d._qa.cancel(); d._qa = null; }
    d._qaShut = !opening; d.classList.toggle("qa-shut", !opening);
    if (opening) { d.open = true; to = d.offsetHeight; }
    else { d.open = false; to = d.offsetHeight; d.open = true; }
    d.style.overflow = "hidden";
    var a = d._qa = d.animate({ height: [from + "px", to + "px"] }, { duration: Math.min(520, 240 + Math.abs(to - from) * 0.5), easing: "cubic-bezier(.2, .8, .2, 1)" });
    if (opening) [].forEach.call(d.children, function (c) { if (c !== sum && c.animate) c.animate({ opacity: [0, 1], transform: ["translateY(-6px)", "none"] }, { duration: 420, delay: 60, easing: "ease-out", fill: "backwards" }); });
    a.onfinish = function () { if (d._qa !== a) return; d._qa = null; d.style.overflow = ""; if (d._qaShut) { d.open = false; d._qaShut = false; d.classList.remove("qa-shut"); } };
  });

  // on the homepage, where a world has real work behind it, the recording sits under its plain line (wide screens only), and,
  // where the 3D runs on a wide screen, stands beside its world as a feature, pinned to it like a label seen through a phone
  // (Josh, 28 Oct: "put the videos in as a feature for each one"; the block places it, block.js). Living Exhibits shows Gortana:
  // a printed card that comes alive, VF's own work, said as what it is
  var cardsBox = null;
  [[1, "retail", "tryon-face", "noyah-tryon", "Real footage: the Noyah Cosmetics try-on", "Noyah Cosmetics try-on"],
   [2, "cpg", "noyah-box", "noyah-packaging", "Real footage: the Noyah Cosmetics box, scanned", "The Noyah Cosmetics box, scanned"],
   [5, "events", "nrf-mirror", "nios-mirror", "Real footage: the Magic Mirror at NRF 2026", "The Magic Mirror at NRF 2026"],
   [6, "museums", "gortana", "gortana", "Real footage: Gortana, a printed card that comes alive", "Gortana, a printed card that comes alive"]].forEach(function (p) {
    var ch = document.getElementById(p[1]), plain = ch && $(".plain", ch), c = CLIPS[p[2]]; if (!plain) return;
    var d = document.createElement("div"); d.className = "proof";
    d.innerHTML = '<div class="clip ' + kindOf(c) + '"><div class="clip-frame" style="aspect-ratio:' + c[0] + " / " + c[1] + '">' + clipVideo(p[2], p[4]).replace(' poster="', ' data-poster="') + "</div></div>" +
      '<a class="proof-link" href="#work-' + p[3] + '">' + esc(p[4]) + "</a>";
    plain.parentNode.insertBefore(d, plain.nextSibling);
    // the feature: the same clip and link, out of the reading order (the line above carries them for a screen reader)
    if (!cardsBox) { cardsBox = document.createElement("div"); cardsBox.className = "ar-cards-box"; cardsBox.setAttribute("aria-hidden", "true"); document.body.appendChild(cardsBox); }
    var f = document.createElement("figure"); f.className = "ar-card " + kindOf(c); f.dataset.w = p[0];
    f.innerHTML = '<div class="ar-card-in"><div class="clip-frame" style="aspect-ratio:' + c[0] + " / " + c[1] + '"><video muted loop playsinline preload="none" data-poster="' + MEDIA + p[2] +
      '.jpg" data-src="' + MEDIA + p[2] + '.mp4" data-poster-small="' + MEDIA + "small/" + p[2] + '.jpg" data-src-small="' + MEDIA + "small/" + p[2] + '.mp4"></video></div><svg class="ar-card-br" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false"><path d="M0 12V0H12M88 0H100V12M100 88V100H88M12 100H0V88"/></svg>' +
      '<span class="ar-card-scan"></span></div><figcaption><span class="ar-card-tag"><i></i>' + (c[2] === "phone" ? "AR capture" : "Filmed live") + '</span><a href="#work-' + p[3] + '" tabindex="-1">' + esc(p[5]) + "</a></figcaption>";
    cardsBox.appendChild(f);
  });
  // their pictures wait for the page's load (or the first scroll, if sooner): the worlds are below the first screen, and on a
  // phone's data these four held up the fonts and so the transporter (Vemir, 28 Oct: "the transporter goes way too long")
  var postersIn = false;
  function setPosters() {
    if (postersIn) return; postersIn = true;
    document.querySelectorAll("video[data-poster]").forEach(function (v) { v.setAttribute("poster", v.getAttribute("data-poster")); v.removeAttribute("data-poster"); });
  }
  // (5 Nov: the first scroll or touch only, not the load: unseen, they were 320 KB of the first load PageSpeed counts)
  ["scroll", "wheel", "touchstart", "keydown"].forEach(function (ev) { window.addEventListener(ev, setPosters, { passive: true, once: true }); });
  if (window.scrollY > 0 || location.hash.length > 1 || document.documentElement.getAttribute("data-route")) setPosters();
  // the block plays a feature's clip once its world has risen, and stops it as the world goes back into the paper
  window.VFClips = { play: function (v) { v.dataset.seen = "1"; if (autoplay && !v.dataset.stopped) tryPlay(v); }, stop: function (v) { delete v.dataset.seen; if (!v.paused) v.pause(); } };
  wireClips(document.getElementById("main"));

  /* ---------- the router ---------- */
  var CHAPTERS = ["top", "retail", "cpg", "medicine", "sports", "events", "museums", "training", "yours"];
  // a still for each world, for the pages without the live block (10 to 13 are the niches' own worlds)
  var STILL = CHAPTERS.concat(["", "realestate", "tourism", "education", "gaming"]);
  // each page's shape for the block: [chapter, point in its change] (0, 0.28 is the block freshly cut)
  function route(h) {
    if (h === "work") return { title: "Projects", html: pageWork, stage: null };      // no block: the projects' own footage (Josh, 28 Oct)
    if (h.indexOf("work-") === 0) { var c = caseBy(h.slice(5)); return c ? { title: cardOf(c.slug).title, html: function () { return pageCase(c); }, stage: CASE_FILM[c.slug] ? null : [c.world, 0] } : null; }
    if (h.indexOf("for-") === 0) { var id = h.slice(4), w = IND[id] ? IND[id].n || IND[id].world : 0; return w ? { title: nicheName(id), html: function () { return pageIndustry(id); }, stage: [w, 0] } : null; }
    if (h === "industries") return { title: "Industries", html: pageIndustries, stage: [0, 0.3] };   // the box beginning to open
    if (h === "shows" || showHash(h)) return { title: "Events", html: pageShows, stage: [5, 0] };   // the booth floor; named as the menu names it (show-awe is that page, at that show)
    if (h === "studio") return { title: "About us", html: pageStudio, stage: null };   // the team, not the block (Josh, 28 Oct)
    if (h === "blog" || h === "journal") return { title: "Blog", html: pageJournal, stage: null };   // the wireframe book, not the block (Vemir, 18 Nov)
    if (h.indexOf("blog-") === 0) { var post = postBy(h.slice(5)); return post ? { title: post.title, html: function () { return pagePost(post); }, stage: null } : null; }   // a post reads on plain paper
    if (h === "contact") return { title: "Contact", html: pageContact, stage: null };
    // the forms on plain paper with a short top, so "Get a quote" lands on the form (Josh, 11 Nov; was the block, a full screen)
    if (h === "start") return { title: "Get a quote", html: function () { return pageStart("quote"); }, stage: null };
    if (h === "careers") return { title: "Careers", html: function () { return pageStart("careers"); }, stage: null };
    if (h === "legal") return { title: "Privacy policy", html: pageLegal, stage: null };
    return null;
  }
  document.documentElement.lang = "en";
  var root = document.documentElement, pages = $("#page"), current = null;
  // a page with its own address (/industries/ar-in-retail/, /blog/<slug>/: tools/build-public.py writes them) names its page in
  // <html data-route> and keeps its own title there; the homepage's title rides along for the way back to it. Elsewhere the
  // page is the part after the # as before, and the # links, once followed from such a page, lead back onto the homepage's.
  var landPath = location.pathname, landRoute = root.getAttribute("data-route") || "", landTitle = document.title;
  var baseTitle = root.getAttribute("data-home-title") || document.title;
  // the published site (tools/build-public.py) also names every real address in <html data-paths> ({"for-retail":
  // "/industries/ar-in-retail/", ...}), so the site's own links, the address bar and Back and Forward use those addresses
  // instead of a # (SEO step 3, 9 Nov); a shared link is then the real page. Without it (the working copy) the # stays.
  var PATHS = {}, ROUTE_AT = {};
  try { PATHS = JSON.parse(root.getAttribute("data-paths") || "{}") || {}; } catch (e) { PATHS = {}; }
  Object.keys(PATHS).forEach(function (r) { ROUTE_AT[PATHS[r]] = r; });
  var REAL_ON = Object.keys(PATHS).length > 0;
  // A page's structured data (its breadcrumbs, a post's Article and FAQ data) sits in the head in blocks marked data-ld,
  // written by tools/build-public.py. After an in-site click the head kept the first page's until a full load (27 Nov
  // 2026): now the marked blocks are swapped for the opened page's, from the file <html data-ld> names, which the same
  // build writes from the same data. The file is fetched once, on the first move away from the page the visit began on;
  // if it can't be read, the blocks of a page no longer shown go, since none is better than another page's.
  var LD_AT = root.getAttribute("data-ld") || "", LD = null, ldAsked = false, ldWant = landRoute;
  function ldDraw() {
    document.head.querySelectorAll("script[data-ld]").forEach(function (s) { s.remove(); });
    ((LD && LD[ldWant]) || []).forEach(function (o) {
      var s = document.createElement("script"); s.type = "application/ld+json"; s.setAttribute("data-ld", "");
      s.textContent = JSON.stringify(o); document.head.appendChild(s);
    });
  }
  function pageData(r) {
    if (!LD_AT) return;
    ldWant = r;
    if (LD) return ldDraw();
    if (ldAsked || r === landRoute) return;   // still on the page the head was written for (or the file is on its way)
    ldAsked = true;
    fetch(LD_AT).then(function (x) { if (!x.ok) throw 0; return x.json(); }).then(function (j) { LD = j || {}; ldDraw(); }, function () { LD = {}; ldDraw(); });
  }
  // one show on the Events page ("See the show" under a post's show-floor photo: #show-awe, #show-expo, #show-nrf) is that
  // page scrolled to the show, /events/#show-awe where the pages have addresses (25 Nov 2026: it opened the homepage with
  // the missing-slice line)
  function showHash(h) { return h.indexOf("show-") === 0 && SHOWS.some(function (s) { return s.id === h.slice(5); }); }
  function pathOf(r) { return PATHS[r] || (PATHS.shows && showHash(r) ? PATHS.shows + "#" + r : ""); }
  function asked() { return (location.hash || "").replace(/^#/, "") || ROUTE_AT[location.pathname] || (location.pathname === landPath ? landRoute : ""); }
  // a link to a page with its own address points there (copy link, open in a new tab, a crawler all get the real one)
  function realLinks(scope) {
    if (!REAL_ON || !scope) return;
    [].forEach.call(scope.querySelectorAll('a[href^="#"]'), function (a) { var r = a.getAttribute("href").slice(1); if (pathOf(r)) a.setAttribute("href", pathOf(r)); });
  }
  // an old # address (a link shared before, the block's own jump to an industry) settles on the real one, in place
  function settle(h) {
    if (!REAL_ON || !location.hash) return;
    var to = PATHS[h] ? PATHS[h] + location.search : pathOf(h) ? PATHS.shows + location.search + location.hash : location.pathname !== "/" ? "/" + location.search + location.hash : "";
    if (to) { history.replaceState(history.state, "", to); seen = location.href; }
  }
  // one title per page, however it was reached: an industry, project or post with its own address is titled by its heading,
  // as tools/build-public.py titles that page ("AR in CPG: Packaging that tells the story, Virtual Fudge"); hubs and the
  // rest keep the site's short name ("Events, Virtual Fudge")
  function pageTitle(h, r) {
    var h1 = /^(for|work|blog)-/.test(h) && $("h1", pages), t = h1 ? h1.textContent.replace(/\u00ad/g, "").replace(/[ \t\r\n]+/g, " ").replace(/^ | $/g, "") : "";   // a title's deliberate no-break space stays
    return (t || r.title) + ", Virtual Fudge";
  }
  var lostTimer = 0, showLet = false;   // showLet: the visitor has taken the scroll, so a show stops being held in place
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (ev) { window.addEventListener(ev, function () { showLet = true; }, { passive: true }); });
  // the skip link: on the homepage it jumps to the chapters; on a page it moves to that page's heading, never off the page
  var skip = $(".skip"), skipHome = skip ? skip.textContent : "";
  if (skip) skip.addEventListener("click", function (e) {
    if (!root.classList.contains("on-page")) return;
    var h1 = $("h1", pages); if (!h1) return;
    e.preventDefault(); h1.focus();
  });
  function go(first) {
    var h = asked();
    settle(h);
    var r = route(h), lost = $("#lost");
    pageData(r ? (showHash(h) ? "shows" : h === "journal" ? "blog" : h) : "");
    // the header and the menu mark the section you are in
    var sec = h.indexOf("work") === 0 ? "work" : h === "industries" || h.indexOf("for-") === 0 ? "industries" : h === "journal" || h.indexOf("blog") === 0 ? "blog" : showHash(h) ? "shows" : ["shows", "studio", "contact", "start", "careers"].indexOf(h) > -1 ? h : r ? "" : "home";
    document.querySelectorAll("[data-nav]").forEach(function (a) { if (a.getAttribute("data-nav") === sec) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (lost && !lost.hidden && (r || !h || CHAPTERS.indexOf(h) > -1)) { lost.hidden = true; clearTimeout(lostTimer); }   // somewhere real: the missing-slice line goes
    if (r) {
      unwireClips(pages);
      pages.innerHTML = r.html();
      keepHyphens(pages);
      realLinks(pages);
      wireClips(pages);
      // without the live block (no WebGL, or a stills copy), the page's world stands in its hero as a still
      if (r.stage && root.classList.contains("no-gl")) {
        var img = document.createElement("img"); img.className = "still"; img.alt = ""; img.decoding = "async"; img.width = img.height = 1200;
        img.src = "/assets/stills/" + (STILL[r.stage[0]] || "top") + ".jpg"; $(".page-hero", pages).appendChild(img);
      }
      pages.hidden = false; root.classList.add("on-page"); root.classList.toggle("page-plain", !r.stage);
      if (skip) skip.textContent = "Skip to the content";
      wireGalleries(pages);
      wireFinder(pages); wireCards(pages); wireReveal(pages); wirePeek(pages); wireRead(pages); wireArt(pages);
      document.title = (showHash(h) ? "shows" : h) === landRoute && location.pathname === landPath ? landTitle : pageTitle(h, r);
      if (window.VFStage) window.VFStage.page(r.stage || false);
      // a page opens at its top; one show opens at that show, its rule just under the header (the header would cover the
      // show's name otherwise), and keyboard and screen-reader focus moves to that name. Again over the next second, until
      // the visitor scrolls or presses something: photos above the show are still finding their height, the browser makes
      // its own jump to the # once the page has loaded, and Forward puts back its own scroll
      var show = showHash(h) && document.getElementById(h), showHd = show && show.querySelector("h2");
      var toShow = function () {
        if (current !== h || !show.isConnected || showLet) return;
        var bar = $("header.top"), under = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0;
        window.scrollTo({ top: Math.max(0, window.scrollY + show.getBoundingClientRect().top - under), behavior: "instant" });
        // the working copy follows the # itself, and Chrome then drops the focus once the show exists: back onto its name
        if (!first && showHd && document.activeElement !== showHd) showHd.focus({ preventScroll: true });
      };
      if (show) {
        if (showHd && !first) showHd.tabIndex = -1;
        current = h; showLet = false; toShow();
        [60, 300, 900].forEach(function (ms) { setTimeout(toShow, ms); });
        if (document.readyState !== "complete") window.addEventListener("load", function () { toShow(); setTimeout(toShow, 60); }, { once: true });
      }
      else window.scrollTo({ top: 0, behavior: "instant" });
      if (!first) { var h1 = $("h1", pages); if (!showHd && h1) h1.focus({ preventScroll: true }); }
      current = h;
      return;
    }
    if (current !== null || first) {
      unwireClips(pages);
      pages.hidden = true; pages.innerHTML = ""; wireFinder(pages); wireCards(pages); wireReveal(pages); wirePeek(pages); wireRead(pages); wireArt(pages); root.classList.remove("on-page", "page-plain");
      if (skip) skip.textContent = skipHome;
      document.title = baseTitle;
      if (window.VFStage) window.VFStage.page(null);
    }
    current = null;
    if (h && CHAPTERS.indexOf(h) > -1) {
      // a jump to a chapter (the index, the skip link) also moves keyboard and screen-reader focus to it
      // (25 Nov 2026: Home too, from the phone menu or the footer. Its heading takes tabindex here, not in index.html: the
      // real pages carry it as a paragraph, and tools/build-public.py finds it by its exact tag)
      var t = document.getElementById(h), hd = t && (t.querySelector("h1, h2") || (h === "top" && t.querySelector(".display")));
      if (hd && h === "top") hd.tabIndex = -1;
      if (t) setTimeout(function () { t.scrollIntoView({ behavior: first ? "instant" : "smooth" }); if (!first && hd && hd.tabIndex === -1) hd.focus({ preventScroll: true }); }, first ? 60 : 0);
    }
    else if (h && h.indexOf("s.") !== 0) { lost.hidden = false; clearTimeout(lostTimer); lostTimer = setTimeout(function () { lost.hidden = true; }, 6000); }
    else if (!h && !first) window.scrollTo({ top: 0, behavior: "instant" });
  }
  var seen = location.href;
  function moved() { if (location.href === seen) return; seen = location.href; closeMenu(false); go(false); }
  window.addEventListener("hashchange", moved);
  window.addEventListener("popstate", moved);   // Back and Forward between a page's own address and the homepage's #
  // a link inside the site opens its page without a reload: at the page's real address where it has one; otherwise on the
  // homepage's # (on the homepage itself the browser's own # jump does that, as it always has)
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]"); if (!a || a.target || a.hasAttribute("download")) return;
    var href = a.getAttribute("href"), r = "";
    if (href.charAt(0) === "#") r = href.slice(1);
    else if (a.origin === location.origin && !a.search) r = a.pathname === "/" ? a.hash.slice(1) : a.hash ? (ROUTE_AT[a.pathname] === "shows" && showHash(a.hash.slice(1)) ? a.hash.slice(1) : "") : ROUTE_AT[a.pathname] || "";
    if (!r) return;
    var to = pathOf(r) || (location.pathname === "/" ? "" : "/#" + r);
    if (!to) return;
    e.preventDefault(); closeMenu(false);
    if (to !== location.pathname + location.hash) history.pushState(null, "", to);
    moved();
  });
  realLinks(document);
  // the menu (narrower screens): the whole site, one tap away; Escape or Close returns to the page
  var menu = $("#menu"), menuBtn = $(".menu-btn");
  function openMenu() {
    if (!menu) return; menu.hidden = false; root.classList.add("menu-open"); menuBtn.setAttribute("aria-expanded", "true");
    var cur = $('.menu-main [aria-current="page"]', menu) || $(".menu-main a", menu); if (cur) cur.focus();
  }
  function closeMenu(refocus) {
    if (!menu || menu.hidden) return; menu.hidden = true; root.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", "false");
    if (refocus) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener("click", openMenu);
  if (menu) {
    $(".menu-close", menu).addEventListener("click", function () { closeMenu(true); });
    menu.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a"); if (a && a.getAttribute("href").charAt(0) === "#") closeMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (menu.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeMenu(true); return; }
      if (e.key === "Tab") {   // keep focus inside the open menu
        var f = menu.querySelectorAll("a, button"), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  // the chapter index steps aside once the footer is on screen: there is no chapter there to point to
  var foot = $(".foot");
  if (foot && "IntersectionObserver" in window) new IntersectionObserver(function (es) { root.classList.toggle("at-foot", es[0].isIntersecting); }, { rootMargin: "0px 0px -8% 0px" }).observe(foot);
  window.VFSite = { route: route };
  // start once every script has run (the block's engine registers itself), never on a timer that can beat it
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { go(true); });
  else go(true);
})();
