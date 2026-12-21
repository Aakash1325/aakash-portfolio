// The order is also the reading order in the project index and next-project links.
export const caseStudies = [
  {
    slug: 'jagro', name: 'JAGRO', category: 'B2B ingredient sourcing', kind: 'AI-assisted product design', status: 'Website live',
    role: 'Product direction, trade UX and AI-assisted implementation',
    title: 'From a retail-style storefront to a trade sourcing experience.',
    desc: 'I used ChatGPT to turn a consumer-style ingredient website into a B2B sourcing journey. Trade buyers can specify ingredients, volumes and business requirements before a commercial conversation begins.',
    tags: ['AI-assisted design', 'B2B workflows', 'Enquiry architecture'],
    url: 'https://jagro-carefully-preserved.aakash-designer.chatgpt.site/', action: 'View JAGRO website',
    ratio: [1900,895],
    alt: 'Actual JAGRO desktop homepage hero with dehydrated tomatoes, Nature, Carefully Preserved headline, and catalogue and trade actions.',
    context: 'JAGRO serves distributors, wholesalers and exporters who need to evaluate dehydrated ingredients before discussing commercial terms. The earlier interface used shopping-bag language and small pack choices. I directed a revision around the information needed for trade buying, retained the established brand language and used ChatGPT to build the buyer-facing experience.',
    challenge: 'How can a buyer express a potentially recurring supply requirement without treating a requested quantity, indicative preference or enquiry as an agreed order?',
    flow: ['Discover ingredients', 'Specify kilograms', 'Review enquiry list', 'Provide business requirements', 'Receive request reference'],
    flowLabel: 'Buyer journey reconstructed from the documented release',
    callouts: [
      ['Catalogue discovery','Ten ingredients across flakes, granules, powders and leaves, with search and category filters.'],
      ['Multi-product enquiry','Requested whole-kilogram volumes and an editable list support a single sourcing request covering several ingredients.'],
      ['Purpose-specific requests','Quotation, open trade, sample and documentation requests capture information suited to each intent.'],
      ['Acknowledgement','The documented release records submitted requests and returns a reference with a downloadable summary and same-browser history.']
    ],
    decisions: [
      ['Translate purchase intent into sourcing intent','Replacing bag and buy-now language with an enquiry list and quotation request makes the next action match a trade negotiation. A requested quantity should never imply available stock, a confirmed MOQ or an agreed price.'],
      ['Separate requests by purpose','Buyers preparing to purchase need different information from buyers evaluating samples or technical documents. Dedicated forms reduce irrelevant questions while preserving the company, destination and buyer context needed for review.'],
      ['Make the commercial boundary explicit','The buyer-facing flow ends with a reference and acknowledgement. Pricing, packaging, product specifications, availability and supply terms still require business confirmation.'],
      ['Use motion to communicate the ingredient story','The visual language follows the ingredient from fresh to dehydrated to refined, with a pause control. The sourcing journey uses stable labels and forms so buyers can act without depending on the animation.']
    ],
    aiWorkflow: [
      ['Define the brief','I specified a single-brand, enquiry-led B2B platform for distributors, wholesalers and exporters, rather than a retail checkout.'],
      ['Generate and iterate','ChatGPT helped translate the requirements into page structures, responsive UI, form states and implementation. Generated ingredient visuals supported the brand story.'],
      ['Refine against requirements','I requested a complete buyer journey, consistent branding and fixes when secondary pages failed to open. The documented release includes separate request types, validation and acknowledgement states.'],
      ['Separate delivery from evidence','The project report documents React/TypeScript, continuous visual interactions, a hosted server runtime, database-backed capture and validation. I distinguish those described capabilities from independently verified behavior and production outcomes.']
    ],
    delivery: 'The project report describes a hosted buyer-facing release with ten ingredient pages, structured enquiries and reference acknowledgements. The hosted experience is publicly available to explore. This portfolio presents the documented workflow and design decisions, and I can discuss the implementation during a walkthrough. Source-level verification and production buyer testing remain open.',
    edge: 'I would test invalid quantities, an empty enquiry list, a buyer switching between requests, and receipt recovery after browser data is cleared. Staff routing, automatic quotes, payments and shipment tracking are outside the documented release.',
    reflect: 'AI accelerated the translation of requirements into a working experience. The product design contribution is defining the correct commercial journey, judging the generated result and setting the boundaries of what the interface can promise.',
    test: 'Give a distributor and an exporter realistic sourcing tasks. Measure unassisted completion, required-field errors and whether each understands what the acknowledgement confirms. No buyer research or measured conversion results are claimed.'
  },
  {
    slug: 'fittex', name: 'FITTEX', category: 'Apparel ERP', kind: 'Professional work', status: 'Website live', role: 'Website designer and ERP interface contributor',
    title: 'Two kinds of clarity for one apparel ERP.',
    desc: 'I designed the public website for an established apparel ERP and contributed selected new and redesigned software screens. The website helps people evaluate the product. The ERP helps them get work done.',
    tags: ['Information architecture', 'Enterprise UI'], url: 'https://fittex.io/', action: 'Visit FITTEX', ratio: [1440,900],
    alt: 'FITTEX homepage introducing apparel automation with demo, trial and software-module options.',
    context: 'An apparel business evaluating software has a different question from a merchandiser opening a report. The first needs to know whether the platform fits the business. The second already knows why they are there and needs to find a value, check a status or complete a form. I designed the current public site and worked within the existing ERP on dashboards, reports, forms, listings, subscriptions, billing and account interfaces. This case pairs the public result with a description of my software scope.',
    challenge: 'How much of a complex platform should a visitor see before being asked to start a trial or book a demo? A list of every capability would establish breadth but leave the reader to work out how the pieces fit together.',
    flow: ['Recognize the apparel use case', 'Explore a solution area', 'Choose a demo or trial'],
    flowLabel: 'Retrospective map of the public website',
    callouts: [['Solutions navigation','A route into specific capabilities for visitors who already know what they need.'],['Demo and trial','Two levels of commitment sit beside the product promise.'],['Module overview','The visual groups named business functions beneath a single product identity.']],
    decisions: [
      ['Lead with the business before the modules','The landing page first identifies apparel automation and then introduces the modules. Leading with a directory would bring experienced buyers to a feature faster, but would ask a first-time visitor to interpret unfamiliar names. The Solutions navigation keeps a direct route available.'],
      ['Offer two ways to evaluate the product','A demo suits someone who needs a guided conversation. A trial suits somebody ready to explore. Giving both actions space adds a choice to the hero. Distinct labels let a visitor decide how much time to commit.'],
      ['Treat reporting and data entry as different tasks','My ERP scope included both dashboards and forms. A report should make the next detail easy to find. A form needs stable labels, field order and a clear next action. The distinction is more useful in a handoff than asking every screen to look alike.']
    ],
    delivery: 'The public website is live. I designed it and contributed selected interfaces within the existing ERP. The public image documents the website. Internal software screens stay private.',
    edge: 'For a future review of a long ERP form, I would check whether a validation error identifies the field, preserves the other entries and leaves a keyboard user at a useful point.',
    reflect: 'Working on both surfaces changed the first question I ask. On the website it is “What does this product do?” Inside the ERP it is “What needs my attention now?”',
    test: 'Ask a prospective buyer to locate a relevant solution and choose a next step. Record unassisted completion and where they hesitate. For an approved software task, measure completion, errors and recovery separately.'
  },
  {
    slug:'nutalink',name:'NutaLink',category:'Agricultural B2B platform',kind:'Company project',status:'In testing',role:'Sole UI/UX designer, prototyping and frontend',
    title:'Giving an agricultural network a clear starting point.',
    desc:'I owned UI/UX design and prototypes and implemented the responsive frontend for this company platform. The approved landing page shows how the product introduces market connections to agricultural businesses.',
    tags:['Interaction design','Responsive implementation'],ratio:[1920,936],
    alt:'Approved NutaLink landing page with an agricultural landscape, market-connections headline and search entry.',
    context:'NutaLink is a company-owned agricultural business network. A first-time visitor needs to understand what kind of connections it enables before deciding where to search. I was the sole UI/UX designer and carried the prototypes into a responsive frontend. That let me consider the message, the order of the entry points and how much landscape imagery would remain useful at a smaller width. The project is in testing. The approved landing-page preview is the public artifact for this case.',
    challenge:'How can a network introduce several kinds of business information without making a new visitor learn the entire navigation before they can begin?',
    flow:['Understand the network','Choose a directory or search','Explore a relevant connection'],
    flowLabel:'Retrospective entry map from the approved landing-page design',
    callouts:[['Directory navigation','Named destinations give returning visitors a way past the introduction.'],['Market connections','The headline names the commercial purpose alongside the agricultural setting.'],['Search entry','The search control gives a visitor an action immediately below the introduction.']],
    decisions:[
      ['Name the purpose in the first screen','Agricultural imagery establishes context, but a landscape alone could describe a farm, a supplier or a publication. The headline identifies market connections, giving visitors a business reason to explore.'],
      ['Pair a direct entry with browsing','A search entry suits a visitor who knows what to look for. Named navigation gives someone with a less specific goal another starting point. Maintaining both routes takes space, especially on a narrow screen.'],
      ['Check the prototype in the browser','I worked across UI design, interactive prototypes and frontend implementation. That makes the relationship between text wrapping, image crop and action placement a practical design decision. On smaller screens my priority is keeping the message and first action legible.']
    ],
    delivery:'I delivered the design, prototypes and responsive frontend. The company owns the product. Only the approved landing-page image is available for public review.',
    edge:'In a future navigation test I would include long business names, empty results and a narrow mobile viewport, then observe whether visitors can recover or choose another route.',
    reflect:'A landing page can explain the purpose of a network without proving that the network itself is easy to use. The next evidence I want is a first-time visitor attempting a real discovery task.',
    test:'Give an agricultural buyer a company-discovery task in the approved test environment. Observe their first click, whether they complete it unassisted and where their interpretation of the navigation differs from ours.'
  },
  {
    slug:'kamblis',name:'Kamblis',category:'Uniforms and linens marketplace',kind:'Professional work',status:'Live marketplace',role:'Product co-designer and frontend contributor',
    title:'How much should a buyer see before opening a product?',
    desc:'I co-designed Kamblis from scratch with another designer. We gave uniform buyers two ways to start their search and tested the live marketplace with 15 colleagues and 7 customers.',
    tags:['B2B marketplace','Usability testing','Responsive UI'],url:'https://kamblis.com/',action:'Visit Kamblis',ratio:[1440,900],
    alt:'Kamblis homepage with a row of professionals in uniform, member navigation and a product search field.',
    context:'Imagine sourcing lab coats for a hospital. You might know your supplier by name, or you might have only a garment specification. We needed to support both starting points. As requests for new features came in, I used prototypes to show management which controls would compete for space. We agreed to defer some requests and keep the most common decisions in view.',
    challenge:'Can a buyer compare several coats without having to open every one?',
    flow:['Start with a product or a member','Narrow the list by category','Check the details or send an inquiry'],
    flowLabel:'Two ways into the marketplace',
    callouts:[
      ['Find a lab coat','The healthcare category contains 51 products in this capture. The count beside Lab Coats tells the buyer that four match before they select it.'],
      ['Check a specific model','Open View Details on J2V_LBS_001. Photos, sizes and color appear over the grid, so closing the panel brings the buyer back to the same list.'],
      ['Compare the specifications','Further down the panel, a buyer can check pocket style, minimum order quantity and lead time. Grouping the labels makes it easier to look for the same fact on the next coat.']
    ],
    decisions:[
      ['Let buyers choose what to search','Members leads to businesses and their profiles. Products leads to garments. A single switch saves space, but a buyer can miss the selected mode. The highlighted label needs to be clear before the first click.'],
      ['Give repeat buyers a shortcut','Someone with a model code can send an inquiry from the card. A first-time buyer can open the details first. The extra click for specifications keeps the grid compact enough to scan several garments at once.'],
      ['Keep the list behind the details','I wanted buyers to be able to dismiss a coat as quickly as they opened it. The overlay preserves their place in the list. Its cost is that long specifications need their own scroll area, particularly on a phone.']
    ],
    delivery:'Another designer and I split ownership by module and reviewed shared patterns together. I worked on member discovery, profiles, listings and inquiries. I built responsive interfaces in HTML, CSS and JavaScript and worked with backend developers to connect the screens to live data.',
    reflect:'We evaluated the live site with 15 colleagues and 7 customers. Tasks included finding members, filtering products, comparing specifications and sending inquiries. In the internal review, colleagues needed fewer prompts to find details after I grouped the specifications under clear labels. That observation was qualitative.',
    edge:'A label can be easy to find and still be wrong. In the captured lab coat listing, Fit Type shows a fabric weight and GSM Range shows a material. I would check the supplier record and field mapping before changing the layout.',
    test:'Give buyers two coats and a delivery deadline. Ask which coat meets the weight and lead-time requirements, then record the fields they use, the panels they reopen and any help they need.'
  },
  {
    slug:'toodhu',name:'Toodhu',category:'Business collaboration software',kind:'Professional work',status:'Public website',role:'Co-designer with one other designer',
    title:'Making two kinds of business work easier to distinguish.',
    desc:'I co-designed interfaces for a business collaboration platform. The public product overview shows a distinction between running internal operations and coordinating work with other businesses.',
    tags:['Workflow design','Information hierarchy'],url:'https://www.toodhu.com/',action:'Visit Toodhu',ratio:[1440,900],
    alt:'Toodhu public site introducing Operation 360 and Synergy 360 below its collaboration headline.',
    context:'Toodhu brings business operations and collaboration into one product family. Its public website introduces Operation 360 for work such as contacts, sales and support, and Synergy 360 for work such as sourcing and quotations. I worked alongside another designer on business interfaces. The two product areas make a useful example of how the same visual structure can support quite different intentions. The screenshot describes the public product context. It represents our shared environment and does not assign each element to an individual.',
    challenge:'A visitor who thinks in terms of “follow up on a customer” or “source from a partner” first has to understand which product area addresses their task.',
    flow:['Identify the business task','Compare the two product areas','Explore the relevant offering'],
    flowLabel:'Retrospective map of the public product overview',
    callouts:[['Shared introduction','The headline establishes collaboration as the common purpose.'],['Operation 360','One product area names operational activities.'],['Synergy 360','A parallel area introduces work with other businesses.']],
    decisions:[
      ['Explain the family before the branches','A common collaboration introduction sets the relationship between products. Details beneath it let readers choose a path based on the work they recognize.'],
      ['Compare like with like','Parallel product cards place names and short explanations in comparable positions. The trade-off is that both initially receive equal weight, so the descriptive copy must do real work.'],
      ['Carry a recognizable hierarchy across screens','In a shared design effort, action labels, status and supporting detail need an agreed order. Reviewing those elements across related screens gives both designers a concrete way to spot inconsistencies.']
    ],
    delivery:'A fellow designer and I contributed interface design for Toodhu. Its public product site can be reviewed directly. Internal workflow screens and performance figures are outside the published evidence.',
    edge:'A future workflow review should include a pending action and a completed action, and check whether people can distinguish them without depending on color.',
    reflect:'A family of products can look consistent and still leave a visitor wondering where to go. The labels have to make the difference between actions understandable.',
    test:'Give participants a customer follow-up task and a supplier quotation task. Observe which product area they pick, the language they rely on and the points where they change direction.'
  },
  {
    slug:'flyingroots',name:'FlyingRoots',category:'Agro-food trade concept',kind:'Independent concept',status:'Working web concept',role:'Concept designer and frontend developer',
    title:'From an ingredient search to a relevant enquiry.',
    desc:'I designed and built a fictional trade website with seven catalogue categories and separate buyer and supplier enquiry previews. The working concept lets you try the full interaction in a browser.',
    tags:['Catalogue architecture','Form interactions'],url:'https://aakash1325.github.io/flyingroots/',action:'Try the concept',ratio:[1348,926],
    alt:'FlyingRoots concept homepage with a cargo ship and the headline Goodness Beyond Borders.',
    context:'FlyingRoots explores how an ingredient trader could introduce its range while giving buyers a practical route to product information. I shaped the brand, information architecture and responsive implementation. The catalogue supports seven categories and lets visitors search products and formats, inspect details and prepare an enquiry. Buyers and suppliers start from different forms. The company, contact details and business story are fictional. The browser validates the input and creates an editable local preview. It does not transmit or store a business enquiry.',
    challenge:'A buyer might arrive with a category in mind or a very specific ingredient. A long visual catalogue also has to accommodate suppliers whose goal is to offer a product.',
    flow:['Browse or search the catalogue','Inspect formats and details','Choose a buyer or supplier enquiry','Review the local preview'],
    flowLabel:'Implemented interaction path in the public concept',
    callouts:[['Brand introduction','The hero establishes the fictional trade business.'],['Catalogue entry','A visitor can leave the visual story and move to product discovery.'],['Enquiry entry','People with an existing brief can go directly to an enquiry route.']],
    decisions:[
      ['Keep one set of category controls','The design notes record that two rotating category strips duplicated navigation. I removed them in favor of category tabs and footer access. The visitor has fewer moving elements to track and still has a route back to the catalogue.'],
      ['Combine browsing with search','A category helps a visitor explore, while a known ingredient or format can be found by typing. Detail views keep specifications near the product. The added interaction needs a visible way back to the collection.'],
      ['Give each audience a relevant form','A buyer and a supplier need to share different information. Separate routes add an entry decision but let the fields match the task. Validation and an editable preview let the visitor correct an entry before leaving the concept.']
    ],
    delivery:'The responsive website runs on GitHub Pages. The catalogue, search, details and two local enquiry previews can be inspected in its public source and tried on the live concept.',
    edge:'The implemented forms validate input locally. The preview can be edited. No confirmation message implies that a supplier or buyer has received the enquiry.',
    reflect:'Removing a piece of navigation was a more useful iteration here than animating it differently. The catalogue still needed two ways to find an ingredient, but they did not need to be repeated across the page.',
    test:'Ask a buyer to find an ingredient in a specified format, then prepare and correct an enquiry. Record search success, form recovery and whether the buyer understands the preview state.'
  },
  {
    slug:'parking-spot',name:'Parking Spot',category:'Mobile mobility product',kind:'Independent concept',status:'32-screen Figma prototype',role:'Product concept and mobile UX design',
    title:'Designing a parking journey that extends beyond the reservation.',
    desc:'I designed a mobile parking experience that helps drivers compare spaces, understand the cost, book before arrival, navigate to the bay and manage their parking session. The Figma concept includes 32 application screens and a reusable component system.',
    tags:['Mobile product design','Interaction design','Design system'],ratio:[1280,800],
    url:'https://www.figma.com/design/JMFbmQAukEJ20Zr3UEmFmL/Park-spot?node-id=0-1&t=dtfTXXtIq5TYcpFh-1',action:'Explore the Figma design',
    alt:'Three actual Parking Spot Figma frames: discovery home, City Square Parking details and confirmed booking pass.',
    context:'Parking Spot explores how a driver can plan the last part of a journey with confidence. I translated the concept from a storytelling website into an end-to-end mobile product design. The Figma file organizes 32 application screens, reusable components and project notes. The guided journey starts with onboarding and vehicle details, then proceeds through discovery, reservation, arrival, session management, checkout and feedback. It is a linked prototype using demonstration data; no parking spaces or payments are operational.',
    challenge:'How can a driver know that a space is suitable before committing, then arrive and manage the session without having to reconstruct what they booked?',
    flow:['Create account and add vehicle','Search and compare spaces','Review duration and price','Confirm booking and navigate','Manage session and checkout','Review receipt and give feedback'],
    flowLabel:'Journey represented in the Figma application screens',
    callouts:[
      ['Discovery and comparison','The home screen offers destination search, map price markers and parking-type filters. The detail screen adds walking distance, availability, price and amenities before reservation.'],
      ['A booking pass with arrival context','The confirmation screen retains the booked time, code, vehicle and bay, plus entrance instructions and a directions action.'],
      ['Payment recovery','An unsuccessful payment has its own state. It distinguishes an unconfirmed booking from a potential bank debit, and offers status checking, support and retry.'],
      ['Session and receipt','The active session screen prioritizes time remaining, reservation location and the actions to extend or end parking. The receipt separates parking and booking fees.']
    ],
    decisions:[
      ['Help the driver compare the right attributes','Price and walking distance are useful, but the detail screen also shows covered parking, CCTV and on-site staff. These attributes support a more informed decision before a driver commits.'],
      ['Protect the handoff from booking to arrival','The pass keeps the booking reference, vehicle and bay together. Directions and entrance instructions help translate the reservation into a physical arrival, where confusion can be costly.'],
      ['Design beyond the happy path','The file includes payment retry, no-spaces-available, password reset, parking help, and an extension route. Separate failure and success states make clear what has happened and what the driver can do next.'],
      ['Build reusable interaction states','The component section groups default, pressed and disabled buttons, input fields, a consistent outline icon family and color tokens. Navy and pale blue distinguish task surfaces, with confirmation and error colors used for feedback. The file documents motion timing for handoff.']
    ],
    delivery:'The Figma deliverable includes 32 app screens, a reusable component set and a linked prototype. Form entries, maps, availability, UPI payment, booking references and receipts use demonstration data. The earlier storytelling website is part of the concept exploration, while this case focuses on the mobile product. No operational booking service is claimed.',
    edge:'I would validate duplicate payment prevention, loss of availability before payment, changed entrance instructions, extension conflicts, accessibility and permission denial with real drivers and operators before implementation.',
    reflect:'The experience needs to keep the promise made during discovery through arrival and checkout. A polished booking screen alone cannot resolve uncertainty about a physical space or a failed payment.',
    test:'Run a task-based test with 5–6 drivers and parking operators. Measure unassisted search-to-booking completion, understanding of total price and booking status, and ability to recover from failed payment or locate the entrance. The project notes propose this validation; no measured results are claimed.'
  }
];
