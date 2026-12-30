import type { Article } from "./types";

const P = "2026-10-05";

export const articles: Article[] = [
  {
    slug: "roof-leaking-what-to-do",
    title: "Roof leaking right now? What to do in the first hour",
    seoTitle: "Roof Leaking Right Now? What to Do First",
    metaDescription:
      "Water coming through the ceiling? Steps to protect your home in the first hour, how to find the source, and when to call a roofer for tarping.",
    category: "Leaks & repair",
    status: "PUBLISHED",
    answer:
      "Catch the water, protect what's below it, and switch off electricity to any wet fixture. If the ceiling is bulging, poke a small hole at the lowest point to drain it into a bucket. Then photograph everything and call a roofer to tarp or repair once it's safe. Don't go onto the roof during the storm.",
    sections: [
      {
        heading: "1. Protect the inside",
        body: ["The first priority is limiting interior damage, which usually costs more than the roof repair."],
        list: [
          "Put buckets, bins or towels under every drip.",
          "Move furniture, rugs and electronics out of the way, or cover them with plastic.",
          "If water is near a light fixture or outlet, switch that circuit off at the breaker panel.",
          "If the drywall is sagging with water, poke a small hole at the lowest point with a screwdriver so it drains into a bucket instead of collapsing.",
        ],
      },
      {
        heading: "2. Find where it's coming in",
        body: [
          "If you can safely get into the attic, take a flashlight and look above the stain. Water usually enters higher on the slope and runs along rafters or decking before dripping. Look for wet wood, dark trails and soaked insulation, and don't step between ceiling joists.",
          "Note the conditions. Leaks only in wind-driven rain usually point to flashing, vent boots or lifted shingle edges. Leaks during winter thaws in snowy states are often ice dams.",
        ],
      },
      {
        heading: "3. Document for insurance",
        body: [
          "Take photos and video of the ceiling, the attic, any damage visible from the ground, and anything in the yard such as shingles or limbs. Write down the date and time the leak started and what weather caused it.",
        ],
      },
      {
        heading: "4. Get it covered",
        body: [
          "A roofer can install an emergency tarp over the ridge, secured with wood battens so wind can't peel it off. That buys time for an inspection and, if needed, an insurance claim. Keep the receipt; reasonable steps to prevent further damage are often reimbursed on covered claims.",
        ],
      },
      {
        heading: "What not to do",
        body: ["Leaks make people want to act fast, but some moves make things worse."],
        list: [
          "Don't climb onto a wet, icy or storm-damaged roof.",
          "Don't smear roofing cement over shingles in the rain; it doesn't stick and can hide the real cause.",
          "Don't chip at ice dams with tools.",
          "Don't ignore a slow leak: wet insulation and drywall can grow mold within a day or two in warm weather.",
        ],
      },
    ],
    whenToCall: [
      "Water is actively coming through a ceiling or light fixture.",
      "Shingles, decking or a tree limb are missing from or lying on the roof.",
      "The leak comes back with every storm or thaw.",
    ],
    faqs: [
      { q: "Can a roofer fix a leak while it's raining?", a: "Usually not permanently. A roofer can tarp in a break in the weather and make the permanent repair once the roof is dry." },
      { q: "Will my homeowners insurance cover the leak?", a: "Sudden damage from a covered storm often is covered; leaks from age and wear usually aren't. Document the date and cause." },
      { q: "How fast does mold grow after a roof leak?", a: "In warm, humid conditions mold can start within 24 to 48 hours on wet insulation and drywall, so dry or replace wet materials quickly." },
    ],
    services: ["roof-leak-repair", "emergency-roof-repair"],
    relatedArticles: ["roof-checklist-after-hurricane", "ice-dams-what-to-do"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "how-to-spot-hail-damage-on-a-roof",
    title: "How to tell if hail damaged your roof (without climbing up)",
    seoTitle: "How to Spot Hail Damage on Your Roof",
    metaDescription:
      "Signs of hail damage you can check from the ground, what roofers and adjusters look for, and why hail shortens shingle life even without leaks.",
    category: "Storms & insurance",
    status: "PUBLISHED",
    answer:
      "Check the things around the roof first: dents in gutters, downspouts, vent caps and AC fins, granules piled at downspout outlets, and damaged screens or patio furniture. Those confirm hail size and direction. A roofer then checks shingles for bruises, cracks and granule loss in test squares on each slope.",
    sections: [
      {
        heading: "Ground-level clues",
        body: ["You can learn a lot without a ladder."],
        list: [
          "Dents or dimples on aluminum gutters and downspouts.",
          "Dents on metal roof vents and chimney caps (use binoculars or a phone zoom).",
          "Flattened fins on the outdoor AC unit.",
          "Piles of dark granules at downspout outlets after the storm.",
          "Torn window screens, chipped paint on the windward side, and dented cars or mailboxes.",
        ],
      },
      {
        heading: "What hail does to shingles",
        body: [
          "Hail knocks granules loose and leaves dark spots. Hard hits fracture the fiberglass mat underneath, which you can't see from the ground. The roof may not leak for months, but bruised shingles lose granules faster and wear out years early under the sun.",
        ],
      },
      {
        heading: "How roofers and adjusters measure it",
        body: [
          "Most inspections use a test square, a 10-by-10-foot area on each slope, and count the hits inside it. Hits are circled in chalk and photographed. Adjusters look for functional damage, such as fractured mats and exposed asphalt, rather than cosmetic marks. Damage concentrated on the windward slopes is consistent with a single storm.",
        ],
      },
      {
        heading: "Where hail is most common",
        body: [
          "Hail claims are concentrated in the central U.S., from Texas and Oklahoma north through Kansas, Nebraska, Colorado, the Dakotas and Minnesota, but damaging hail reaches most states. If you live in hail country, check after every major storm.",
        ],
      },
      {
        heading: "Timing matters",
        body: [
          "Policies require prompt notice of damage, and evidence fades as granules wash away. Get an inspection within days or a few weeks of the storm and keep a record of the date, reported hail size and your photos.",
        ],
      },
    ],
    whenToCall: [
      "You see dents on gutters, vents or the AC unit after a storm.",
      "Neighbors are getting hail inspections or new roofs.",
      "Granules are piling up at the downspouts.",
    ],
    faqs: [
      { q: "What size hail damages shingles?", a: "Hail about one inch or larger can damage standard shingles, especially older ones. Wind-driven hail does more damage." },
      { q: "Is hail damage covered by insurance?", a: "Hail is usually a covered peril, subject to your wind and hail deductible. Some policies exclude purely cosmetic damage." },
    ],
    services: ["hail-damage-roof-repair", "impact-resistant-shingles"],
    relatedArticles: ["how-roof-insurance-claims-work", "are-class-4-shingles-worth-it"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "how-roof-insurance-claims-work",
    title: "How a roof insurance claim works, step by step",
    seoTitle: "How Roof Insurance Claims Work, Step by Step",
    metaDescription:
      "Roof insurance claims explained: inspection, filing, the adjuster visit, deductibles, depreciation, supplements, and state rules that protect homeowners.",
    category: "Storms & insurance",
    status: "PUBLISHED",
    answer:
      "Get the roof inspected and documented, file the claim with your insurer, meet the adjuster on the roof (with your contractor if you like), review the estimate, and schedule the work. You pay your deductible. On replacement-cost policies, withheld depreciation is usually released after the work is finished.",
    sections: [
      {
        heading: "1. Inspect before you file",
        body: ["A roofer can tell you whether the damage looks storm-related and significant enough for a claim. That avoids filing a claim that's denied or worth less than your deductible. Ask for dated photos and a written summary."],
      },
      {
        heading: "2. File and get a claim number",
        body: ["Report the storm date, what you saw and your photos. Your insurer assigns an adjuster and schedules an inspection. Keep a log of every call and email."],
      },
      {
        heading: "3. The adjuster visit",
        body: ["The adjuster inspects the roof and the soft metals and writes an estimate. Having your roofer present helps make sure all slopes, vents, flashing and code items are seen and measured. The roofer can point out damage; negotiating the claim is between you and your insurer, or a licensed public adjuster you hire."],
      },
      {
        heading: "4. Understand the numbers",
        body: ["Your estimate and first payment usually include these items."],
        list: [
          "Replacement cost value (RCV): the full cost to replace the roof.",
          "Depreciation: on replacement-cost policies, held back until the work is done, then released.",
          "Actual cash value (ACV): RCV minus depreciation; ACV-only policies pay this and no more.",
          "Deductible: in hail and hurricane states often a percentage of dwelling coverage. You pay it.",
        ],
      },
      {
        heading: "5. Supplements and completion",
        body: ["If the roofer finds rotted decking or code-required items not in the estimate, such as ice barrier or drip edge, they document them and submit a supplement. After the work, final invoices and photos let the insurer release the remaining funds."],
      },
      {
        heading: "State rules that protect you",
        body: ["Several states regulate storm-related roofing contracts. Your state insurance department can explain what applies where you live."],
        list: [
          "Texas, Colorado and Minnesota are among the states that prohibit contractors from paying, waiving or rebating your deductible.",
          "Many states limit claim negotiation to you, an attorney or a licensed public adjuster.",
          "Some states, such as Colorado, give homeowners the right to cancel certain roofing contracts if the insurance claim is denied.",
        ],
      },
    ],
    whenToCall: [
      "A storm passed and you want to know if a claim is worth filing.",
      "You want a contractor at the adjuster inspection.",
      "Your estimate seems to miss slopes, vents or decking.",
    ],
    faqs: [
      { q: "How long do I have to file a roof claim?", a: "It depends on your policy and state; many policies require prompt notice and set a deadline after the storm. Read the policy and file promptly." },
      { q: "Should I hire a public adjuster?", a: "For large or disputed claims, a licensed public adjuster can negotiate for you for a percentage of the settlement. Small, straightforward claims often don't need one." },
    ],
    services: ["roof-insurance-claims", "storm-damage-roof-repair"],
    relatedArticles: ["how-to-spot-hail-damage-on-a-roof", "roof-checklist-after-hurricane"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "roof-checklist-after-hurricane",
    title: "Roof checklist after a hurricane or major windstorm",
    seoTitle: "Roof Checklist After a Hurricane or Windstorm",
    metaDescription:
      "What to check on your roof after a hurricane, tropical storm or derecho, what to photograph for insurance, when to tarp, and how to avoid storm chasers.",
    category: "Storms & insurance",
    status: "PUBLISHED",
    answer:
      "Once it's safe, walk around the house and photograph the roof from every side. Look for missing shingles, lifted ridge caps, damaged soffit, fallen limbs and dents, then check the attic and ceilings for water. Tarp any openings quickly, notify your insurer and schedule an inspection.",
    sections: [
      {
        heading: "Safety first",
        body: ["Injuries from falls, chainsaws, generators and downed lines are common after big storms."],
        list: [
          "Stay off the roof. Wet, damaged roofs are slippery and may not hold weight.",
          "Treat every downed line as live and report it to your utility.",
          "If a tree is on the house, stay out of the rooms below it.",
          "Run generators outside, far from windows and doors.",
        ],
      },
      {
        heading: "From the ground",
        body: [],
        list: [
          "Missing or folded-back shingles, especially along the eaves, rakes and ridge.",
          "Exposed underlayment or bare decking.",
          "Loose or missing ridge caps, vents and flashing.",
          "Soffit panels pulled out, fascia hanging, gutters pulled away.",
          "Limbs resting on the roof or debris in the valleys.",
        ],
      },
      {
        heading: "Inside",
        body: ["Check upstairs ceilings, closets and around light fixtures for stains. With a flashlight, look in the attic for daylight, wet decking and soaked insulation. If the power is out, a closed-up house can grow mold fast, so get wet materials drying."],
      },
      {
        heading: "Document, cover, report",
        body: ["Photograph everything before cleanup, including debris in the yard. Get openings tarped, keep receipts, and notify your insurer as soon as you can. After big storms roofers are booked solid, so getting on the list early matters."],
      },
      {
        heading: "Watch for storm chasers",
        body: ["After every major storm, out-of-town crews go door to door. Ask for a local address, a certificate of insurance and any license or registration your state requires. Don't sign on the spot, never pay in full upfront, and walk away from anyone offering to cover your deductible."],
      },
    ],
    whenToCall: ["Any part of the roof deck is exposed.", "Water is coming in, or ceilings are stained after the storm.", "A tree or large limb is on the roof."],
    faqs: [
      { q: "How soon after a hurricane should my roof be inspected?", a: "As soon as it's safe and a roofer is available. Tarp openings right away to prevent further damage." },
      { q: "Does a hurricane deductible apply?", a: "Many policies in coastal states apply a separate hurricane, named-storm or wind deductible, often a percentage of dwelling coverage. Check your declarations page." },
    ],
    services: ["wind-damage-roof-repair", "emergency-roof-repair", "storm-damage-roof-repair"],
    relatedArticles: ["fortified-roof-hurricane", "how-roof-insurance-claims-work"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "fortified-roof-hurricane",
    title: "What is a FORTIFIED roof, and is it worth it?",
    seoTitle: "FORTIFIED Roofs: Hurricane-Resistant Roofing Explained",
    metaDescription:
      "How the IBHS FORTIFIED Roof standard helps roofs resist hurricane wind and rain, what changes in a re-roof, and grants and discounts some states offer.",
    category: "Storms & insurance",
    status: "PUBLISHED",
    answer:
      "A FORTIFIED Roof is a re-roof built to a standard from the Insurance Institute for Business & Home Safety (IBHS): a sealed roof deck so water can't pour in if shingles blow off, stronger deck attachment with ring-shank nails, and enhanced edges. A third-party evaluator verifies it, and some states and insurers offer grants or premium discounts.",
    sections: [
      {
        heading: "What changes during a FORTIFIED re-roof",
        body: ["Most of the work happens under the shingles, while the deck is exposed."],
        list: [
          "Deck re-nailed with ring-shank nails for stronger attachment.",
          "A sealed roof deck: taped seams or a full self-adhered underlayment.",
          "Drip edge and starter strips installed and fastened to stricter edge requirements.",
          "Shingles or other coverings rated for high wind.",
          "Inspection and documentation by a certified FORTIFIED evaluator.",
        ],
      },
      {
        heading: "Why the sealed deck matters",
        body: ["In many hurricanes, losing a few shingles lets wind-driven rain pour through deck seams and ruin ceilings and insulation. Sealing the deck keeps water out even when the covering is damaged, which is why it's the core of the standard."],
      },
      {
        heading: "Grants and discounts",
        body: ["Alabama's Strengthen Alabama Homes program and Louisiana's Fortify Homes Program have offered grants toward FORTIFIED roofs, and some states require or encourage insurers to discount them. Program funding and rules change, so check with your state insurance department."],
      },
      {
        heading: "Who should consider it",
        body: ["Homeowners on or near the Gulf and Atlantic coasts who are already replacing a roof get the most value, because the upgrade costs far less when the deck is already exposed. Inland homes in high-wind areas can benefit too."],
      },
    ],
    whenToCall: ["You're replacing a roof in a hurricane-prone state.", "Your state offers FORTIFIED grants or discounts.", "You want a stronger roof after storm damage."],
    faqs: [
      { q: "Does a FORTIFIED roof cost much more?", a: "It adds some cost to a re-roof, mostly for the sealed deck and extra fastening. Grants and insurance discounts can offset part of it where available." },
      { q: "Can any roofer install a FORTIFIED roof?", a: "The roofer must follow the standard and the work must be verified by a certified FORTIFIED evaluator. Ask whether the contractor has completed FORTIFIED roofs before." },
    ],
    services: ["wind-damage-roof-repair", "roof-replacement"],
    relatedArticles: ["roof-checklist-after-hurricane", "how-roof-insurance-claims-work"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "ice-dams-what-to-do",
    title: "Ice dams: why they form and what to do about them",
    seoTitle: "Ice Dams on Your Roof: Causes, Removal & Prevention",
    metaDescription:
      "Why ice dams form, how to handle one safely now, why chipping and salt make it worse, and the insulation, ventilation and ice barrier fixes that stop them.",
    category: "Leaks & repair",
    status: "PUBLISHED",
    answer:
      "Ice dams form when heat from the house melts snow on the upper roof and the water refreezes at the cold eaves. Right now, rake snow off the lower roof from the ground and catch any drips; have the dam removed with steam. To stop them for good, air-seal and insulate the attic so the roof deck stays cold.",
    sections: [
      {
        heading: "Why they form",
        body: ["Warm air leaking into the attic heats the roof deck above freezing while the overhangs stay cold. Snow melts, runs down, and refreezes at the edge, building a ridge of ice that backs water up under the shingles. Complex roofs, finished half-story rooms and recessed lights make it worse."],
      },
      {
        heading: "What to do now",
        body: [],
        list: [
          "Use a roof rake from the ground to pull snow off the lower few feet of roof.",
          "Catch interior drips and move belongings; switch off power to wet fixtures.",
          "Have a roofer remove the dam with low-pressure steam.",
          "Don't chip with hammers or axes, and don't use salt that can damage shingles, metal and plants.",
        ],
      },
      {
        heading: "Fixing the cause",
        body: ["The lasting fix keeps heat out of the attic: seal gaps around light fixtures, plumbing and chimney chases and the attic hatch, add insulation, and make sure soffit intake and ridge exhaust are clear. When you re-roof, model codes in cold-climate areas require an ice barrier from the eave edge to at least 24 inches inside the exterior wall."],
      },
      {
        heading: "Where ice dams are common",
        body: ["New England, New York, Pennsylvania, the Great Lakes states, the Upper Midwest and mountain areas of the West see the most ice dams, especially in winters with repeated snow and thaw cycles."],
      },
    ],
    whenToCall: ["Water is coming in during a thaw.", "Thick ice is building along the eaves or gutters are pulling away.", "Ice dams return every winter."],
    faqs: [
      { q: "Do heated cables stop ice dams?", a: "They can keep a drainage path open in trouble spots, but they don't fix the heat loss that causes ice dams." },
      { q: "Does insurance cover ice dam leaks?", a: "Interior water damage from ice dams is often covered by standard homeowners policies; removing the ice and preventing it usually isn't." },
    ],
    services: ["ice-dam-removal", "roof-ventilation"],
    relatedArticles: ["hot-attic-roof-ventilation", "roof-leaking-what-to-do"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "wildfire-resistant-roofing",
    title: "Wildfire-resistant roofing: what makes a roof safer",
    seoTitle: "Wildfire-Resistant Roofing: Class A Roofs & Embers",
    metaDescription:
      "How roofs ignite in wildfires, what a Class A fire rating means, which materials qualify, and the vent, gutter and edge details that keep embers out.",
    category: "Maintenance",
    status: "PUBLISHED",
    answer:
      "Most homes ignite from wind-blown embers, not the wall of flame, and the roof is the largest target. A Class A rated roof assembly, ember-resistant vents, and clean gutters and valleys make the biggest difference. Class A options include many asphalt shingles, metal, clay and concrete tile, and some treated products.",
    sections: [
      {
        heading: "How roofs catch fire",
        body: ["Embers can travel a mile or more ahead of a fire. They land in gutters full of dry leaves, in valleys and against roof-to-wall joints, and they get sucked through attic vents. Untreated wood shakes are especially vulnerable."],
      },
      {
        heading: "What Class A means",
        body: ["Roof fire ratings come from standardized tests; Class A is the highest. Many products reach Class A only as part of a specific assembly with the right underlayment, so ask for the rated assembly, not just the shingle."],
      },
      {
        heading: "Details that matter as much as the roof",
        body: [],
        list: [
          "Ember- and flame-resistant attic and soffit vents with fine mesh.",
          "Gutters and valleys kept free of leaves and needles, or covered with noncombustible guards.",
          "Bird stops or closures at the ends of tile and metal roofs.",
          "Noncombustible drip edge and a gap-free roof-to-wall transition.",
        ],
      },
      {
        heading: "Rules in fire-prone states",
        body: ["California's wildland-urban interface building standards require Class A roofing and ember-resistant features in designated fire hazard areas, and many communities across Colorado, Oregon, Washington, Idaho, Montana, Utah, Nevada, Arizona and New Mexico have their own requirements. Check with your local building department."],
      },
    ],
    whenToCall: ["You live near forest, brush or grassland.", "Your roof is wood shake or not Class A rated.", "Your vents are open louvers without fine mesh."],
    faqs: [
      { q: "Is a metal roof fireproof?", a: "Metal is noncombustible and typically part of a Class A assembly, but embers can still enter through vents and gaps, so those details matter too." },
      { q: "Can I treat my wood shake roof instead of replacing it?", a: "Fire-retardant treatments wear off over time. In high-risk areas, replacing shakes with a Class A assembly is the more reliable choice." },
    ],
    services: ["metal-roofing", "tile-roofing", "roof-inspection"],
    relatedArticles: ["how-long-does-a-roof-last", "roof-replacement-cost-factors"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "repair-or-replace-roof",
    title: "Repair or replace your roof? How to decide",
    seoTitle: "Repair or Replace Your Roof? How to Decide",
    metaDescription:
      "When a roof repair makes sense and when replacement is the better value: age, extent of damage, repeat leaks, insurance and resale.",
    category: "Replacement",
    status: "PUBLISHED",
    answer:
      "Repair when the roof is still well within its expected life for your climate, the problem is isolated, and the shingles are still flexible. Replace when the roof is near the end of its life, damage is spread across several slopes, leaks keep coming back in different places, or a covered storm claim pays for it.",
    sections: [
      {
        heading: "Signs a repair is enough",
        body: [],
        list: [
          "One leak with a clear cause, such as a pipe boot or a flashing joint.",
          "A few shingles blown off a roof that's otherwise in good shape.",
          "Shingles still lie flat and bend without cracking.",
          "The roof has many years left for your climate.",
        ],
      },
      {
        heading: "Signs it's time to replace",
        body: [],
        list: [
          "The roof is near or past its expected life for your climate.",
          "Shingles are curling, cracking or losing granules across the roof.",
          "Leaks appear in different spots after every storm.",
          "Storm damage covers multiple slopes.",
          "Your insurer won't renew or is moving the roof to actual-cash-value coverage because of its age.",
        ],
      },
      {
        heading: "The insurance angle",
        body: ["If storm damage is covered, a claim may pay for most of a replacement minus your deductible. For an older roof with storm damage, that often makes replacement the better choice. Some insurers also charge more, or pay less, for older roofs."],
      },
      {
        heading: "Selling soon?",
        body: ["Buyers' inspectors flag aging roofs, and lenders and insurers may require repairs before closing. A roof inspection report helps you decide whether to repair, replace or offer a credit."],
      },
    ],
    whenToCall: ["You've had more than one leak in a year.", "Your roof is aging and you've had a storm.", "An insurer or buyer's inspector questioned the roof."],
    faqs: [
      { q: "How much of a roof can be repaired before replacing makes more sense?", a: "When damage reaches roughly a quarter or more of the roof, or spans several slopes, replacement usually costs less over time than repeated repairs. Florida has specific rules on partial replacements tied to the building code." },
      { q: "Will a partial replacement match?", a: "Rarely exactly. Sun-faded shingles look different from new ones, which matters on visible slopes." },
    ],
    services: ["roof-replacement", "roof-repair", "roof-inspection"],
    relatedArticles: ["how-long-does-a-roof-last", "roof-replacement-cost-factors"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "how-long-does-a-roof-last",
    title: "How long does a roof last? It depends on your climate",
    seoTitle: "How Long Does a Roof Last? Lifespans by Climate",
    metaDescription:
      "Real-world roof lifespans for asphalt, Class 4, metal, tile and flat roofs, and how heat, hail, hurricanes, snow and moss change them by region.",
    category: "Replacement",
    status: "PUBLISHED",
    answer:
      "Architectural asphalt shingles typically last about 15 to 30 years, standing seam metal 40 years or more, clay and concrete tile 50 years or more (with underlayment replaced sooner), and flat membranes about 15 to 30 years. Hot, sunny and storm-prone regions sit at the low end of those ranges.",
    sections: [
      {
        heading: "Typical lifespans",
        body: ["Ranges assume correct installation and reasonable maintenance."],
        list: [
          "Three-tab asphalt shingles: about 12 to 20 years.",
          "Architectural shingles: about 15 to 30 years.",
          "Class 4 impact-resistant shingles: similar or longer, with better hail survival.",
          "Standing seam metal: 40 years or more.",
          "Clay or concrete tile: 50 years or more; underlayment often 20 to 30 years.",
          "Modified bitumen, EPDM or TPO flat roofs: about 15 to 30 years.",
        ],
      },
      {
        heading: "How climate changes the number",
        body: [],
        list: [
          "South and Southwest: heat and UV dry out asphalt; shingles often land at 15 to 20 years.",
          "Plains and Front Range: hail can end a roof's life early regardless of age.",
          "Gulf and Atlantic coasts: hurricanes and salt air stress edges and metals.",
          "North: freeze-thaw, ice dams and snow load wear flashing and eaves.",
          "Pacific Northwest: moss and constant moisture shorten life on shaded roofs.",
        ],
      },
      {
        heading: "What extends roof life anywhere",
        body: [],
        list: [
          "Balanced attic ventilation with clear soffit intake.",
          "Keeping valleys and gutters clear.",
          "Replacing pipe boots before they crack.",
          "Trimming branches away from the roof.",
          "Inspections after major storms.",
        ],
      },
      {
        heading: "Finding your roof's age",
        body: ["Check closing documents, permit records, the seller's disclosure or a shingle wrapper in the attic. A roofer can also estimate age from shingle type and condition."],
      },
    ],
    whenToCall: ["Your roof is aging and you don't know its condition.", "Your insurer asked for the roof's age.", "You see curling, granule loss or brittle shingles."],
    faqs: [
      { q: "Does a lifetime shingle warranty mean the roof lasts forever?", a: "No. It covers manufacturing defects, usually with coverage reducing over time, and doesn't guarantee lifespan in your climate." },
      { q: "Do darker shingles wear out faster?", a: "They run hotter, which can age them somewhat faster in hot climates, especially with poor ventilation." },
    ],
    services: ["roof-replacement", "roof-inspection", "roof-ventilation"],
    relatedArticles: ["repair-or-replace-roof", "hot-attic-roof-ventilation"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "are-class-4-shingles-worth-it",
    title: "Are Class 4 impact-resistant shingles worth it?",
    seoTitle: "Are Class 4 Impact-Resistant Shingles Worth It?",
    metaDescription:
      "What Class 4 shingles are, how the UL 2218 rating works, insurance discounts, extra cost, and which homeowners benefit most.",
    category: "Replacement",
    status: "PUBLISHED",
    answer:
      "Class 4 shingles are worth pricing for most homes being re-roofed in hail-prone states. They cost more than standard architectural shingles, but they resist hail better and insurers in many hail states discount premiums for them, which can recover part of the cost over time.",
    sections: [
      { heading: "What Class 4 means", body: ["The rating comes from UL 2218. Steel balls up to two inches across are dropped on the shingle, and a Class 4 product doesn't crack. Most use rubber-modified (SBS) asphalt that flexes on impact."] },
      { heading: "The insurance discount", body: ["Insurers in hail-prone states often discount premiums for impact-resistant roofs, and some states require insurers to offer a discount. The amount varies widely, so call your agent with the specific product name before deciding."] },
      {
        heading: "Who benefits most",
        body: [],
        list: [
          "Homes in Texas, Oklahoma, Kansas, Nebraska, Colorado, the Dakotas, Minnesota and Iowa.",
          "Homeowners replacing a roof after a hail claim, who pay only the upgrade difference.",
          "Owners planning to stay many years.",
          "Homes on exposed lots that also want strong wind ratings.",
        ],
      },
      { heading: "The limits", body: ["They aren't hail-proof, and very large hail still damages them. They also need correct installation to keep the rating. Compare warranties and wind ratings along with the impact class."] },
    ],
    whenToCall: ["You're getting replacement quotes and want Class 4 priced.", "Your claim was approved and you're considering an upgrade."],
    faqs: [
      { q: "Do Class 4 shingles look different?", a: "No. They look like standard architectural shingles and come in similar colors." },
      { q: "Can my claim pay for Class 4?", a: "Usually the claim pays for like-kind shingles, and you pay the difference to upgrade, unless your existing roof was already Class 4." },
    ],
    services: ["impact-resistant-shingles", "hail-damage-roof-repair"],
    relatedArticles: ["how-to-spot-hail-damage-on-a-roof", "roof-replacement-cost-factors"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "black-streaks-on-roof",
    title: "Black streaks or moss on your roof: what they are and what to do",
    seoTitle: "Black Streaks & Moss on Your Roof: Causes and Cleaning",
    metaDescription:
      "Black streaks are algae and green growth is moss. Why they grow, which one damages shingles, how to remove them safely, and how to keep them from returning.",
    category: "Maintenance",
    status: "PUBLISHED",
    answer:
      "Black streaks are almost always an algae called Gloeocapsa magma, which thrives on humid, shaded roofs and is mostly cosmetic. Moss is different: it holds water and lifts shingles. Soft washing with a roof-safe cleaner removes both, and zinc or copper strips and algae-resistant shingles slow their return.",
    sections: [
      { heading: "Where it grows", body: ["Algae streaks are most common in the humid Southeast and Gulf states, while moss thrives in the damp Pacific Northwest and on heavily shaded roofs anywhere. North-facing slopes stay damp longest, so growth shows up there first."] },
      { heading: "Is it damaging the roof?", body: ["Algae mostly darkens the roof and can raise heat absorption slightly. Moss and lichen hold moisture against shingles and can lift them, so they should be removed."] },
      {
        heading: "How to remove it safely",
        body: [],
        list: [
          "Use a low-pressure soft wash with a cleaner made for asphalt roofs.",
          "Never pressure wash: it strips granules and can void the warranty.",
          "Protect plants below with water before and after cleaning.",
          "Leave steep or two-story roofs to a professional.",
        ],
      },
      { heading: "Keeping it away", body: ["Trim branches to let in more sun. Zinc or copper strips near the ridge release metal ions when it rains, slowing regrowth. When you replace the roof, choose shingles with algae-resistant granules."] },
    ],
    whenToCall: ["Moss or lichen is growing on the roof.", "You want the roof cleaned without risking the shingles.", "Growth came back within a year."],
    faqs: [
      { q: "Does insurance cover algae or moss?", a: "No. It's considered maintenance, not damage." },
      { q: "How long does a roof cleaning last?", a: "Typically a few years, longer with zinc or copper strips and more sun on the roof." },
    ],
    services: ["roof-maintenance", "asphalt-shingle-roofing"],
    relatedArticles: ["how-long-does-a-roof-last", "hot-attic-roof-ventilation"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "hot-attic-roof-ventilation",
    title: "Why is my attic so hot (or damp)? Roof ventilation explained",
    seoTitle: "Hot or Damp Attic? Roof Ventilation Explained",
    metaDescription:
      "How balanced roof ventilation works, why attics overheat in summer and grow frost in winter, why mixing vent types backfires, and what a roofer can fix.",
    category: "Maintenance",
    status: "PUBLISHED",
    answer:
      "Attics overheat in summer because the sun heats the roof deck and the air has nowhere to go, and they collect frost and moisture in winter when warm, humid household air leaks in. Balanced ventilation, with intake at the soffits and one type of exhaust near the ridge, plus air sealing, fixes both.",
    sections: [
      { heading: "How ventilation works", body: ["Outside air enters through soffit vents under the eaves and rises as it warms, leaving through ridge vents or other exhaust near the peak. Codes and shingle manufacturers specify how much open vent area an attic needs, split roughly evenly between intake and exhaust."] },
      {
        heading: "Common problems",
        body: [],
        list: [
          "Soffit vents blocked by paint or blown insulation.",
          "Turbines, powered fans and ridge vents mixed on one roof, short-circuiting each other.",
          "Too little intake for the amount of exhaust.",
          "Bathroom fans venting into the attic instead of outside.",
        ],
      },
      { heading: "Hot climates vs. cold climates", body: ["In the South and Southwest, the goal is removing heat that bakes shingles from below and burdens attic ductwork. In the North, the goal is keeping the deck cold and dry: air sealing stops moist air from reaching the attic, and ventilation removes what gets through, which limits frost and ice dams."] },
      { heading: "What to ask for", body: ["Ask the roofer to calculate the required vent area and to include soffit intake, insulation baffles and a single exhaust type in the scope. The best time to fix ventilation is during a re-roof."] },
    ],
    whenToCall: ["Upstairs rooms are much hotter than downstairs.", "Shingles are aging early or blistering.", "There's frost, mildew or dampness in the attic."],
    faqs: [
      { q: "Should I add a solar attic fan?", a: "Only as part of a balanced design. A powered fan with too little intake can pull conditioned air out of the house." },
      { q: "Can an attic have too much ventilation?", a: "Mixing exhaust types or adding powered fans without enough intake causes more problems than the total vent area. Balance matters more than quantity." },
    ],
    services: ["roof-ventilation", "ice-dam-removal", "fascia-soffit-repair"],
    relatedArticles: ["ice-dams-what-to-do", "how-long-does-a-roof-last"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "roof-replacement-cost-factors",
    title: "What decides the cost of a new roof",
    seoTitle: "Roof Replacement Cost Factors: What Sets the Price",
    metaDescription:
      "The factors that set roof replacement prices: size in squares, pitch, materials, decking, ice barrier, ventilation, permits, codes and storm demand.",
    category: "Cost",
    status: "PUBLISHED",
    answer:
      "Roof replacement prices are driven by roof size in squares, pitch and complexity, the material chosen, decking repairs, code items such as ice barrier and drip edge, ventilation and flashing scope, permits or special inspections, and demand after storms. Compare quotes line by line, not just by the total.",
    sections: [
      { heading: "Size and complexity", body: ["Roofers price by the square, 100 square feet of roof surface. A steep hip roof with many valleys, dormers and walls takes more labor, waste and flashing than a simple gable roof of the same size."] },
      {
        heading: "Materials",
        body: [],
        list: [
          "Standard architectural shingles cost the least of the common options.",
          "Designer and Class 4 shingles cost more per square.",
          "Standing seam metal and tile cost considerably more but last longer.",
          "Synthetic underlayment, ice barrier and new drip edge add to the base cost.",
        ],
      },
      { heading: "Hidden items", body: ["Rotted decking is found only after tear-off, so quotes usually include a per-sheet price. Extra shingle layers, ventilation upgrades, chimney work, skylights and gutters also change the total."] },
      { heading: "Location and timing", body: ["Labor and material costs vary by region. Permits, coastal wind or wildfire code requirements, HOA rules, short building seasons in cold states, and spikes in demand after major storms all affect pricing and schedules."] },
      {
        heading: "Comparing quotes",
        body: ["Ask every contractor to list the same items."],
        list: [
          "Number of squares and the waste factor.",
          "Exact roofing product, underlayment, ice barrier and drip edge.",
          "Whether flashing, boots and vents are replaced or reused.",
          "Decking price per sheet.",
          "Workmanship warranty length, in writing.",
        ],
      },
    ],
    whenToCall: ["You want a written, itemized replacement quote.", "Your quotes are far apart and you want another measurement."],
    faqs: [
      { q: "Why don't you list prices?", a: "Prices depend on the roof, materials, region and timing, and each contractor sets its own. An itemized quote after measurement is the reliable number." },
      { q: "Is the cheapest quote a bad sign?", a: "Not necessarily, but check what's left out: reused flashing, no drip edge, no ice barrier where code requires it, or a short workmanship warranty." },
    ],
    services: ["roof-replacement", "asphalt-shingle-roofing", "metal-roofing"],
    relatedArticles: ["roof-repair-cost-factors", "metal-roof-cost-factors", "metal-roof-vs-shingles"],
    published: P,
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "roof-repair-cost-factors",
    title: "What decides the cost of a roof repair",
    seoTitle: "Roof Repair Cost Factors: What Sets the Price",
    metaDescription:
      "Roof repair cost is set by the cause, repair size, pitch, access, decking, shingle matching and timing. How to compare itemized repair quotes line by line.",
    category: "Cost",
    status: "PUBLISHED",
    answer:
      "A roof repair quote is set by what actually failed, how much of the roof is involved, pitch and access, whether the decking underneath is sound, how closely new shingles can match the old ones, and how urgent the job is. Small, contained fixes such as a pipe boot or a few shingles sit at the lower end of the range; repairs that open up decking, flashing systems or whole slopes sit higher. Each contractor sets its own price, so the reliable comparison is an itemized written quote after an inspection, not a number quoted sight unseen.",
    sections: [
      {
        heading: "Start with the cause, not the symptom",
        body: [
          "Most repair quotes go wrong before anyone climbs a ladder, because the homeowner is pricing the symptom (a ceiling stain, a drip in the hallway) while the roofer has to price the cause. Water rarely drips straight down from where it enters. It runs along decking, rafters and insulation, so a stain can sit several feet from the failed pipe boot, lifted shingle edge or cracked flashing that let it in. That is why a credible quote starts with an inspection of the roof surface and the attic underside, and why two quotes for the same stain can describe completely different work.",
          "The cause also decides the size of the job. Resealing a boot is a small, contained repair. Replacing step flashing along a chimney means removing shingles course by course up the slope, fitting new metal, and re-laying the field. Both can present as the same drip. When you compare quotes, compare the diagnosed cause first: if one contractor names a boot and another names flashing, you are not looking at two prices for one job, you are looking at two different jobs. Our [roof leak repair cost factors](/resources/roof-leak-repair-cost-factors/) guide breaks down the common leak causes one by one.",
        ],
      },
      {
        heading: "The factors that move a repair quote",
        body: ["Roughly in order of impact, these are the drivers a roofer is pricing:"],
        list: [
          "Scope of the failure: a single boot, vent or a handful of shingles is the smallest job; a valley, chimney flashing system or a whole slope section is a different category of work.",
          "Decking condition: if water has softened the plywood or boards under the repair, that section has to be cut out and replaced before new roofing goes on. Decking is the most common reason a repair grows once it is opened up.",
          "Pitch and height: steep roofs need roof jacks, harnesses and slower movement, and two- or three-story access adds ladder and material-handling time to every step.",
          "Access around the house: tight side yards, fences, landscaping, solar panels and skylights all slow the work and can require extra protection or removal and refitting.",
          "Material matching: architectural shingles in a current color are easy to match closely. Discontinued colors, designer profiles, tile and metal panels take longer to source, and a poor match may mean replacing a larger, visible section.",
          "Roof age and brittleness: on an older roof, lifting surrounding shingles to make a repair can crack them, so the repair area often has to grow to reach sound material.",
          "Urgency and season: emergency tarping during a storm, after-hours attendance and peak-season demand after hail or hurricane events all price differently from a scheduled repair in a quiet month.",
          "Permits and code items: most small repairs need no permit, but larger sections, structural decking work or work in strict jurisdictions can trigger one, and the contractor should say so in the quote.",
        ],
      },
      {
        heading: "A relative ladder: smaller to larger repairs",
        body: [
          "Without attaching figures, repairs sort into a fairly consistent order. At the lower end are single-component fixes: a cracked pipe boot, a resealed vent, a few replaced shingles, a resealed flashing joint. In the middle sit section repairs: a run of step flashing, a valley section, a skylight flashing kit, a patch of decking with new underlayment and shingles over it. Higher still are slope-level jobs: stripping and re-laying a large area, structural decking replacement, or repairs on tile, slate and standing seam metal, where the material itself and the specialist labor both cost more than asphalt work. If a quote for a boot replacement reads like a slope-level job, or a valley rebuild reads like a boot job, ask what is included and what is missing.",
          "That ladder is also your sense-check against pressure. A repair that keeps growing in conversation, from a boot to a slope to a full replacement, without photos showing why, deserves a second inspection. Conversely, a very cheap quote for a flashing system often means sealant smeared over the joint rather than metal replaced, which hides the cause and fails early. Sealant has a place in roofing, but as a finish on a correct repair, not as the repair itself.",
        ],
      },
      {
        heading: "Why quotes for the same roof differ",
        body: [
          "Homeowners often assume the spread between quotes is mostly margin. In practice it is mostly scope. One roofer prices resealing, another prices replacement. One includes decking allowance, another excludes it and will charge extra if the deck is soft. One replaces the boot and the surrounding shingles, another reuses shingles that have already been lifted once. One carries the insurance and licensing your state requires and prices that overhead in; another may not. None of that is visible in a single total, which is why the total is the least useful number on the page.",
          "Ask every contractor to itemize the same things: the diagnosed cause with photos, exactly what will be removed and replaced, the materials by name, what happens if decking is damaged, how the repair ties into the surrounding roof, cleanup, and the workmanship warranty in writing. When the scopes match, prices usually move much closer together, and the remaining difference is a fair reflection of labor, overhead and warranty. When a contractor will not itemize, that is information too.",
        ],
      },
      {
        heading: "Repair now or replace soon: the cost crossover",
        body: [
          "At some point a repair stops being good value, and an honest roofer will say so. The signals are a roof near the end of its expected life, shingles that are brittle or losing granules across every slope, repeated leaks in different places, and damage spread widely enough that each repair disturbs the next weak area. Paying for a large repair on a roof you will replace within a season or two is money that cannot be recovered. Our [repair or replace](/resources/repair-or-replace-roof/) guide walks through that decision, and the [roof replacement cost factors](/resources/roof-replacement-cost-factors/) guide explains what sets a replacement quote if you go that way.",
          "The reverse mistake is replacing a roof that only needed a contained repair. A sound roof with one failed boot or one flashing joint does not need a tear-off, and a contractor who jumps straight to replacement without showing widespread failure is selling, not diagnosing. Photos of the whole roof, not just the damaged corner, are what separate the two situations.",
        ],
      },
      {
        heading: "How to get a quote you can compare",
        body: ["A short checklist keeps every contractor pricing the same job:"],
        list: [
          "Inspection first, quote second: roof surface and attic, with dated photos of the cause.",
          "Written scope: what is removed, what is replaced, and with which named materials.",
          "Decking terms stated before work starts, so a soft section is not a surprise negotiation mid-job.",
          "How the repair integrates with surrounding shingles, underlayment and flashing.",
          "Cleanup and disposal of removed material included or stated.",
          "Workmanship warranty length and what it covers, in writing.",
          "License or registration and liability insurance proof for your state, shown before work begins.",
          "Payment terms that do not require paying in full before the repair is done.",
        ],
      },
      {
        heading: "Getting connected with a local roofer",
        body: [
          "Ridgewise Roofing is a referral service: we do not perform roofing work, and the independent contractors in our network set their own prices and terms. Call (888) 856-2240 or send a request with your ZIP code and a description of the problem, and we will connect you with an independent local [roof repair](/roofing-services/roof-repair/) contractor who can inspect, photograph the cause and quote the repair in writing. If water is actively coming in, say so on the call so the contractor knows tarping may be needed first; see [emergency roof repair](/roofing-services/roof-repair/emergency-roof-repair/) for what that visit involves.",
        ],
      },
    ],
    whenToCall: [
      "Water is dripping or a ceiling stain is growing after rain.",
      "Shingles, ridge caps or flashing pieces are on the ground after wind.",
      "A repair quote arrived without an inspection or photos of the cause.",
      "Quotes for the same problem describe completely different work.",
      "The roof is older and you want an honest repair-versus-replace view.",
    ],
    faqs: [
      { q: "Why don't you list roof repair prices?", a: "Because the same symptom can be a boot, a flashing system or soft decking, and each contractor sets its own price by region, pitch and scope. A published range would mislead more than it helps; an itemized quote after inspection is the reliable figure." },
      { q: "Is the cheapest repair quote a bad sign?", a: "Not always, but check the scope. Cheap quotes often mean sealant over a joint instead of replaced metal, reused shingles, no decking terms, or no workmanship warranty. Compare itemized scopes, not totals." },
      { q: "Can a roofer quote a repair over the phone?", a: "Only as a rough conversation. A firm price needs the cause found and photographed, the decking checked and the pitch and access seen. Be cautious with a fixed price given sight unseen." },
      { q: "What if the decking is damaged under the repair?", a: "The soft section is cut out and replaced before new roofing goes on. Good quotes state the decking terms upfront so the change is agreed before the roof is opened, not negotiated during the job." },
      { q: "Does homeowners insurance pay for roof repairs?", a: "Policies generally respond to sudden events such as wind, hail or a fallen limb, not wear and age. If a storm caused the damage, photograph everything and read our storm damage cost factors guide before filing." },
    ],
    services: ["roof-repair", "roof-leak-repair", "roof-inspection"],
    relatedArticles: ["roof-leak-repair-cost-factors", "repair-or-replace-roof", "roof-replacement-cost-factors"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "roof-leak-repair-cost-factors",
    title: "What decides the cost of fixing a roof leak",
    seoTitle: "Roof Leak Repair Cost Factors by Cause",
    metaDescription:
      "Leak repair cost depends on the cause: pipe boots, flashing, valleys, skylights or decking. What each fix involves and how to compare leak repair quotes.",
    category: "Cost",
    status: "PUBLISHED",
    answer:
      "The cost of fixing a roof leak is decided mainly by the cause. A cracked pipe boot or a resealed vent is a small, contained job. Failed chimney or wall flashing, a worn valley, a skylight flashing kit or soft decking each involve removing and re-laying sections of roof, and price accordingly. Pitch, access, interior damage and urgency move the quote further. Because the stain rarely sits under the entry point, the inspection that finds the true cause is what makes any quote meaningful.",
    sections: [
      {
        heading: "Why the cause sets the price",
        body: [
          "A leak is a symptom with a short list of usual causes, and each cause is a different job with different materials and labor. Homeowners naturally ask what a leak costs to fix, but roofers price boots, flashing, valleys and decking. Until someone has traced the water path, any figure is a guess, and guesses tend to be wrong in the direction that suits the person guessing. A careful inspection checks the roof surface above and around the stain, the flashing and penetrations uphill of it, and the attic underside, where wet decking, dark trails and soaked insulation show the route water actually took.",
          "Conditions narrow the cause before anyone climbs up. Leaks only in wind-driven rain point to flashing, lifted shingle edges or vent boots that stay dry in straight-down rain. Leaks during winter thaws in snowy states are often ice dams backing water under shingles. A stain that grows in every rain, in the same place, with a vent pipe or chimney uphill, has an obvious first suspect. Tell the roofer the pattern; it shortens the diagnosis and keeps the quote honest. If water is coming in right now, our [roof leaking what to do](/resources/roof-leaking-what-to-do/) guide covers the first hour.",
        ],
      },
      {
        heading: "Leak causes, from smaller to larger jobs",
        body: ["In rough order of job size, the common causes price like this:"],
        list: [
          "Pipe boots and vent flashings: the rubber collar around a plumbing vent cracks with sun and age. Replacing the boot and the shingles around it is one of the smallest roof repairs, and one of the most common leak fixes.",
          "Exposed fasteners and sealant joints: backed-out nails, cracked sealant on ridge caps or vents. Small work, but worth checking the surrounding area for the same aging.",
          "Step and counterflashing at walls and chimneys: the metal system where a slope meets a vertical surface. Proper repair means removing shingles course by course, replacing or refitting metal, and re-laying the field. Sealant over the joint is a temporary patch, not the fix.",
          "Valleys: the channel where two slopes meet carries the most water on the roof. A failed valley lining or worn valley shingles means stripping both sides of the valley and rebuilding it, a mid-to-larger repair.",
          "Skylight flashing kits: leaks at skylight corners usually need the flashing kit replaced and shingles re-laid around the unit, sometimes the unit itself if seals have failed.",
          "Soft or rotted decking: where a long-running leak has damaged the wood, the section is cut out and replaced, with new underlayment and shingles over it. The longer a leak runs, the more likely this item joins the quote.",
          "Widespread shingle failure: brittle, curling or granule-bare shingles leaking in several places is no longer a leak repair; it is a roof at the end of its life, and replacement pricing applies.",
        ],
      },
      {
        heading: "The other factors in a leak quote",
        body: [
          "Pitch and access apply to leak work exactly as they do to any repair: steep, high or obstructed roofs take longer and need more safety equipment. Interior scope matters too. The roofer fixes the roof; wet insulation, stained drywall and any mold growth inside are separate work, sometimes by a different trade, and should not be silently bundled into or excluded from the conversation. Ask what the quote covers above the ceiling and what it does not.",
          "Urgency changes pricing because it changes scheduling. Emergency tarping during a storm, then a return visit to repair properly once the roof is dry, is two attendances and prices as such. A leak that can wait for a dry, scheduled visit is one. Neither is unreasonable; what matters is that the quote says which you are buying. Tarping buys time and prevents further interior damage, and keeping the receipt matters if an insurance claim follows, since reasonable steps to prevent further damage are often reimbursed on covered claims.",
        ],
      },
      {
        heading: "Temporary patches versus permanent repairs",
        body: [
          "There is a real place for a temporary patch: stopping water tonight, ahead of a proper repair in dry weather. The problem is patches sold as repairs. Roofing cement smeared over shingles in the rain does not stick properly, traps moisture, and hides the cause from the next inspection. Interior sealant on a ceiling stain does nothing to the roof at all. If a quote is mostly sealant, ask what component is actually being replaced, and get the answer in writing.",
          "A permanent repair replaces the failed component and integrates it with the surrounding roof: new boot with shingles correctly lapped over its flange, new flashing metal woven into the courses, new valley lining under re-laid shingles. That integration is the labor you are paying for, and it is why a correct flashing repair costs more than a tube of sealant and lasts years longer.",
        ],
      },
      {
        heading: "When a leak means insurance, and when it does not",
        body: [
          "Homeowners policies generally respond to sudden, accidental events: wind lifting shingles, hail damage, a limb through the deck. They generally do not pay for wear, age or a boot that cracked after years of sun. Filing a claim for a maintenance leak can cost more in deductible and record than the repair itself, while failing to document a genuine storm loss can weaken a valid claim. Photograph the ceiling, the attic and anything visible from the ground, note the date and weather, and read [how roof insurance claims work](/resources/how-roof-insurance-claims-work/) before deciding. Our [storm damage roof repair cost factors](/resources/storm-damage-roof-repair-cost-factors/) guide covers the storm side in detail.",
        ],
      },
      {
        heading: "Comparing leak repair quotes",
        body: ["Ask every contractor the same questions:"],
        list: [
          "What is the cause, and can you show me photos of it?",
          "What exactly will be removed and replaced, with which materials?",
          "Is decking sound, and what are the terms if it is not?",
          "Is this a permanent repair or a temporary patch, and what warranty backs it?",
          "What is excluded: interior drywall, insulation, painting?",
          "License or registration and liability insurance proof for your state, before work begins.",
        ],
      },
      {
        heading: "Getting connected with a local roofer",
        body: [
          "Ridgewise Roofing is a referral service: we do not perform roofing work, and independent contractors in our network set their own prices and terms. Call (888) 856-2240 or send a request with your ZIP code, and we will connect you with an independent local [roof leak repair](/roofing-services/roof-repair/roof-leak-repair/) contractor who can trace the cause and quote the fix in writing. For the wider picture on repair pricing, see [roof repair cost factors](/resources/roof-repair-cost-factors/); if the leak is active and severe, [emergency roof repair](/roofing-services/roof-repair/emergency-roof-repair/) explains tarping and first attendance.",
        ],
      },
    ],
    whenToCall: [
      "Water is actively dripping or a stain is spreading.",
      "The leak returns with wind-driven rain or every thaw.",
      "A previous patch has failed or the cause was never named.",
      "There is a musty smell, sagging drywall or visible mold near the stain.",
      "Storm damage is suspected and documentation is needed for insurance.",
    ],
    faqs: [
      { q: "Why can't a roofer price my leak over the phone?", a: "Because the stain does not reveal the cause. A boot, flashing, valley and decking are different jobs at different prices, and only an inspection of the roof and attic shows which one you have." },
      { q: "Is a sealant patch ever the right fix?", a: "As a temporary measure to stop water before a proper repair, yes. As the permanent repair for failed flashing or a cracked boot, no: the failed component needs replacing and integrating with the surrounding shingles." },
      { q: "Will fixing the leak fix my ceiling stain?", a: "No. The roofer stops water at the roof. Wet insulation, drywall repair and painting are interior work, quoted separately once everything is dry." },
      { q: "My roof only leaks in heavy wind. Why?", a: "Wind pushes water sideways and uphill under lifted shingle edges, flashing and vent boots that shed straight-down rain fine. That pattern points the inspection at flashing and penetrations first." },
      { q: "Should I file an insurance claim for a leak?", a: "If a sudden storm event caused it, document everything and consider it. If it is age and wear, such as a cracked boot, it is normally maintenance and filing rarely helps. The deductible comparison decides most cases." },
    ],
    services: ["roof-leak-repair", "emergency-roof-repair", "flashing-chimney-repair"],
    relatedArticles: ["roof-repair-cost-factors", "roof-leaking-what-to-do", "storm-damage-roof-repair-cost-factors"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "metal-roof-cost-factors",
    title: "What decides the cost of a metal roof",
    seoTitle: "Metal Roof Cost Factors: What Sets the Price",
    metaDescription:
      "Metal roof cost is set by panel type, gauge, finish, roof complexity, tear-off, decking and trim work. Corrugated vs standing seam vs metal shingles compared.",
    category: "Cost",
    status: "PUBLISHED",
    answer:
      "A metal roof quote is set by the panel system chosen, metal gauge and finish, roof size and complexity, whether the old roof is torn off or covered, decking and underlayment scope, and the amount of trim, flashing and penetration work. Exposed-fastener corrugated or ribbed panels sit at the lower end of metal pricing; standing seam systems sit higher; metal shingles and premium finishes sit higher still. Metal costs more upfront than architectural shingles and is bought for service life, so compare itemized quotes on specification, not just totals.",
    sections: [
      {
        heading: "The panel system is the biggest single driver",
        body: [
          "Metal roofing is not one product. Exposed-fastener panels, the corrugated and ribbed profiles screwed through the face of the panel, are the simplest to manufacture and install, and price at the lower end of metal. Their screws and washers are a maintenance item over the life of the roof, since washers age and fasteners can back out with thermal movement. Standing seam systems hide the fasteners under raised seams, allow panels to move with temperature, and demand more precise fabrication and installation; they sit noticeably higher. Metal shingles, shakes and tile profiles are formed to imitate other materials, involve many more pieces and trim details, and generally sit at the top of the residential metal range.",
          "Within each system, gauge and finish move the price. Thicker steel costs more and resists denting better. Paint systems range from basic polyester to premium fluoropolymer finishes with longer fade and chalk warranties, and coastal or high-UV environments justify the better finish. Aluminum costs more than steel and earns it where salt air would corrode steel; copper and zinc are architectural materials priced in a different league entirely. A quote that just says metal roof, without profile, gauge and finish named, cannot be compared with anything.",
        ],
      },
      {
        heading: "Roof size, pitch and complexity",
        body: [
          "Like every roof, metal is priced largely by area, in squares of 100 square feet, but complexity bites harder with metal than with shingles. Shingles are small and forgiving around dormers, valleys and hips. Metal panels are long and stiff: every valley, hip, dormer cheek and chimney needs formed trim pieces, careful cutting and sealed joints, and waste rises on cut-up roofs. A simple gable roof is the most economical shape for metal; a steep, multi-plane roof with several dormers can carry a substantially higher price per square for the same panel.",
          "Pitch matters at both ends. Very low slopes need specific panel types and seam sealing to stay watertight, and some profiles are not rated for them at all. Steep slopes slow installation and add safety equipment. Access, height and obstructions such as solar arrays add handling time, and removing and refitting solar is its own line item that should appear in the quote rather than surprise you later.",
        ],
      },
      {
        heading: "Tear-off, decking and what goes under the metal",
        body: [
          "Whether the existing roof comes off is a major fork in the quote. Installing metal over a single sound layer of shingles, with proper underlayment and sometimes battens, avoids tear-off and disposal cost. Tearing off to the deck allows inspection and repair of the wood, a cleaner substrate and often a better warranty position, at higher cost. Local code may limit layers or require tear-off regardless. Neither answer is automatically right; what matters is that the quote states which is included and why, and that soft decking found during the work has agreed terms.",
          "Underlayment choice matters more under metal than many homeowners expect, because metal roofs can see condensation on their underside in some climates. High-temperature underlayments are specified for metal applications, and ice barrier at eaves and valleys is code in cold states. Ventilation design, ridge vent details and how penetrations such as vents, boots and skylights are flashed with metal-compatible components all belong in the specification. Reusing old plastic boots against a roof meant to last decades is false economy; ask what penetration flashings are included.",
        ],
      },
      {
        heading: "Trim, flashing and the details that separate quotes",
        body: [
          "A metal roof is a system of panels plus everything that finishes its edges: eave and rake trim, ridge caps, valley metal, hip caps, chimney and wall flashing, and closures that keep wind-driven rain and pests out of panel ribs. Two quotes for the same panel can differ mainly here, in how much is custom-formed on site versus pre-formed, and how carefully transitions are detailed. Snow country adds snow guards to protect entries and walkways; hurricane coasts add enhanced fastening patterns and wind-uplift requirements that change both material and labor.",
          "Warranties need reading rather than assuming. Paint warranties cover fade and chalk within stated limits; substrate warranties cover perforation; workmanship warranties come from the installer and vary widely. A long paint warranty on a poorly detailed roof still leaks at the details. Ask for the warranty documents for the exact panel and finish quoted, and the installer's workmanship terms in writing.",
        ],
      },
      {
        heading: "Where metal sits against other materials",
        body: [
          "On upfront price, metal sits above architectural asphalt shingles, roughly alongside or above designer and Class 4 shingles depending on system, and below natural slate and most clay tile work. The economic case for metal is service life and low maintenance over that life, not first cost, which is why the comparison that matters is cost over the years you expect to own the home. Our [metal roof vs shingles](/resources/metal-roof-vs-shingles/) guide works through lifespan, maintenance, noise, hail and resale considerations side by side, and [roof replacement cost factors](/resources/roof-replacement-cost-factors/) covers the shared drivers of any re-roof.",
        ],
      },
      {
        heading: "Comparing metal roof quotes",
        body: ["Insist on the same specification from every contractor:"],
        list: [
          "Panel profile and system: exposed-fastener, standing seam or metal shingle, named exactly.",
          "Metal type and gauge, and the paint finish with its warranty terms.",
          "Tear-off or overlay, number of existing layers, and decking terms.",
          "Underlayment type, ice barrier scope and ventilation plan.",
          "Trim and flashing scope: valleys, hips, ridge, chimneys, walls, penetrations and closures.",
          "Snow guards or enhanced wind fastening where your climate requires them.",
          "Workmanship warranty in writing, and who honors it.",
          "License or registration and liability insurance proof for your state.",
        ],
      },
      {
        heading: "Getting connected with a local metal roofer",
        body: [
          "Ridgewise Roofing is a referral service: we do not perform roofing work, and independent contractors in our network set their own prices and terms. Call (888) 856-2240 or send a request with your ZIP code, and we will connect you with an independent local [metal roofing](/roofing-services/roof-replacement/metal-roofing/) contractor who can measure the roof, specify a panel system and quote it item by item. If you are still deciding between materials, read [metal roof vs shingles](/resources/metal-roof-vs-shingles/) first so the quotes you request are for the roof you actually want.",
        ],
      },
    ],
    whenToCall: [
      "You want metal specified and quoted against a shingle option.",
      "Quotes name different panel systems and cannot be compared.",
      "The existing roof is near replacement and you are weighing lifespan.",
      "Coastal, snow or high-wind requirements affect the specification.",
      "An existing metal roof leaks at seams, fasteners or flashing.",
    ],
    faqs: [
      { q: "Why is standing seam priced higher than corrugated?", a: "The fasteners are concealed, panels are formed and seamed with more precision, trim work is more involved, and installation is slower and more skill-dependent. You are paying for the system and the labor, not just the steel." },
      { q: "Can metal go over my existing shingles?", a: "Often yes, over a single sound layer with correct underlayment, where code allows. Tear-off costs more but exposes decking for inspection. The quote should state which is included and why." },
      { q: "Does a metal roof need maintenance?", a: "Less than most roofs, but not none. Exposed-fastener systems need washer and screw attention over time, sealant joints age, and debris in valleys should be cleared. Standing seam reduces the fastener issue considerably." },
      { q: "Is metal louder in rain than shingles?", a: "On a solid deck with underlayment and attic insulation, interior rain noise is comparable to other roofs. The loud reputation comes from metal over open framing, as on barns and porches." },
      { q: "How long does a metal roof last?", a: "Properly specified and installed metal systems are bought for multi-decade service, well beyond a typical asphalt shingle cycle. Finish, gauge, climate and detailing decide where in that range a given roof lands." },
    ],
    services: ["metal-roofing", "roof-replacement", "asphalt-shingle-roofing"],
    relatedArticles: ["metal-roof-vs-shingles", "roof-replacement-cost-factors", "how-long-does-a-roof-last"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "storm-damage-roof-repair-cost-factors",
    title: "What decides the cost of storm damage roof repair",
    seoTitle: "Storm Damage Roof Repair Cost Factors",
    metaDescription:
      "Storm roof repair cost is set by damage type and spread, tarping, decking, material matching and insurance scope. First steps and how to compare quotes.",
    category: "Cost",
    status: "PUBLISHED",
    answer:
      "Storm damage repair cost is set by what the storm actually did: lifted or missing shingles, hail bruising, wind-creased tabs, fallen limbs, damaged decking and flashing, and how widely the damage is spread. Emergency tarping, material matching on an older roof, post-storm demand and whether the scope is a repair or a full replacement move the quote further. Documentation matters as much as pricing, because where insurance is involved, the agreed scope decides what gets paid for.",
    sections: [
      {
        heading: "The first 48 hours decide a lot of the cost",
        body: [
          "Storm repair pricing starts before any quote, with how quickly the roof is made weather-tight. An open slope or a limb hole left through the next rain turns a roofing job into interior damage, wet insulation and possible mold, none of which the roofer's quote covers. Emergency tarping, correctly installed over the ridge and secured with battens so wind cannot peel it, is the standard first step, and it is priced as its own attendance. Keep the receipt: on covered claims, reasonable steps to prevent further damage are often reimbursed.",
          "Documentation in the same window protects the insurance side. Photograph every slope you can see from the ground, shingles and debris in the yard, dented gutters and vents, interior stains, and anything that fell. Note the date, time and what the weather did. Do not climb onto a storm-damaged roof to get better pictures; a contractor's inspection photos will do that safely. Our [roof checklist after a hurricane](/resources/roof-checklist-after-hurricane/) covers the sequence in detail, and [roof leaking what to do](/resources/roof-leaking-what-to-do/) covers active water inside.",
        ],
      },
      {
        heading: "Damage type and spread set the scope",
        body: ["Storms produce a recognizable set of failures, each with its own repair size:"],
        list: [
          "Missing or lifted shingles in a contained area: a section repair, priced by how many shingles or squares are involved and whether matching material exists.",
          "Wind-creased or torn tabs across a slope: shingles that look present but have broken seal strips and fractured mats. Widespread creasing often pushes the scope from repair toward slope or full replacement.",
          "Hail bruising and granule loss: functional damage is about fractured mats and shortened life, not just appearance. Extent across slopes decides repair versus replacement, and insurers test for it specifically.",
          "Fallen limbs and punctures: decking, and sometimes rafters or trusses, join the scope. Structural damage is a different trade conversation and a larger quote.",
          "Flashing, ridge caps, vents and gutters: storm-loosened components are frequently the actual leak source and should be itemized, not assumed.",
          "Interior water damage: ceilings, insulation and walls are separate scope from the roof itself, whoever pays for them.",
        ],
      },
      {
        heading: "Matching, age and the repair-versus-replace line",
        body: [
          "On a newer roof with current shingles, a storm repair can match closely and stay contained. On an older, sun-faded roof with a discontinued color, new shingles will show, and some jurisdictions and policies have matching rules that affect the agreed scope. Brittleness matters too: lifting aged shingles to weave in a repair can crack the surrounding field, expanding the area until sound material is reached. That is how a modest-looking repair legitimately grows, and why quotes should explain the tie-in method.",
          "Where damage is spread across slopes, or the roof was already near the end of its life, replacement becomes the honest scope and the pricing basis changes entirely, to squares, pitch, material and tear-off. Our [roof replacement cost factors](/resources/roof-replacement-cost-factors/) guide covers that basis, and [repair or replace](/resources/repair-or-replace-roof/) helps judge which side of the line a roof sits on. Be wary of both extremes after a storm: the contractor who wants to replace every roof on the street, and the one who offers a patch for a roof that is functionally finished.",
        ],
      },
      {
        heading: "Demand, timing and storm-season pricing",
        body: [
          "After a major hailstorm or hurricane, every roofer in the area is booked, materials move fast, and prices and schedules both reflect that demand. Out-of-area storm chasers arrive with high-pressure contracts, requests for large upfront payments, and warranties from companies that will not exist next year. The defenses are boring and effective: a local, verifiable business address, license or registration and insurance proof for your state, an itemized written scope, payment terms tied to progress rather than paid in full upfront, and time to read before signing. A legitimate contractor can explain a storm-season price; a chaser relies on you not asking.",
          "Timing also interacts with insurance deadlines. Policies and states set windows for reporting storm damage, and waiting seasons to file can complicate a claim. Prompt documentation and inspection preserve your options even if you decide to pay for a small repair yourself rather than claim.",
        ],
      },
      {
        heading: "How insurance scope and repair cost interact",
        body: [
          "Where a claim is involved, there are effectively two documents: the contractor's quote and the insurer's scope of loss, and the repair proceeds smoothly when they describe the same work. Deductibles, including percentage wind and hail deductibles in some states, decide how much of the cost is yours before coverage responds. Actual cash value versus replacement cost terms decide whether depreciation is withheld and later recoverable. Supplements exist because hidden damage, such as decking found at tear-off, legitimately changes scope. Our [how roof insurance claims work](/resources/how-roof-insurance-claims-work/) guide explains the sequence, and a contractor experienced in documentation, dated photos, measurements and meeting the adjuster, makes that process materially easier.",
          "One boundary to keep clear: in most states, only you, an attorney or a licensed public adjuster can negotiate the claim itself. A roofer can inspect, document and explain the damage, and should not be promising to waive your deductible or guaranteeing an approval. Those promises are red flags, and deductible-waiving schemes are illegal in many states.",
        ],
      },
      {
        heading: "Comparing storm repair quotes",
        body: ["After a storm, compare scope before price:"],
        list: [
          "Dated photos of every slope and each damaged component.",
          "Repair or replacement scope stated plainly, with the reasoning.",
          "Materials named, including how matching will be handled.",
          "Decking and structural terms if damage is found underneath.",
          "Tarping and emergency work itemized separately from permanent repair.",
          "Workmanship warranty in writing from a business you can find next year.",
          "License or registration and liability insurance proof for your state.",
          "No demand for full payment upfront, and no promise about your deductible.",
        ],
      },
      {
        heading: "Getting connected with a local roofer",
        body: [
          "Ridgewise Roofing is a referral service: we do not perform roofing work, and independent contractors in our network set their own prices and terms. Call (888) 856-2240 or send a request with your ZIP code, and we will connect you with an independent local [storm damage roof repair](/roofing-services/storm-damage-roof-repair/) contractor who can tarp, inspect, document and quote the permanent repair. For hail specifically, see [how to spot hail damage](/resources/how-to-spot-hail-damage-on-a-roof/) before the inspection, and for the general repair pricing picture, [roof repair cost factors](/resources/roof-repair-cost-factors/).",
        ],
      },
    ],
    whenToCall: [
      "Shingles, caps or flashing are missing or in the yard.",
      "Water is coming in after wind, hail or a fallen limb.",
      "Gutters, vents or siding show hail dents and the roof needs checking.",
      "An insurer needs dated photo documentation of storm damage.",
      "A storm contractor is pressing for a signature or full payment upfront.",
    ],
    faqs: [
      { q: "Should I tarp before or after calling insurance?", a: "Tarp first if water can get in, photograph before and after, and keep the receipt. Preventing further damage is expected, and reasonable mitigation is often reimbursed on covered claims." },
      { q: "Will insurance pay for a full replacement?", a: "It depends on the damage extent, roof age and condition, and your policy terms, including deductible type and actual cash value versus replacement cost. Documentation and an agreed scope decide it, not a contractor's promise." },
      { q: "Why do storm-season quotes run higher?", a: "Demand surges, schedules fill, and material supply tightens after major events. A local contractor should still itemize scope and explain pricing; pressure and full upfront payment are the warning signs, not the season itself." },
      { q: "Can a few storm-damaged shingles just be repaired?", a: "Yes, if damage is contained, the surrounding shingles are sound and matching material is available. Widespread creasing, bruising or brittleness pushes the honest scope toward larger sections or replacement." },
      { q: "What is a storm chaser and how do I avoid one?", a: "An out-of-area operator who follows storms, pressures quick signatures, asks for large upfront payments and disappears before warranty issues. Verify a local address, licensing and insurance, and get the scope in writing." },
    ],
    services: ["storm-damage-roof-repair", "hail-damage-roof-repair", "roof-insurance-claims"],
    relatedArticles: ["how-roof-insurance-claims-work", "roof-checklist-after-hurricane", "roof-repair-cost-factors"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "metal-roof-vs-shingles",
    title: "Metal roof vs shingles: which suits your house",
    seoTitle: "Metal Roof vs Shingles Compared",
    metaDescription:
      "Metal roof vs asphalt shingles on cost factors, lifespan, maintenance, hail, wind, fire, noise and resale, and how to decide for your climate and budget.",
    category: "Replacement",
    status: "PUBLISHED",
    answer:
      "Shingles cost less upfront, suit almost every roof shape and budget, and are repaired easily by any roofer. Metal costs more upfront, lasts substantially longer, sheds snow and resists fire and wind well when specified correctly, and asks less maintenance over its life. The right choice depends on how long you will own the home, your climate hazards, roof complexity and whether you value lowest first cost or lowest cost over decades. Compare itemized quotes for both on the same scope before deciding.",
    sections: [
      {
        heading: "Upfront cost versus cost over time",
        body: [
          "On the day of installation, asphalt shingles are the lower-cost roof in almost every comparison, and architectural shingles are the value benchmark of residential roofing. Metal systems sit above them: exposed-fastener panels at the lower end of metal, standing seam higher, metal shingles higher still. Our [metal roof cost factors](/resources/metal-roof-cost-factors/) guide breaks down what moves a metal quote, and [roof replacement cost factors](/resources/roof-replacement-cost-factors/) covers the shared drivers, squares, pitch, tear-off and decking, that apply to both.",
          "Over time the arithmetic reverses for many owners. A metal roof is bought for multi-decade service, while an asphalt roof will typically need replacement one or more times in the same span, each time with tear-off and disposal. If you expect to sell within a few years, the shingle roof's lower first cost usually wins and a sound, warrantied roof is what buyers and insurers ask about. If this is a long-term home, metal's avoided re-roofs and lower maintenance deserve a serious line in the comparison. Neither answer is universal, which is why honest contractors quote both when asked.",
        ],
      },
      {
        heading: "Lifespan and maintenance",
        body: [
          "Asphalt shingle life depends on the shingle class, attic ventilation, climate and installation quality; heat, sun and poor ventilation shorten it, and granule loss, curling and brittleness mark its end. Maintenance is modest but real: clearing valleys, checking boots and flashing, and replacing storm-damaged shingles. Repairs are straightforward and every roofer can do them, though matching aged shingles gets harder as colors fade and lines are discontinued.",
          "Metal's lifespan is decided by gauge, finish, detailing and climate. Standing seam removes the exposed-fastener maintenance that corrugated systems carry, where washers age and screws need attention over the years. Sealant joints, closures and flashing details still age on any metal roof, and debris should not sit in valleys. Repairs need a roofer who works in metal; panel replacement and seam work are specialist tasks compared with swapping shingles. In exchange, the roof itself asks very little for a very long time.",
        ],
      },
      {
        heading: "Weather: hail, wind, fire, snow and sun",
        body: [
          "Hail is the most misunderstood comparison. Class 4 impact-resistant shingles are tested to resist fracture, and insurers in hail states often reward them. Metal rarely fractures under hail but can dent, which is usually cosmetic rather than functional, though policy language on cosmetic damage varies and is worth checking before you buy either roof in hail country. Our [are Class 4 shingles worth it](/resources/are-class-4-shingles-worth-it/) guide covers the shingle side.",
          "Wind performance is about installation and fastening as much as material. Properly fastened metal, especially standing seam with correct clips and edge metal, performs very well in high wind, and modern architectural shingles with correct nailing and sealant activation are also rated for serious wind speeds. Fire favors metal and Class A shingle systems both; in wildfire country the whole assembly, vents and eaves included, matters, as our [wildfire-resistant roofing](/resources/wildfire-resistant-roofing/) guide explains. Snow sheds readily from metal, which protects the roof but can dump loads over entries without snow guards; shingles hold snow, which raises ice dam considerations in cold states. Metal's reflective finishes can reduce roof surface temperatures in hot climates, while shingle color choice does similar work at lower cost.",
        ],
      },
      {
        heading: "Weight, structure and roof shape",
        body: [
          "Both materials are light enough for typical residential framing, metal often lighter than shingles, which can matter on older structures or where an overlay is being considered. Shape is where they diverge. Shingles conform happily to cut-up roofs, dormers, turrets and low slopes within their rating. Metal panels are long and stiff: complex roofs need extensive formed trim, waste rises, and very low slopes restrict which profiles can be used at all. A simple gable or hip roof is metal's best case; a highly complex roof can make shingles the pragmatic choice regardless of lifespan preferences.",
        ],
      },
      {
        heading: "Noise, appearance and resale",
        body: [
          "Rain noise on metal over a solid deck with underlayment and insulated attic is comparable to shingles; the barn-roof reputation comes from metal over open framing. Appearance is a genuine fork: standing seam reads modern or farmhouse depending on the house, metal shingles imitate other materials closely, and architectural shingles are the familiar suburban default that HOAs are built around. Check HOA rules before falling in love with either. On resale, a newer roof of either type helps; metal can be a selling point in regions where buyers value longevity, while in others appraisers and buyers simply credit a sound roof. Insurers increasingly ask roof age, and a metal roof's age profile can help at renewal in some markets, but verify with your own insurer rather than assuming a discount.",
        ],
      },
      {
        heading: "How to decide, in order",
        body: ["Work through these questions with quotes in hand:"],
        list: [
          "How long will you own the home? Short horizon favors shingles; decades favor metal.",
          "What does your climate punish: hail, hurricane wind, wildfire, snow load, coastal salt or extreme sun?",
          "How complex is the roof, and what does that do to each quote per square?",
          "What do your HOA and insurer say about each option?",
          "Are both quotes itemized on the same scope: tear-off, decking terms, underlayment, flashing, ventilation, warranty?",
          "Which warranty, material and workmanship, can you actually read before signing?",
        ],
      },
      {
        heading: "Getting both options quoted",
        body: [
          "Ridgewise Roofing is a referral service: we do not perform roofing work, and independent contractors in our network set their own prices and terms. Call (888) 856-2240 or send a request with your ZIP code, and we will connect you with an independent local contractor who can quote [metal roofing](/roofing-services/roof-replacement/metal-roofing/) and [asphalt shingle roofing](/roofing-services/roof-replacement/asphalt-shingle-roofing/) on the same measured scope, so the comparison is specification against specification. If your current roof's remaining life is the real question, start with [how long does a roof last](/resources/how-long-does-a-roof-last/).",
        ],
      },
    ],
    whenToCall: [
      "The current roof is near replacement and you are choosing materials.",
      "You want metal and shingle quotes on the same measured scope.",
      "Hail, wind, fire or snow performance is driving the decision.",
      "HOA or insurer requirements need checking against each option.",
      "Quotes for the two materials cannot be compared as written.",
    ],
    faqs: [
      { q: "Is metal always more expensive than shingles?", a: "Upfront, yes in almost every like-for-like comparison, with exposed-fastener panels closest and standing seam or metal shingles higher. Over decades of ownership, avoided re-roofs can reverse the total." },
      { q: "Which roof handles hail better?", a: "Class 4 shingles resist fracture and may earn insurance consideration in hail states. Metal usually dents rather than fractures, which is often cosmetic; check your policy's cosmetic-damage language either way." },
      { q: "Can metal be installed over shingles?", a: "Often, over a single sound layer with correct underlayment where code allows. Tear-off costs more but exposes decking. The same question applies to a shingle overlay, with layer limits set by code." },
      { q: "Will a metal roof hurt resale or break HOA rules?", a: "Some HOAs restrict materials or profiles, so check first. Where allowed, a sound newer roof of either type helps resale; metal's longevity is a plus in many markets but not a guaranteed premium." },
      { q: "Which is easier to repair?", a: "Shingles, by a wide margin: any roofer can replace damaged shingles, though matching aged colors gets harder. Metal repairs need panel and seam skills, but a well-detailed metal roof needs them rarely." },
    ],
    services: ["metal-roofing", "asphalt-shingle-roofing", "roof-replacement"],
    relatedArticles: ["metal-roof-cost-factors", "roof-replacement-cost-factors", "are-class-4-shingles-worth-it"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
];

export const publishedArticles = articles.filter((a) => a.status === "PUBLISHED");
export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
