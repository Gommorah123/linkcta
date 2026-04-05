const siteConfig = {
  brand: {
    name: "CTA Inks",
    tagline: "Ink, content, and conversion in one place.",
    initials: "CI",
    headline: "To access the links, follow these 2 simple steps.",
    subheadline:
      "1. Click on the ... in the top right. 2. Then tap open in browser.",
    offersHeadline: "Run offer-specific CTA pages without platform risk.",
    offersCopy:
      "Point stories, bios, and pinned content to focused offer pages that you fully control.",
    mediaHeadline: "Show brands and collaborators a clean path to work with you.",
    mediaCopy:
      "This page gives sponsors, podcast hosts, and agencies the essentials without back-and-forth."
  },
  heroActions: [
    { label: "Book a Session", href: "https://example.com/book", variant: "primary" },
    { label: "Shop Merch", href: "https://example.com/shop", variant: "secondary" }
  ],
  stats: [
    { label: "Fast edit", value: "1 file" },
    { label: "Page types", value: "3 live" },
    { label: "Hosting", value: "Static" }
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com/yourhandle" },
    { label: "TikTok", href: "https://tiktok.com/@yourhandle" },
    { label: "YouTube", href: "https://youtube.com/@yourhandle" },
    { label: "Email", href: "mailto:you@example.com" }
  ],
  primaryLinks: [
    {
      kicker: "Top priority",
      title: "Book your appointment",
      description: "Send profile traffic straight to your booking calendar or inquiry form.",
      href: "https://example.com/book"
    },
    {
      kicker: "Own the sale",
      title: "Browse products",
      description: "Push prints, merch, digital products, or affiliate collections from one button.",
      href: "https://example.com/shop"
    },
    {
      kicker: "Grow audience",
      title: "Join the newsletter",
      description: "Capture followers into email so you are not dependent on social reach alone.",
      href: "https://example.com/newsletter"
    },
    {
      kicker: "Collabs",
      title: "Brand inquiries",
      description: "Route sponsors and agencies to your media page or contact form.",
      href: "media-kit.html"
    }
  ],
  campaigns: [
    {
      title: "Spring flash booking drop",
      description: "Use a focused page for limited booking windows and add urgency with a deadline."
    },
    {
      title: "Merch pre-order push",
      description: "Point all story links and profile traffic to one drop page while the campaign is live."
    },
    {
      title: "Affiliate favorites page",
      description: "Bundle recommended gear, inks, cameras, or studio tools behind your own branded page."
    }
  ],
  offers: [
    {
      kicker: "Booking",
      title: "April consultation slots",
      description: "Open a defined number of appointment slots and drive traffic from pinned social content.",
      href: "https://example.com/consult"
    },
    {
      kicker: "Launch",
      title: "Limited merch release",
      description: "Promote a single collection page with a stronger CTA than a generic bio link list.",
      href: "https://example.com/drop"
    },
    {
      kicker: "Lead capture",
      title: "VIP text or email list",
      description: "Move followers to a list you own before your next campaign or product drop.",
      href: "https://example.com/vip"
    }
  ],
  services: [
    {
      title: "Sponsored short-form content",
      description: "Product integration for Reels, TikTok, or YouTube Shorts."
    },
    {
      title: "UGC packages",
      description: "Brand-ready vertical assets shot and edited for paid or organic use."
    },
    {
      title: "Guest features and events",
      description: "Podcast appearances, live sessions, studio activations, or collaborations."
    }
  ],
  mediaStats: [
    { label: "Audience focus", value: "Tattoo + lifestyle" },
    { label: "Formats", value: "Reels, Shorts, UGC" },
    { label: "Response time", value: "48 hours" }
  ],
  contactLinks: [
    {
      kicker: "Email",
      title: "Direct partnerships inbox",
      description: "Best for brand deals, interviews, and campaign briefs.",
      href: "mailto:you@example.com"
    },
    {
      kicker: "Form",
      title: "Collaboration form",
      description: "Collect scope, budget, timeline, and deliverable requirements upfront.",
      href: "https://example.com/brand-form"
    }
  ]
};

function setText(id, value) {
  const element = document.getElementById(id);
  if (element && value) {
    element.textContent = value;
  }
}

function renderLinks(targetId, items, className) {
  const container = document.getElementById(targetId);
  if (!container) {
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const kicker = item.kicker ? `<span class="card-kicker">${item.kicker}</span>` : "";
      const description = item.description ? `<p>${item.description}</p>` : "";
      const href = item.href || "#";

      return `
        <a class="${className}" href="${href}" target="${href.startsWith("http") ? "_blank" : "_self"}" rel="noreferrer">
          ${kicker}
          <strong>${item.title}</strong>
          ${description}
          <span class="card-arrow">Open link -></span>
        </a>
      `;
    })
    .join("");
}

function renderActions() {
  const container = document.getElementById("hero-actions");
  if (!container) {
    return;
  }

  container.innerHTML = siteConfig.heroActions
    .map(
      (action) => `
        <a class="button-link ${action.variant}" href="${action.href}" target="_blank" rel="noreferrer">
          ${action.label}
        </a>
      `
    )
    .join("");
}

function renderStats(targetId, items) {
  const container = document.getElementById(targetId);
  if (!container) {
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
        <div>
          <dt>${item.label}</dt>
          <dd>${item.value}</dd>
        </div>
      `
    )
    .join("");
}

function renderSocials() {
  const container = document.getElementById("social-list");
  if (!container) {
    return;
  }

  container.innerHTML = siteConfig.socials
    .map(
      (social) => `
        <a class="social-chip" href="${social.href}" target="_blank" rel="noreferrer">
          ${social.label}
        </a>
      `
    )
    .join("");
}

function setActiveNav(page) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === page) {
      link.classList.add("active");
    }
  });
}

function boot() {
  const page = document.body.dataset.page;
  const { brand } = siteConfig;

  setText("brand-name", brand.name);
  setText("brand-tagline", brand.tagline);
  setText("avatar-initials", brand.initials);
  setText("profile-name", brand.name);
  setText("profile-bio", brand.tagline);
  setActiveNav(page);

  if (page === "home") {
    setText("headline", brand.headline);
    setText("subheadline", brand.subheadline);
    renderActions();
    renderStats("stats-grid", siteConfig.stats);
    renderSocials();
    renderLinks("primary-links", siteConfig.primaryLinks, "link-card");
    renderLinks("featured-campaigns", siteConfig.campaigns, "campaign-card");
  }

  if (page === "offers") {
    setText("offers-headline", brand.offersHeadline);
    setText("offers-copy", brand.offersCopy);
    renderLinks("offers-grid", siteConfig.offers, "offer-card");
  }

  if (page === "media-kit") {
    setText("media-headline", brand.mediaHeadline);
    setText("media-copy", brand.mediaCopy);
    renderLinks("service-grid", siteConfig.services, "service-card");
    renderStats("media-stats", siteConfig.mediaStats);
    renderLinks("contact-links", siteConfig.contactLinks, "link-card");
  }
}

boot();
