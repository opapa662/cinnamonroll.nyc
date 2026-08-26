export type SlideType = "title" | "content" | "cta";

export interface Slide {
  type: SlideType;
  headline?: string;
  subheadline?: string;
  body?: string;
  categoryLabel?: string;
}

export interface CarouselDef {
  id: string;
  label: string;
  category: "roll-style" | "neighborhood";
  caption: string;
  slides: Slide[];
}

const CTA: Slide = { type: "cta" };

export const CAROUSELS: CarouselDef[] = [
  // ── Roll Style Guides ──────────────────────────────────────────────────────
  {
    id: "classic-american",
    label: "Classic American",
    category: "roll-style",
    caption:
      "Soft. Sweet. Frosted. The one that started it all. 🤍 Tap through to learn what makes a Classic American cinnamon roll — and where to find the best ones in NYC.\n#cinnamonroll #nycfood #nycbakery #cinnamonrolls #nycbreakfast",
    slides: [
      {
        type: "title",
        categoryLabel: "ROLL STYLE GUIDE",
        headline: "The Classic American Cinnamon Roll",
        subheadline: "The one you grew up with — and still dream about.",
      },
      {
        type: "content",
        headline: "The dough",
        body: "Soft, pillowy, enriched with butter, eggs, and milk. Pulls apart in layers. The texture is everything.",
      },
      {
        type: "content",
        headline: "The filling",
        body: "Brown sugar + cinnamon, swirled through every layer. Sometimes butter-heavy and gooey. Sometimes dry and fragrant. The ratio matters.",
      },
      {
        type: "content",
        headline: "The frosting",
        body: "Cream cheese is classic. Vanilla glaze is valid. No frosting is a bold choice. There are no wrong answers — just strong opinions.",
      },
      {
        type: "content",
        headline: "Where to find it in NYC",
        body: "East Village has 5 spots alone. Bed-Stuy, Park Slope, Williamsburg — it's everywhere. Find your neighborhood's best at cinnamonrolls.nyc",
      },
      CTA,
    ],
  },
  {
    id: "scandinavian",
    label: "Scandinavian",
    category: "roll-style",
    caption:
      "In Sweden, October 4th is literally National Cinnamon Roll Day. Here's what makes the Scandinavian version different — and where to find it in New York. 🇸🇪\n#kanelbulle #scandinavianbakery #nycfood #nycbakery #cinnamonroll",
    slides: [
      {
        type: "title",
        categoryLabel: "ROLL STYLE GUIDE",
        headline: "The Scandinavian Cinnamon Roll",
        subheadline: "Less sweet. More complex. Completely different.",
      },
      {
        type: "content",
        headline: "Cardamom changes everything",
        body: "The dough itself is spiced — usually cardamom. Before you even add the filling, it already tastes different.",
      },
      {
        type: "content",
        headline: "The shape",
        body: "Twisted, knotted, or coiled — not the round American swirl. The shape isn't just aesthetic; it affects the texture of every bite.",
      },
      {
        type: "content",
        headline: "Less frosting. More restraint.",
        body: "Scandinavian rolls are typically topped with pearl sugar, not frosting. The sweetness is subtle. The spice does the work.",
      },
      {
        type: "content",
        headline: "Where to find it in NYC",
        body: "Ole & Steen (4 locations), Bakeri (Williamsburg + Greenpoint). Authentic, unfussy, excellent.",
      },
      CTA,
    ],
  },
  {
    id: "sourdough",
    label: "Sourdough",
    category: "roll-style",
    caption:
      "Wild yeast. Long ferment. A cinnamon roll with something to say. Here's what makes sourdough rolls different — and where to find them in NYC.\n#sourdough #sourdoughbaking #nycbakery #nycfood #cinnamonroll",
    slides: [
      {
        type: "title",
        categoryLabel: "ROLL STYLE GUIDE",
        headline: "The Sourdough Cinnamon Roll",
        subheadline: "Same swirl. Completely different story.",
      },
      {
        type: "content",
        headline: "What sourdough actually means",
        body: "No commercial yeast. A live starter — wild yeast and bacteria — does all the work. It takes longer. The flavor is the payoff.",
      },
      {
        type: "content",
        headline: "The taste difference",
        body: "Slightly tangy. Deeper. More complex than a standard roll. The sweetness of the filling hits differently against that tang.",
      },
      {
        type: "content",
        headline: "The texture",
        body: "Chewier than a Classic American. More structure. It holds its shape longer and doesn't go stale as fast.",
      },
      {
        type: "content",
        headline: "Where to find it in NYC",
        body: "Leland Eating & Drinking House in Prospect Heights. Loser's Eating House in SoHo. Two very different takes on the same idea.",
      },
      CTA,
    ],
  },
  {
    id: "laminated",
    label: "Laminated",
    category: "roll-style",
    caption:
      "What happens when a croissant and a cinnamon roll have a child? This. The laminated roll is the hardest to make — and the most rewarding to eat. 🧈\n#laminateddough #croissant #nycbakery #nycfood #cinnamonroll",
    slides: [
      {
        type: "title",
        categoryLabel: "ROLL STYLE GUIDE",
        headline: "The Laminated Cinnamon Roll",
        subheadline: "Croissant dough. Cinnamon roll soul.",
      },
      {
        type: "content",
        headline: "What \"laminated\" means",
        body: "Hundreds of paper-thin layers of butter folded into the dough — the same technique used for croissants. It's technically demanding and time-consuming.",
      },
      {
        type: "content",
        headline: "What you taste",
        body: "Flaky, shatteringly crisp exterior. Buttery, pull-apart interior. The cinnamon filling caramelizes between the layers. It's richer than a Classic American — and it shows.",
      },
      {
        type: "content",
        headline: "Why it's rare",
        body: "Most bakeries don't make them. The process takes days. You'll know the ones that do it well.",
      },
      {
        type: "content",
        headline: "NYC's laminated roll scene",
        body: "American Bar, L'Appartement 4F, Barachou (West Village). Radio Bakery (Greenpoint + Prospect Heights). Yardsale Cafe (South Slope).",
      },
      {
        type: "content",
        headline: "The West Village is NYC's laminated roll capital",
        body: "4 out of 5 spots there serve laminated rolls. Not a coincidence.",
      },
      CTA,
    ],
  },

  // ── Neighborhood Guides ────────────────────────────────────────────────────
  {
    id: "west-village",
    label: "West Village",
    category: "neighborhood",
    caption:
      "The West Village has 5 cinnamon roll spots. Four of them are laminated. This neighborhood has a type — and we're here for it. 🧈\n#westvillage #nycfood #nycbakery #cinnamonroll #nyc",
    slides: [
      {
        type: "title",
        categoryLabel: "NEIGHBORHOOD GUIDE",
        headline: "Best Cinnamon Rolls in the West Village",
        subheadline: "NYC's laminated roll capital.",
      },
      {
        type: "content",
        headline: "American Bar",
        body: "A dark, cozy wine bar that somehow makes one of the city's best laminated rolls. Order it at the bar.",
      },
      {
        type: "content",
        headline: "L'Appartement 4F",
        body: "A French import. The laminated roll is flaky, precise, and exactly what you'd expect from a Parisian pastry chef.",
      },
      {
        type: "content",
        headline: "Barachou",
        body: "Tiny. Excellent. The laminated roll sells out fast — go early. Also has a UWS location.",
      },
      {
        type: "content",
        headline: "The Noortwyck",
        body: "A neighborhood restaurant serving a laminated roll that regulars swear by. The kind of spot that doesn't need to shout.",
      },
      {
        type: "content",
        headline: "Benji's Buns",
        body: "The Classic American in a sea of laminated rolls. Sometimes that's exactly what you want.",
      },
      {
        type: "content",
        headline: "The verdict",
        body: "If you're making a laminated roll pilgrimage, start here. No other neighborhood comes close.",
      },
      CTA,
    ],
  },
  {
    id: "east-village",
    label: "East Village",
    category: "neighborhood",
    caption:
      "5 cinnamon roll spots in one neighborhood. The East Village doesn't mess around. Here's the full breakdown — so you know exactly where to go. 🌀\n#eastvillage #nycfood #nycbakery #cinnamonroll #nyc",
    slides: [
      {
        type: "title",
        categoryLabel: "NEIGHBORHOOD GUIDE",
        headline: "Best Cinnamon Rolls in the East Village",
        subheadline: "5 spots. One neighborhood. Make a morning of it.",
      },
      {
        type: "content",
        headline: "Petit Chou",
        body: "French-inflected, delicate, and consistently excellent. A neighborhood staple.",
      },
      {
        type: "content",
        headline: "Hani's Bakery & Café",
        body: "A neighborhood bakery that does the classics right. Unpretentious and reliable.",
      },
      {
        type: "content",
        headline: "Spirals",
        body: "The name says it all. Cinnamon rolls are the main event here — which is exactly how it should be.",
      },
      {
        type: "content",
        headline: "Sunday Morning",
        body: "Comfort food bakery energy. The kind of roll you'd make at home if you had the time. Also in NoMad.",
      },
      {
        type: "content",
        headline: "Red Gate Bakery",
        body: "A newer addition to the neighborhood and already earning regulars. Worth the detour.",
      },
      {
        type: "content",
        headline: "The crawl route",
        body: "Start at Spirals, walk north to Petit Chou, swing by Red Gate on your way out. You'll have a strong opinion by the end.",
      },
      CTA,
    ],
  },
  {
    id: "greenpoint",
    label: "Greenpoint",
    category: "neighborhood",
    caption:
      "Three cinnamon roll spots in Greenpoint — three completely different styles. Classic American, Scandinavian, Laminated. It's basically a cinnamon roll education in one neighborhood.\n#greenpoint #brooklyn #nycfood #nycbakery #cinnamonroll",
    slides: [
      {
        type: "title",
        categoryLabel: "NEIGHBORHOOD GUIDE",
        headline: "Best Cinnamon Rolls in Greenpoint",
        subheadline: "One neighborhood. Three styles.",
      },
      {
        type: "content",
        headline: "Radio Bakery",
        body: "The laminated roll that made Greenpoint a destination. Flaky, buttery, caramelized at the edges. It lines up fast — and it's worth it.",
      },
      {
        type: "content",
        headline: "Peter Pan Donut & Pastry Shop",
        body: "An NYC institution since 1953. The cinnamon roll here is old-school Classic American — and that's entirely the point.",
      },
      {
        type: "content",
        headline: "Bakeri",
        body: "A Scandinavian-influenced bakery doing the kanelbulle properly. Cardamom dough, pearl sugar, restrained sweetness.",
      },
      {
        type: "content",
        headline: "One block. Three continents.",
        body: "Classic American nostalgia, Scandinavian tradition, and French laminated technique — all within walking distance.",
      },
      CTA,
    ],
  },
];
