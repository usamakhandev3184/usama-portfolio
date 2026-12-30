(() => {
const dialog=document.getElementById('case-dialog');
const data={
  "todo": {
    "id": "todo",
    "title": "To-Do App",
    "label": "Real Project",
    "desc": "Set priorities and manage tasks in a React app with a Node.js API. Sign in to access your tasks.",
    "tech": [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT"
    ],
    "problem": "A long task list makes it difficult to decide what to do next.",
    "solution": "I built a React interface with task priorities and a sign-in flow. The deployed app opens on a login screen. You can inspect the frontend code without an account.",
    "features": [
      "Priority levels for tasks",
      "Login and sign-up screens",
      "Node.js and Express API with MongoDB and JWT"
    ],
    "live": "https://todo-app-amber-psi.vercel.app/",
    "code": "https://github.com/usamakhandev3184/todo-app",
    "visual": "<div class=\"project-visual has-work-scene tile-workflow project-diagram\"><div class=\"work-scene\" aria-hidden=\"true\"></div><svg viewBox=\"0 0 480 300\" width=\"100%\" height=\"100%\" role=\"img\" aria-label=\"Sample conceptual illustration of a task management interface\"><rect width=\"480\" height=\"300\" fill=\"#172740\"/><circle cx=\"398\" cy=\"50\" r=\"110\" fill=\"#C6A45A\" opacity=\".12\"/><rect x=\"38\" y=\"51\" width=\"404\" height=\"227\" rx=\"12\" fill=\"#0B1526\" stroke=\"#516585\"/><rect x=\"38\" y=\"51\" width=\"404\" height=\"28\" rx=\"12\" fill=\"#233550\"/><circle cx=\"55\" cy=\"65\" r=\"3\" fill=\"#C6A45A\"/><circle cx=\"66\" cy=\"65\" r=\"3\" fill=\"#798DAA\"/><circle cx=\"77\" cy=\"65\" r=\"3\" fill=\"#798DAA\"/><rect x=\"38\" y=\"79\" width=\"100\" height=\"199\" fill=\"#111F35\"/><text x=\"53\" y=\"101\" font-family=\"Inter,Arial,sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#E5C477\">Tasks</text><rect x=\"50\" y=\"116\" width=\"76\" height=\"23\" rx=\"4\" fill=\"#273B58\"/><text x=\"60\" y=\"131\" font-size=\"10\" fill=\"#F8F9FC\" font-family=\"Arial\">All tasks</text><text x=\"60\" y=\"155\" font-size=\"10\" fill=\"#91A2B8\" font-family=\"Arial\">Completed</text><text x=\"60\" y=\"178\" font-size=\"10\" fill=\"#91A2B8\" font-family=\"Arial\">Pending</text><text x=\"155\" y=\"104\" font-family=\"Inter,Arial,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#F8F9FC\">Manage your tasks</text><rect x=\"155\" y=\"117\" width=\"181\" height=\"26\" rx=\"4\" fill=\"#172740\" stroke=\"#516585\"/><text x=\"166\" y=\"134\" font-size=\"10\" fill=\"#91A2B8\" font-family=\"Arial\">Add a task...</text><rect x=\"344\" y=\"117\" width=\"81\" height=\"26\" rx=\"5\" fill=\"#C6A45A\"/><text x=\"362\" y=\"134\" font-size=\"10\" fill=\"#0B1526\" font-weight=\"700\" font-family=\"Arial\">Add task</text><g font-family=\"Arial\" font-size=\"12\"><rect x=\"155\" y=\"153\" width=\"270\" height=\"31\" rx=\"6\" fill=\"#172740\"/><rect x=\"165\" y=\"164\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#C6A45A\"/><path d=\"m167 169 3 3 4-5\" fill=\"none\" stroke=\"#0B1526\" stroke-width=\"1.6\"/><text x=\"187\" y=\"173\" fill=\"#B3C0D1\">Plan project</text><rect x=\"155\" y=\"190\" width=\"270\" height=\"31\" rx=\"6\" fill=\"#172740\"/><rect x=\"165\" y=\"200\" width=\"11\" height=\"11\" rx=\"2\" fill=\"none\" stroke=\"#C6A45A\"/><text x=\"187\" y=\"210\" fill=\"#F8F9FC\">Review designs</text><rect x=\"155\" y=\"227\" width=\"270\" height=\"31\" rx=\"6\" fill=\"#172740\"/><rect x=\"165\" y=\"237\" width=\"11\" height=\"11\" rx=\"2\" fill=\"none\" stroke=\"#C6A45A\"/><text x=\"187\" y=\"247\" fill=\"#F8F9FC\">Prepare next steps</text></g></svg><span class=\"badge\">Real Project</span></div>"
  },
  "shopzone": {
    "id": "shopzone",
    "title": "ShopZone E-Commerce",
    "label": "Real Project",
    "desc": "A Laravel store with product pages, a shopping cart, checkout and order history. Explore the code on GitHub.",
    "tech": [
      "Laravel",
      "PHP",
      "MySQL",
      "Tailwind"
    ],
    "problem": "A shopper needs to check product details, adjust the cart and find an order again after checkout.",
    "solution": "I built the storefront in Laravel and Blade. Separate routes handle product pages, cart changes, checkout and order history. The source code is available for review on GitHub.",
    "features": [
      "Product catalog and individual product pages",
      "Add items, change quantities and remove products",
      "Checkout and order confirmation",
      "Order history and individual order details"
    ],
    "code": "https://github.com/usamakhandev3184/shopzone-ecommerce",
    "visual": "<div class=\"project-visual has-work-scene tile-commerce project-diagram\"><div class=\"work-scene\" aria-hidden=\"true\"></div><svg viewBox=\"0 0 480 300\" width=\"100%\" height=\"100%\" role=\"img\" aria-label=\"Sample conceptual illustration of an e-commerce storefront\"><rect width=\"480\" height=\"300\" fill=\"#E8DFCF\"/><circle cx=\"415\" cy=\"34\" r=\"110\" fill=\"#E5C477\" opacity=\".72\"/><rect x=\"35\" y=\"49\" width=\"410\" height=\"229\" rx=\"10\" fill=\"#FEFCF8\" stroke=\"#C6A45A\"/><rect x=\"35\" y=\"49\" width=\"410\" height=\"28\" rx=\"10\" fill=\"#0B1526\"/><text x=\"51\" y=\"67\" font-family=\"Inter,Arial,sans-serif\" font-weight=\"700\" font-size=\"12\" fill=\"#F1D28D\">ShopZone</text><text x=\"342\" y=\"67\" font-size=\"9\" font-family=\"Arial\" fill=\"#fff\">Catalogue</text><path d=\"M414 59h14l1 10h-16Z\" fill=\"none\" stroke=\"#E5C477\"/><rect x=\"48\" y=\"88\" width=\"384\" height=\"81\" rx=\"5\" fill=\"#172740\"/><text x=\"62\" y=\"115\" font-family=\"Inter,Arial,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#fff\">Discover the collection</text><text x=\"62\" y=\"134\" font-size=\"10\" fill=\"#B3C0D1\" font-family=\"Arial\">Browse products and categories</text><rect x=\"62\" y=\"143\" width=\"67\" height=\"15\" rx=\"3\" fill=\"#C6A45A\"/><text x=\"72\" y=\"154\" font-family=\"Arial\" font-size=\"8\" font-weight=\"700\" fill=\"#0B1526\">Explore</text><g transform=\"translate(330 98)\"><rect x=\"0\" y=\"12\" width=\"35\" height=\"48\" rx=\"4\" fill=\"#D7BE80\"/><path d=\"M9 12V5c0-7 17-7 17 0v7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/><rect x=\"44\" y=\"20\" width=\"36\" height=\"40\" rx=\"4\" fill=\"#F2E4C5\"/><path d=\"M52 20v-6c0-7 20-7 20 0v6\" fill=\"none\" stroke=\"#C6A45A\" stroke-width=\"2\"/></g><text x=\"48\" y=\"189\" font-family=\"Inter,Arial,sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#0B1526\">Featured products</text><g transform=\"translate(48 198)\"><rect width=\"119\" height=\"67\" rx=\"5\" fill=\"#EAE3D6\"/><rect x=\"48\" y=\"8\" width=\"23\" height=\"34\" rx=\"6\" fill=\"#947C46\"/><rect x=\"52\" y=\"4\" width=\"15\" height=\"9\" rx=\"2\" fill=\"#403628\"/><text x=\"10\" y=\"58\" font-family=\"Arial\" font-size=\"9\" fill=\"#0B1526\">Product sample</text></g><g transform=\"translate(181 198)\"><rect width=\"119\" height=\"67\" rx=\"5\" fill=\"#E3EAF0\"/><rect x=\"42\" y=\"14\" width=\"35\" height=\"28\" rx=\"5\" fill=\"#536C82\"/><rect x=\"42\" y=\"8\" width=\"35\" height=\"9\" rx=\"2\" fill=\"#314052\"/><text x=\"10\" y=\"58\" font-family=\"Arial\" font-size=\"9\" fill=\"#0B1526\">Product sample</text></g><g transform=\"translate(313 198)\"><rect width=\"119\" height=\"67\" rx=\"5\" fill=\"#EFE2D6\"/><rect x=\"48\" y=\"8\" width=\"23\" height=\"35\" rx=\"5\" fill=\"#B28370\"/><rect x=\"52\" y=\"3\" width=\"15\" height=\"7\" rx=\"2\" fill=\"#4C3D34\"/><text x=\"10\" y=\"58\" font-family=\"Arial\" font-size=\"9\" fill=\"#0B1526\">Product sample</text></g></svg><span class=\"badge\">Real Project</span></div>"
  },
  "image-downloader": {
    "id": "image-downloader",
    "title": "Shopify Product Image Downloader",
    "label": "Real Project",
    "desc": "Python automation: CDN images, Brand/Product folders, ZIP and report.",
    "tech": [
      "Python",
      "Google Colab",
      "CSV"
    ],
    "problem": "A store team needs to match product photos to the right listing without saving and renaming each file by hand.",
    "solution": "I built a Python notebook that reads a catalog CSV, downloads the listed images and groups them by brand and product. The team gets a ZIP and a report to check against the original sheet.",
    "features": [
      "CSV input with product names and image URLs",
      "Separate folders for each brand and product",
      "A ZIP archive and download report"
    ],
    "visual": "<div class=\"project-visual has-work-scene tile-web project-diagram\"><div class=\"work-scene\" aria-hidden=\"true\"></div><svg viewBox=\"0 0 480 300\" width=\"100%\" height=\"100%\" role=\"img\" aria-label=\"Illustrative workflow from CSV and CDN images to folders, ZIP and report\"><rect width=\"480\" height=\"300\" fill=\"#111F35\"/><path d=\"M0 220 480 80\" stroke=\"#C6A45A\" stroke-width=\"1\" opacity=\".15\"/><circle cx=\"420\" cy=\"66\" r=\"96\" fill=\"#C6A45A\" opacity=\".09\"/><g font-family=\"Arial\"><rect x=\"32\" y=\"64\" width=\"416\" height=\"183\" rx=\"13\" fill=\"#0B1526\" stroke=\"#516585\"/><text x=\"52\" y=\"91\" font-size=\"13\" fill=\"#E5C477\" font-weight=\"700\">PRODUCT IMAGE WORKFLOW</text><path d=\"M124 155h43m103 0h43\" stroke=\"#C6A45A\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><path d=\"m161 150 6 5-6 5m146-10 6 5-6 5\" fill=\"none\" stroke=\"#C6A45A\" stroke-width=\"2\"/><rect x=\"48\" y=\"117\" width=\"76\" height=\"79\" rx=\"8\" fill=\"#172740\" stroke=\"#516585\"/><path d=\"M70 133h28l8 8v34H70Z\" fill=\"none\" stroke=\"#E5C477\" stroke-width=\"2\"/><path d=\"M98 133v9h8M78 151h20m-20 7h20m-20 7h20\" stroke=\"#E5C477\" fill=\"none\"/><text x=\"56\" y=\"217\" font-size=\"11\" fill=\"#B3C0D1\">CSV / CDN</text><rect x=\"170\" y=\"117\" width=\"100\" height=\"79\" rx=\"8\" fill=\"#172740\" stroke=\"#516585\"/><path d=\"M184 146h25l8 8h39v27h-72Z\" fill=\"#C6A45A\"/><path d=\"M184 153h72\" stroke=\"#0B1526\" stroke-width=\"2\"/><text x=\"179\" y=\"217\" font-size=\"11\" fill=\"#B3C0D1\">Brand / Product</text><rect x=\"316\" y=\"117\" width=\"116\" height=\"79\" rx=\"8\" fill=\"#172740\" stroke=\"#516585\"/><path d=\"M334 135h32v44h-32Z\" stroke=\"#E5C477\" stroke-width=\"2\" fill=\"none\"/><path d=\"M350 135v23\" stroke=\"#E5C477\" stroke-width=\"3\" stroke-dasharray=\"3 2\"/><rect x=\"376\" y=\"141\" width=\"37\" height=\"31\" rx=\"2\" fill=\"none\" stroke=\"#E5C477\" stroke-width=\"2\"/><path d=\"M376 151h37m-37 10h37m-19-20v31\" stroke=\"#E5C477\"/><text x=\"334\" y=\"217\" font-size=\"11\" fill=\"#B3C0D1\">ZIP + report</text></g></svg><span class=\"badge\">Real Project</span></div>"
  },
  "brightsmile": {
    "id": "brightsmile",
    "title": "BrightSmile Dental",
    "label": "Concept Project",
    "desc": "WordPress clinic site with booking and local SEO.",
    "tech": [
      "WordPress",
      "Elementor",
      "Local SEO"
    ],
    "problem": "A fictional dental clinic needs a clearer service overview and appointment enquiry journey.",
    "solution": "Proposed WordPress and Elementor clinic website with a booking flow and local SEO foundations.",
    "features": [
      "Service pages",
      "Appointment enquiry flow",
      "Contact and location information",
      "Local SEO-friendly structure"
    ]
  },
  "invoiceflow": {
    "id": "invoiceflow",
    "title": "InvoiceFlow",
    "label": "Concept Project",
    "desc": "Laravel invoicing system with client and payment management.",
    "tech": [
      "Laravel",
      "PHP",
      "MySQL",
      "PDF"
    ],
    "problem": "A fictional small business needs to organize client invoices and payment status.",
    "solution": "Proposed Laravel system with client records, dashboard, invoice creation and export.",
    "features": [
      "Client records",
      "PDF invoices",
      "Payment status",
      "Dashboard"
    ]
  },
  "estatehub": {
    "id": "estatehub",
    "title": "EstateHub",
    "label": "Concept Project",
    "desc": "MERN property platform with filters, saved listings and agent dashboard.",
    "tech": [
      "MongoDB",
      "Express",
      "React",
      "Node.js"
    ],
    "problem": "A fictional property platform needs a convenient property search and agent workflow.",
    "solution": "Proposed MERN real estate application with property filters and dashboards.",
    "features": [
      "Property search filters",
      "Saved listings",
      "Agent dashboard",
      "Listing detail pages"
    ]
  },
  "storepilot": {
    "id": "storepilot",
    "title": "StorePilot",
    "label": "Planned",
    "desc": "Planned multi-channel inventory and order dashboard.",
    "tech": [
      "MERN Stack",
      "Shopify",
      "Amazon",
      "eBay"
    ],
    "problem": "Multi-channel sellers may need a central view of inventory and orders.",
    "solution": "Planned advanced MERN dashboard concept for Shopify, Amazon and eBay sellers; no live application or integration is claimed.",
    "features": [
      "Proposed inventory overview",
      "Proposed order dashboard",
      "Planned multi-channel workflow",
      "Planned product and stock views"
    ]
  },
  "fashion-ad": {
    "id": "fashion-ad",
    "title": "Fashion Store Sales Campaign",
    "label": "Sample",
    "desc": "An illustrative sales campaign plan for a fictional fashion store.",
    "tech": [
      "Meta Ads",
      "Sales",
      "Creative"
    ],
    "problem": "A fictional fashion store wants to increase interest in online purchases.",
    "solution": "Sample Meta sales objective, audience hypothesis, creative concept and test plan.",
    "features": [
      "Objective: Sales / website purchases",
      "Audience: fashion shoppers, site visitors and engaged audiences; refine using test results",
      "Creative: product collection ad with a clear Shop Now CTA",
      "Budget plan (illustrative data): 60% prospecting, 30% retargeting, 10% creative testing",
      "KPIs to track: CTR, CPC, conversion rate, CPA and ROAS"
    ],
    "detail": "<p class=\"illustrative-note\">Illustrative data only: budget allocation is a hypothetical planning example, not actual spend or results.</p>",
    "visual": "<div class=\"project-visual has-work-scene tile-commerce project-editorial\"><div class=\"work-scene\" aria-hidden=\"true\"></div><div class=\"sample-art fashion\" aria-label=\"Original illustrative Fashion Store Sales Campaign mockup\" role=\"img\"><span class=\"art-caption\">FASHION · SAMPLE AD</span><strong>Find your everyday style</strong><span class=\"art-button\">Shop now</span><span class=\"art-shape\"></span><span class=\"art-shape art-shape-alt\"></span></div><span class=\"badge badge-neutral\">Sample</span></div>"
  },
  "dental-ad": {
    "id": "dental-ad",
    "title": "Dental Clinic Lead Campaign",
    "label": "Sample",
    "desc": "An illustrative lead generation plan for a fictional clinic.",
    "tech": [
      "Meta Ads",
      "Lead Generation",
      "Local Audience"
    ],
    "problem": "A fictional dental clinic wants to receive appointment enquiries.",
    "solution": "Sample lead campaign with local audience strategy and a lead form or appropriate landing page.",
    "features": [
      "Objective: Leads / appointment enquiries",
      "Audience: broad local adults within the service area, without sensitive health targeting",
      "Creative: appointment consultation invitation",
      "Budget plan (illustrative data): 70% prospecting, 20% retargeting, 10% testing",
      "KPIs to track: lead volume, CPL, form completion and enquiry quality"
    ],
    "detail": "<p class=\"illustrative-note\">Illustrative data only. No real clinic, patient data or campaign results are represented.</p>"
  },
  "restaurant-ad": {
    "id": "restaurant-ad",
    "title": "Restaurant Awareness Campaign",
    "label": "Sample",
    "desc": "An illustrative local awareness campaign for a fictional restaurant.",
    "tech": [
      "Meta Ads",
      "Awareness",
      "Creative"
    ],
    "problem": "A fictional restaurant wants to introduce its brand to local audiences.",
    "solution": "Sample reach and awareness campaign using location-appropriate audiences and a menu-inspired creative.",
    "features": [
      "Objective: Awareness / local reach",
      "Audience: broad adults near the restaurant and relevant local interests",
      "Creative: seasonal menu announcement",
      "Budget plan (illustrative data): 80% awareness, 20% creative testing",
      "KPIs to track: reach, frequency, CPM and engagement"
    ],
    "detail": "<p class=\"illustrative-note\">Illustrative data only. No actual reach, spend or engagement results are claimed.</p>"
  },
  "shopify-audit": {
    "id": "shopify-audit",
    "title": "Shopify Store Optimization",
    "label": "Sample",
    "desc": "Qualitative before/after store optimization example.",
    "tech": [
      "Shopify",
      "Store SEO",
      "UX"
    ],
    "problem": "A sample storefront has inconsistent product titles, limited product descriptions and unclear category navigation.",
    "solution": "Propose a clearer catalog structure, search-friendly product titles and consistent product information.",
    "features": [
      "Before: inconsistent titles and category labels",
      "After (proposed): consistent titles and descriptive category names",
      "Before: limited product information",
      "After (proposed): structured product attributes and mobile-friendly product layout"
    ],
    "detail": "<div class=\"sample-two\"><div class=\"sample-mockup\"><h4>Before · Sample</h4><p>Item 01</p><p class=\"small\">Unclear category · No structured attributes</p></div><div class=\"sample-mockup\"><h4>After · Proposed sample</h4><p>Everyday Ceramic Mug — Matte Finish</p><p class=\"small\">Kitchenware · Material · Care instructions</p></div></div><p class=\"illustrative-note\">This is a fictional optimization scenario; no measured improvement is claimed.</p>"
  },
  "amazon-listing": {
    "id": "amazon-listing",
    "title": "Amazon Listing Optimization",
    "label": "Sample",
    "desc": "Sample title, product bullets and search keywords.",
    "tech": [
      "Amazon",
      "Listing Copy",
      "Keywords"
    ],
    "problem": "A sample product listing needs clear, descriptive information and relevant search terms.",
    "solution": "Draft an example title, bullets and keywords for an illustrative ceramic mug.",
    "features": [
      "Title: Everyday Ceramic Mug, Matte Finish, Comfortable Handle",
      "Bullet: simple shape suited to daily coffee or tea",
      "Bullet: comfortable handle for everyday use",
      "Bullet: check care instructions before washing",
      "Keywords: ceramic mug, coffee cup, tea mug, matte mug"
    ],
    "detail": "<p class=\"illustrative-note\">Sample product copy. Specifications, compliance and marketplace policies must be verified before publication.</p>"
  },
  "ebay-listing": {
    "id": "ebay-listing",
    "title": "eBay Product Listing",
    "label": "Sample",
    "desc": "Example title, item specifics and plain-English description.",
    "tech": [
      "eBay",
      "Item Specifics",
      "Listing"
    ],
    "problem": "A sample listing needs accurate item specifics and a clear description.",
    "solution": "Prepare a structured draft for a fictional desk organizer.",
    "features": [
      "Title: Compact Desk Organizer — Multi-Compartment Storage",
      "Item specifics: brand unbranded, type desk organizer, condition verify before listing",
      "Description: compact organizer for desk accessories; confirm material and dimensions",
      "Add accurate images, shipping terms and verified condition before publishing"
    ]
  },
  "product-research": {
    "id": "product-research",
    "title": "Product Research Sheet",
    "label": "Sample",
    "desc": "Illustrative marketplace research table and shortlist criteria.",
    "tech": [
      "Product Research",
      "Spreadsheet",
      "Competitor Analysis"
    ],
    "problem": "Product opportunities need to be compared consistently.",
    "solution": "Use a structured research sheet for cost, pricing, competition and sourcing checks.",
    "features": [
      "Record candidate product and marketplace",
      "Compare pricing and supplier costs",
      "Assess demand evidence and competition",
      "Shortlist products only after verifying requirements"
    ],
    "detail": "<div class=\"table-wrap\"><table class=\"comparison-table\"><caption>Illustrative data · sample research</caption><thead><tr><th>Product</th><th>Estimated cost</th><th>Example price</th><th>Check</th></tr></thead><tbody><tr><th>Desk organizer</th><td>$8</td><td>$19</td><td>Verify demand</td></tr><tr><th>Ceramic mug</th><td>$5</td><td>$14</td><td>Check shipping</td></tr><tr><th>Notebook</th><td>$4</td><td>$12</td><td>Check competitors</td></tr></tbody></table></div><p class=\"illustrative-note\">Illustrative data only, not actual supplier quotes or market findings.</p>"
  },
  "calendar": {
    "id": "calendar",
    "title": "30-Day Content Calendar",
    "label": "Sample",
    "desc": "Thirty days of content themes and formats.",
    "tech": [
      "Social Media",
      "Content Planning"
    ],
    "problem": "A fictional brand needs a consistent and varied publishing plan.",
    "solution": "Prepare a sample calendar with educational, product, engagement and brand content.",
    "features": [
      "30 daily content ideas",
      "Mix of posts, carousels, reels and stories",
      "Flexible publishing schedule"
    ],
    "detail": "<div class=\"table-wrap\"><table class=\"comparison-table\"><caption>Sample 30-day content calendar</caption><thead><tr><th>Day</th><th>Content theme</th><th>Format</th></tr></thead><tbody><tr><td>1</td><td>Brand introduction</td><td>Carousel</td></tr><tr><td>2</td><td>Product spotlight</td><td>Photo</td></tr><tr><td>3</td><td>Frequently asked question</td><td>Post</td></tr><tr><td>4</td><td>Behind the scenes</td><td>Reel</td></tr><tr><td>5</td><td>Useful industry tip</td><td>Carousel</td></tr><tr><td>6</td><td>Customer question prompt</td><td>Story</td></tr><tr><td>7</td><td>Weekly recap</td><td>Story</td></tr><tr><td>8</td><td>Product care tip</td><td>Carousel</td></tr><tr><td>9</td><td>Team or process story</td><td>Reel</td></tr><tr><td>10</td><td>Service explainer</td><td>Post</td></tr><tr><td>11</td><td>Poll or preference question</td><td>Story</td></tr><tr><td>12</td><td>Feature highlight</td><td>Photo</td></tr><tr><td>13</td><td>Educational tip</td><td>Carousel</td></tr><tr><td>14</td><td>Weekly recap</td><td>Story</td></tr><tr><td>15</td><td>Brand values</td><td>Post</td></tr><tr><td>16</td><td>Product use case</td><td>Reel</td></tr><tr><td>17</td><td>Myth versus fact</td><td>Carousel</td></tr><tr><td>18</td><td>Community question</td><td>Story</td></tr><tr><td>19</td><td>Helpful checklist</td><td>Carousel</td></tr><tr><td>20</td><td>Product comparison</td><td>Post</td></tr><tr><td>21</td><td>Weekly recap</td><td>Story</td></tr><tr><td>22</td><td>Problem and solution</td><td>Carousel</td></tr><tr><td>23</td><td>Product or service spotlight</td><td>Photo</td></tr><tr><td>24</td><td>Frequently asked question</td><td>Reel</td></tr><tr><td>25</td><td>Behind the scenes</td><td>Story</td></tr><tr><td>26</td><td>How-to guide</td><td>Carousel</td></tr><tr><td>27</td><td>Engagement prompt</td><td>Post</td></tr><tr><td>28</td><td>Weekly recap</td><td>Story</td></tr><tr><td>29</td><td>Monthly highlights</td><td>Carousel</td></tr><tr><td>30</td><td>Next month teaser</td><td>Post</td></tr></tbody></table></div><p class=\"illustrative-note\">Sample planning schedule. Publication dates and content are adapted to the actual brand.</p>"
  },
  "instagram-grid": {
    "id": "instagram-grid",
    "title": "Instagram Grid Mockup",
    "label": "Sample",
    "desc": "A cohesive nine-tile concept for an Instagram profile.",
    "tech": [
      "Instagram",
      "Content Design"
    ],
    "problem": "A fictional brand wants a recognizable profile layout.",
    "solution": "Design a sample grid using consistent typography, palette and content themes.",
    "features": [
      "Nine visual tiles",
      "Consistent color direction",
      "Varied educational and brand content"
    ],
    "detail": "<div class=\"instagram-grid\"><div class=\"ig-tile ig-0\"><span>Meet the brand</span></div><div class=\"ig-tile ig-1\"><span>Product focus</span></div><div class=\"ig-tile ig-2\"><span>A helpful tip</span></div><div class=\"ig-tile ig-0\"><span>Behind the scenes</span></div><div class=\"ig-tile ig-1\"><span>How it works</span></div><div class=\"ig-tile ig-2\"><span>Your questions</span></div><div class=\"ig-tile ig-0\"><span>New collection</span></div><div class=\"ig-tile ig-1\"><span>Care guide</span></div><div class=\"ig-tile ig-2\"><span>Let’s connect</span></div></div>",
    "visual": "<div class=\"project-visual has-work-scene tile-social project-editorial\"><div class=\"work-scene\" aria-hidden=\"true\"></div><div class=\"sample-art instagram\" aria-label=\"Original illustrative Instagram Grid Mockup mockup\" role=\"img\"><span class=\"art-caption\">INSTAGRAM GRID</span><strong>A cohesive content direction</strong><span class=\"art-button\">View grid</span><span class=\"art-shape\"></span><span class=\"art-shape art-shape-alt\"></span></div><span class=\"badge badge-neutral\">Sample</span></div>"
  },
  "post-designs": {
    "id": "post-designs",
    "title": "Three Social Post Designs",
    "label": "Sample",
    "desc": "Original sample post designs accompanied by clear captions.",
    "tech": [
      "Social Media",
      "Post Design",
      "Captions"
    ],
    "problem": "A fictional brand needs different post formats with matching captions.",
    "solution": "Create three original sample post treatments: product, education and community.",
    "features": [
      "Product spotlight",
      "Educational post",
      "Community engagement prompt"
    ],
    "detail": "<div class=\"sample-posts\"><article><div class=\"sample-art fashion\"><span class=\"art-caption\">Product focus</span><strong>Made for everyday.</strong><span class=\"art-shape\"></span></div><h4>Product spotlight</h4><p>Make everyday essentials part of your routine. Explore the collection and find what works for you.</p></article><article><div class=\"sample-art dentad\"><span class=\"art-caption\">Educational post</span><strong>Small steps. Better habits.</strong><span class=\"art-shape\"></span></div><h4>Educational tip</h4><p>Start with one small improvement today. Consistency makes it easier to build a habit that lasts.</p></article><article><div class=\"sample-art restaurant\"><span class=\"art-caption\">Engagement prompt</span><strong>Your opinion matters.</strong><span class=\"art-shape\"></span></div><h4>Community question</h4><p>What would you like to see more of? Share your ideas in the comments and help shape our next content.</p></article></div>"
  },
  "ecommerce-store": {
    "id": "ecommerce-store",
    "title": "Kindred · Skincare storefront",
    "label": "Sample",
    "problem": "Shoppers need a quick way to compare skincare products and check a basket before checkout.",
    "solution": "Filter a small product catalog, add items and review the bag in a checkout simulation.",
    "features": [
      "Category filters",
      "Saved shopping bag",
      "Simulated checkout"
    ],
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "sample": "ecommerce-store.html",
    "detail": "<p>Illustrative data. This interactive sample runs in your browser.</p>"
  },
  "expense-tracker": {
    "id": "expense-tracker",
    "title": "Ledger · Expense tracker",
    "label": "Sample",
    "problem": "It can be difficult to see how daily purchases affect a monthly budget.",
    "solution": "Group transactions by category and update the balance whenever the visitor edits the list.",
    "features": [
      "Income and expense entries",
      "Category breakdown",
      "CSV export"
    ],
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "sample": "expense-tracker.html",
    "detail": "<p>Illustrative data. This interactive sample runs in your browser.</p>"
  },
  "real-estate": {
    "id": "real-estate",
    "title": "Nestline · Property finder",
    "label": "Sample",
    "problem": "Buyers need to narrow a long list of homes to a manageable shortlist.",
    "solution": "Search by location, price and type, then save listings locally for comparison.",
    "features": [
      "Price and property filters",
      "Saved listings",
      "Simulated enquiry form"
    ],
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "sample": "real-estate.html",
    "detail": "<p>Illustrative data. This interactive sample runs in your browser.</p>"
  }
};
  function openCase(id,opener) {
    const item=data[id]; if(!item)return;
    document.getElementById('case-title').textContent=item.title;
    document.getElementById('case-label').textContent=item.label==='Planned'?'Planned · Concept Project':item.label;
    document.getElementById('case-problem').textContent=item.problem;
    document.getElementById('case-solution').textContent=item.solution;
    const features=document.getElementById('case-features');features.replaceChildren();
    item.features.forEach(text=>{const li=document.createElement('li');li.textContent=text;features.append(li);});
    const tech=document.getElementById('case-tech');tech.replaceChildren();
    item.tech.forEach(text=>{const li=document.createElement('li');li.className='chip';li.textContent=text;tech.append(li);});
    const visual=document.getElementById('case-visual');visual.replaceChildren();
    const original=document.getElementById(id)?.querySelector('.project-visual');
    if(original) visual.append(original.cloneNode(true)); else if(item.visual) visual.innerHTML=item.visual;
    const details=document.getElementById('case-details');
    details.replaceChildren();
    // This rich markup is exclusively the original, static sample content in
    // this document. No visitor-supplied HTML is inserted.
    if(item.detail)details.innerHTML=item.detail;
    details.hidden=!item.detail;
    const links=document.getElementById('case-links');links.replaceChildren();
    for(const [text,url] of [['Try interactive sample',item.sample],['Open app (login required)',item.live],['Source code',item.code]])if(url){
      const a=document.createElement('a');a.className='btn btn-primary btn-sm';a.href=(url===item.sample && location.hostname==='usamakhandev3184.github.io') ? url.replace(/\.html$/, '') : url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=text;links.append(a);
    }
    const discuss=document.createElement('a');
    const service = ['fashion-ad','dental-ad','restaurant-ad'].includes(id) ? 'Meta Ads'
      : ['calendar','instagram-grid','post-designs'].includes(id) ? 'Social Media Management'
      : ['shopify-audit','amazon-listing','ebay-listing','product-research','image-downloader'].includes(id) ? 'E-Commerce Growth' : 'Web Development';
    discuss.href=(location.hostname==='usamakhandev3184.github.io'?'contact':'contact.html')+'?service='+encodeURIComponent(service)+'&example='+encodeURIComponent(item.title)+'#brief';
    discuss.textContent='Discuss a similar project';
    discuss.className='btn btn-secondary btn-sm';
    links.append(discuss);
    window.UsamaPortfolio.openDialog(dialog,opener);
    dialog.scrollTop=0;
    dialog.querySelector('.dialog-body').scrollTop=0;
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-case]');
    if(button) openCase(button.dataset.case,button);
  });
})();
