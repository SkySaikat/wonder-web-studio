/** Rebuild only the three reviewed editorial records from the same HTML/Markdown source. */
import {readFile,writeFile} from 'node:fs/promises';
import {priorityPagePresentation} from '../src/lib/priority-page-presentation';
import {leadGuarantee,leadGuaranteeFaq} from '../src/lib/studio-commitment';

type Section={id:string;title:string;body:string[];subheads?:{title:string;body:string[]}[];bullets?:string[];table?:{headers:string[];rows:string[][]}};
type Revision={id:string;kind:'solutions'|'resources';title:string;seoTitle:string;summary:string;service:string;sections:Section[];faqs:[string,string][];sources:{title:string;url:string}[]};
const updated='2026-12-01';
const revisions:Revision[]=[
{
 id:'16383',kind:'solutions',title:'Appliance repair marketing for the calls you want.',seoTitle:'Appliance Repair Marketing Agency | SEO & Google Ads',service:'google-ads',
 summary:'Win more of the repair work you want with SEO, Google Ads and a clearer website. Get a free marketing review for your U.S. appliance repair business.',
 sections:[
  {id:'repair-marketing',title:'A marketing plan built around the repairs you actually take',body:[
   'Wonderweb Studio helps appliance repair businesses connect search advertising, local visibility and a useful website with the people who answer their calls. We start with your accepted appliances, brands, service areas and dispatch capacity, then define the work in a written proposal. You can hire us for a focused channel or a connected marketing program.',
   'A refrigerator that stopped cooling, a washer that will not drain and a restaurant looking for commercial equipment service are different inquiries. Your marketing should make those differences clear. A campaign that generates calls for appliances you do not repair is creating work for the office without helping the business.',
   'We are a remote digital marketing agency serving U.S. appliance repair companies. Your actual service ZIP codes, accepted brands and technician availability shape the plan.',
  ]},
  {id:'service-scope',title:'What our appliance repair marketing can include',body:['We recommend the channels that fit the problem. A business missing useful search visibility needs a different scope from one receiving plenty of calls but losing them during intake.'],subheads:[
   {title:'Google Ads for the services you can fulfill',body:['We organize search campaigns around the repair categories, coverage and hours agreed with you. Ad copy should make the service clear before someone clicks. We review search terms and inquiry outcomes together so irrelevant traffic can be addressed without blindly blocking valuable searches. See the [appliance repair Google Ads guide](/solutions/appliance-repair-google-ads/) for the channel-specific discussion.']},
   {title:'Local SEO and useful service pages',body:['We review important service pages, crawl access, business details and the links between related content. For an eligible Google Business Profile, we help keep the actual business and service-area information consistent. We do not create a profile at a virtual office for each city or claim that a map position can be purchased. Explore [appliance repair SEO](/solutions/appliance-repair-seo/).']},
   {title:'A website that helps a caller choose',body:['The page should explain what you repair, where you travel, whether commercial work is accepted and what happens after contact. We review mobile usability, forms and phone links, and scope new [website design](/services/web-design/) or [landing-page work](/services/landing-page-design/) when needed. Diagnostic fees, warranties and same-day availability appear only when your business can support those statements.']},
  ]},
  {id:'job-fit',title:'Choose repair inquiries that fit your team',body:['Before choosing keywords, we document the jobs you want and the requests you cannot serve. Use the examples below as a brief, not a claim about your current service offering.'],table:{headers:['Inquiry type','What the page should explain','What intake should confirm'],rows:[['Residential refrigerator repair','Accepted brands, service area and how an assessment is arranged','ZIP code, appliance type, symptom and contact details'],['Washer or dryer repair','Repair versus installation scope and diagnostic process','Model information if available and access constraints'],['Commercial appliance service','The equipment and business types you actually support','Site location, equipment, urgency and decision-maker'],['Warranty or manufacturer request','Whether your business is authorized to handle it','Coverage requirements before an appointment is offered']]},bullets:['Do not advertise every appliance brand if the team services only selected brands.','Keep repair searches separate from parts sales, DIY instructions and employment inquiries.','Match call handling and ad schedules to the response process your office can maintain.']},
  {id:'lead-qualification',title:'Follow a lead from search to dispatch',body:[
   'A useful lead record links the marketing source to the actual request: appliance, location, contactability and the next action. Your dispatch team then records whether the request was accepted, an appointment was arranged, and the job was completed. A phone click alone cannot answer those questions.',
   'For example, a homeowner searching for refrigerator repair may reach the right page but live outside your territory. That is different from a suitable caller who could not reach anyone. We use that distinction to decide whether to change targeting, page information or the handoff to your team.',
   'Where the agreed tools support it, we configure inquiry tracking and a practical reporting view. Custom CRM work, call-tracking subscriptions and automation are scoped separately. The first goal is a trustworthy record of suitable inquiries, not a dashboard full of unqualified submissions.',
  ]},
  {id:'launch-plan',title:'What happens when we start working together',body:['We agree on the priorities and responsibilities before campaign work begins. Timing depends on access, source material, approvals and the amount of website work needed.'],subheads:[
   {title:'First: map the business and the current gaps',body:['We review your website, existing accounts, accepted jobs, coverage, intake process and available records. You identify the repair categories and capacity you want to prioritize. We document what can be reused and what needs attention.']},
   {title:'Then: build the agreed inquiry path',body:['We prepare the selected campaign or page work, confirm the message with you and test the contact path. An illustrative plan may start with one repair category and a focused territory, then expand after the response and measurement process is working.']},
   {title:'Ongoing: review quality and choose the next change',body:['We review available search terms, relevant visits and inquiry outcomes. You provide the service-side feedback that platforms cannot see. The next recommendation should explain what is changing and why it matters to your business.']},
  ]},
  {id:'marketing-cost',title:'How much does appliance repair marketing cost?',body:[
   'The price depends on the channels, service markets, website work and reporting requirements in your scope. Wonderweb’s connected monthly partnerships start at $3,000 USD; focused services and website projects have separate starting scopes. Compare the [current pricing and inclusions](/pricing/) before choosing a plan.',
   'Advertising spend is separate from the management fee. Landing pages, creative production, tracking subscriptions and integrations may also be separate. Your written proposal identifies those costs so a low management headline does not hide the actual commitment.',
   'To judge the test, compare acquisition cost with the economics of the jobs you accept. An inexpensive lead that cannot be served is not equivalent to a repair appointment. We agree on qualification and review criteria before interpreting the numbers.',
  ]},
  {id:'paid-campaign-guarantee',title:'A written lead commitment for eligible paid campaigns',body:[leadGuarantee.summary,leadGuarantee.scope,leadGuarantee.qualification,leadGuarantee.conditions,leadGuarantee.remedy]},
  {id:'bring-to-call',title:'Bring these five details to our first conversation',body:['You do not need a finished marketing brief. These details give us enough context to discuss a useful next step.'],bullets:['Your website and the person who manages it.','The appliances, brands and customer types you accept.','Your actual service ZIP codes and dispatch capacity.','Your current advertising budget and account access, if applicable.','How calls and forms are handled, plus any lead records you already keep.']},
 ],
 faqs:[
  ['What does an appliance repair marketing agency do?','An agency can connect search campaigns, local SEO, service pages and inquiry tracking around the repairs a business accepts. Wonderweb agrees the channels, deliverables, access and responsibilities in a written scope before starting.'],
  ['Should an appliance repair company start with Google Ads or SEO?','Choose based on your current visibility, budget and ability to answer inquiries. Ads can create paid visibility once approved and serving; SEO builds the usefulness and discoverability of your website over time. Neither guarantees a fixed number of bookings.'],
  ['Can you work with residential and commercial appliance repair companies?','Yes. We can plan separate messages and inquiry paths for residential repair and the commercial equipment your business actually services. The scope reflects your accepted jobs, territory and sales process.'],
  ['Can you improve our existing appliance repair website?','Yes. We can review service clarity, mobile contact paths, local information and tracking, then scope the changes. A full rebuild is recommended only when the requirements justify it.'],
  ['Will I own the advertising accounts and see the lead records?','We agree account ownership, access and reporting responsibilities before work starts. We can work within client-owned accounts with the permissions needed for the approved scope.'],
  ['How much should we spend on ads?','The media budget is chosen around the target services, territory, auction costs and business capacity. We separate that budget from our management fee and use inquiry quality to guide changes rather than applying a universal spend figure.'],
  leadGuaranteeFaq,
 ],
 sources:[{title:'Google Business Profile: represent your real business and service area',url:'https://support.google.com/business/answer/3038177'},{title:'Google Ads: how Ad Rank affects eligibility and placement',url:'https://support.google.com/google-ads/answer/1722122'}],
},
{
 id:'19151',kind:'solutions',title:'Landscaping PPC that puts your next project in reach.',seoTitle:'Landscaping PPC Agency | Google Ads for Landscapers',service:'google-ads',
 summary:'Google Ads for U.S. landscapers who want better-fit lawn care, hardscape and installation inquiries. Get a free review of your campaigns and landing pages.',
 sections:[
  {id:'landscaping-offer',title:'Paid search built around your crews, coverage and project mix',body:[
   'Wonderweb Studio plans and manages landscaping Google Ads campaigns around the work your business wants to discuss. We connect service-specific searches, relevant landing pages and inquiry tracking so you can judge the campaign by suitable opportunities, not just clicks.',
   'Weekly lawn care, a patio installation and a commercial grounds contract have different economics and sales cycles. Putting all three into one message makes it harder to understand which work the budget is attracting. We start with your priorities, service territory, seasonality and capacity, then agree a campaign scope.',
   'We work remotely with U.S. landscaping businesses. You keep the service knowledge and sales relationship; we handle the agreed campaign, page and measurement work with a clear review process.',
  ]},
  {id:'campaign-structure',title:'Separate recurring maintenance from installation projects',body:['The campaign structure should follow how your customers buy. These are planning examples; the final groups depend on the services you offer and the data available.'],subheads:[
   {title:'Maintenance and lawn-care inquiries',body:['A maintenance search may need clear coverage, the type of property accepted and an explanation of recurring service. Route density and crew availability matter. The inquiry path should make it easy to identify an address and service need without promising availability the team cannot deliver.']},
   {title:'Landscape design, hardscaping and installations',body:['An installation prospect needs more project context: the work you undertake, relevant examples, the consultation process and broad timing. We match the message to the accepted scope rather than sending every patio or planting search to a generic lawn-care page.']},
   {title:'Commercial grounds contracts',body:['Property managers may compare providers, request site visits or plan a future contract. Separate their inquiry requirements from a residential estimate. Qualification can include property type, location, scope and the person responsible for selecting a vendor.']},
  ]},
  {id:'management-scope',title:'What our landscaping PPC management covers',body:['The proposal defines the work included in your account. A focused Google Ads scope can include the following:'],bullets:['Campaign and keyword planning around selected services and accepted geography.','Ad copy and search-term review, with changes explained in the review process.','Location, schedule and budget checks against actual coverage and response capacity.','A review of the relevant landing page and its mobile inquiry path.','Conversion setup or verification for the agreed calls and forms.','Lead-quality reporting using the outcomes your team records.']},
  {id:'reduce-waste',title:'Reduce irrelevant clicks without blocking good projects',body:[
   'Search-term review begins with the business brief. Employment searches, equipment sales and DIY queries may be irrelevant to a contractor selling installation or maintenance. But exclusions must reflect context: a phrase about landscape design could be valuable even when the eventual project is not described precisely.',
   'We review the terms and available lead feedback before making broad exclusions. Negative keywords are a control to maintain, not a one-time list that guarantees zero wasted spend. Read our [search-term review guide](/resources/google-ads-search-term-review/) for the practical decision process.',
   'Location settings also need review. Travel distance, accepted ZIP codes and project size may influence whether an inquiry fits. Google describes location targeting as a best-effort system, so we compare the settings with actual lead locations rather than treating a radius as a perfect fence.',
  ]},
  {id:'landing-page',title:'Give each prospect a page that answers the next question',body:['A landing page should help a prospective customer understand the service and request the appropriate next step. It does not need to invent urgency or hide the conditions of an estimate.'],table:{headers:['Visitor wants','Useful page content','Appropriate next step'],rows:[['Recurring maintenance','Property types, coverage, service scope and genuine availability','Request a maintenance assessment'],['Patio or landscape installation','Relevant project photos, scope, process and planning considerations','Discuss the project or arrange an estimate'],['Commercial grounds care','Accepted properties, responsibilities and contract-review process','Request a site or scope conversation']]}},
  {id:'lead-quality',title:'Track qualified inquiries, estimates and booked work separately',body:[
   'A submitted form is an inquiry. A contactable prospect with an accepted service need and location is a qualified inquiry. An estimate arranged, a proposal sent and a job accepted are later outcomes. Keeping these stages separate makes the reporting more useful to the person making budget decisions.',
   'We agree on those definitions before evaluating performance. If forms increase but most requests are outside the territory, the campaign is not doing the job you need. If inquiries are suitable but calls go unanswered, the response process also needs attention.',
   'We can configure the agreed measurement and reporting using the tools in your scope. Your team supplies the estimate and job outcomes. Custom CRM integrations and tracking subscriptions are itemized separately. See [lead tracking beyond the form](/resources/qualified-lead-tracking-google-ads/).',
  ]},
  {id:'ppc-budget',title:'Set a budget around capacity and job economics',body:[
   'There is no single ad budget that fits every landscaping company. A seasonal maintenance route and a high-value design-build project justify different tests. We review the accepted services, market, response capacity and available account history before recommending a starting approach.',
   'An illustrative calculation: if an accepted job contributes $2,000 before marketing and one in five qualified inquiries becomes a job, the contribution per qualified inquiry is $400 before management fees and other acquisition costs. Those are example assumptions, not a forecast or a recommended bid. Replace them with your own margins and close rate before using the calculation.',
   'Ad spend is paid separately from management. New pages, creative, subscriptions and integrations are additional only when included in the agreed scope. Review [Wonderweb pricing](/pricing/) and the [Google Ads service](/services/google-ads/) to compare the current options.',
  ]},
  {id:'working-process',title:'A clear process from account review to ongoing decisions',body:['We begin by reviewing the account, landing pages, service mix and conversion setup. Before launch or a major change, you approve the message and scope; we verify that the inquiry path works and that someone owns the follow-up.'],subheads:[
   {title:'Build the first useful test',body:['We choose a focused set of services and locations, prepare the agreed ads and page work, and document the initial budget and measurement. Approval, account eligibility and asset readiness affect when the campaign can start.']},
   {title:'Use the review to make a decision',body:['The ongoing review looks at search terms, costs and inquiry quality together. We explain which services or locations need adjustment and whether the next step is a page change, a targeting change or more reliable sales feedback. Spend increases should follow a business reason, not an automatic schedule.']},
  ]},
  {id:'paid-campaign-guarantee',title:'Our lead guarantee for eligible campaigns',body:[leadGuarantee.summary,leadGuarantee.scope,leadGuarantee.qualification,leadGuarantee.conditions,leadGuarantee.remedy]},
 ],
 faqs:[
  ['Do you manage Google Ads for landscaping companies?','Yes. Wonderweb plans and manages Google Ads around your accepted landscaping services, coverage, budget and inquiry process. The proposal sets the campaign work, page requirements and reporting responsibilities.'],
  ['Can you run separate campaigns for lawn care and landscape installations?','Yes. We can separate recurring maintenance, installation work and commercial contracts when the different buyer needs and budget justify it. Each should have a message and next step that fit the service.'],
  ['Does landscaping PPC management include ad spend?','No. Media spend is separate from management. The proposal also identifies any landing-page work, tracking subscriptions, creative or integrations needed for the campaign.'],
  ['Can you improve an existing Google Ads account?','Yes. We review the structure, search terms, targeting, conversion setup and available lead outcomes before recommending changes. Existing access and history can help identify which parts should be preserved.'],
  ['How quickly can landscaping ads generate inquiries?','Ads can create visibility after approval and when they begin serving, but the timing and quality of inquiries depend on demand, competition, the offer, budget and response process. We do not promise first-week leads or a fixed number of booked projects.'],
  ['Will location targeting keep every inquiry inside our service area?','No targeting setting is perfectly accurate. We use the agreed geography and exclusions, clarify coverage on the page and review actual lead locations with your team.'],
  leadGuaranteeFaq,
 ],
 sources:[{title:'Google Ads: location targeting and its limits',url:'https://support.google.com/google-ads/answer/1722043'},{title:'Google Ads: eligibility and placement depend on Ad Rank',url:'https://support.google.com/google-ads/answer/1722122'}],
},
{
 id:'74097',kind:'resources',title:'SEO for custom home builders: a practical 90-day plan.',seoTitle:'SEO for Custom Home Builders: Keywords & 90-Day Plan',service:'seo',
 summary:'A practical home-builder SEO plan with keyword examples, project-page guidance and nine priorities. Attract better-fit U.S. build inquiries with Wonderweb.',
 sections:[
  {id:'custom-builder-seo',title:'1. What makes SEO different for a custom home builder?',body:[
   'SEO for custom home builders should help the right prospective client discover your work, understand your process and decide whether to start a conversation. Begin with the build types, real service areas, project evidence and inquiry path your business needs. A long list of city pages is not a substitute for those answers.',
   'A custom-home buyer may be comparing land, design options, construction approaches and builders over a long period. Someone looking for a completed production home has a different decision. Write for the buyer you actually serve: for example, an owner with a lot planning a custom build, or a client who needs a design-build team.',
   'These nine priorities connect search work with the information a serious buyer needs. Use them to improve the website you already have before committing to a large publishing program.',
  ]},
  {id:'website-structure',title:'2. How should a custom home builder structure its website?',body:[
   'Use a clear route from the main offer to build types, genuine service areas, the process, detailed projects and contact. Create a separate service page when the buyer needs a meaningfully different explanation, not for every wording variation of the same keyword.',
   'For example, a design-build service can explain design responsibility and how construction planning fits in. A build-on-your-lot page can explain the information needed to assess a site. Those distinctions are useful only if they describe work the company actually offers.',
   'Connect related pages with descriptive links. A project story can point to its relevant build type and real service area, then to the consultation process. Use a [website page checklist](/resources/contractor-website-pages-checklist/) to spot missing decisions without adding pages simply to fill a quota.',
  ]},
  {id:'project-stories',title:'3. How do project galleries help a custom home builder?',body:[
   'A gallery becomes useful proof when it explains the work. With permission, describe the broad location, project brief, build type, responsibilities and important decisions. Show enough context for a buyer to understand the result without disclosing private client or property information.',
   'A strong project page might explain how the team adapted a floor plan to a sloped lot, coordinated a design change or selected materials for the agreed brief. Publish the actual facts; do not invent budgets, client quotes or outcomes to make the story look stronger.',
   'Use original authorized photographs with captions where context helps. A descriptive alternative such as “timber-clad custom home with a covered outdoor living area” is more useful than a string of city keywords. Concept illustrations can explain a process, but should not be presented as homes you built.',
  ],bullets:['Brief: what the client wanted and what the builder was responsible for.','Context: build type, general area and relevant site constraints.','Decisions: the choices that show the team’s process and judgment.','Evidence: approved photos and accurate descriptions.','Next step: the service page and consultation path that fit the project.']},
  {id:'service-areas',title:'4. Write service-area pages with real local value',body:[
   'A service-area page should help someone decide whether you can build for them. Explain the actual coverage, services available there and how a site or project is assessed. Add relevant, authorized local project details when you have them. Use jurisdiction-specific claims only after checking the appropriate primary source.',
   'Avoid swapping city names into the same paragraphs or inventing a local office. If nearby towns share the same offer and you have little distinct information, a well-organized regional page may be more useful. See the [guide to useful service-area pages](/resources/service-area-pages-without-duplicate-content/).',
   'Local coverage alone does not demonstrate expertise. Pair it with build-type explanations and project evidence so a prospect can judge the business, not merely confirm that their city appears in a heading.',
  ]},
  {id:'business-profile',title:'5. Keep your Google Business Profile accurate and eligible',body:[
   'Review the business name, category, contact details, hours and service area against how the company actually operates. Eligibility depends on Google’s business rules, including whether customers can visit the real location or the business travels to customers. Do not create a separate profile for each area you want to rank in.',
   'Use genuine project photos and a consistent process for requesting honest reviews. A showroom, a working office and a virtual mailbox are not interchangeable. Check Google’s current representation guidelines before adding or changing a location.',
   'The profile supports discovery but does not replace the website’s explanation of the work. Keep both accurate and direct visitors to the appropriate page when a link is available.',
  ]},
  {id:'process-and-questions',title:'6. Answer the questions that come before a consultation',body:['A serious buyer needs to understand the process and whether the business fits their project. Answer the questions your team actually hears rather than writing a generic article for every possible phrase.'],subheads:[
   {title:'What should the process page explain?',body:['Describe the real steps from the first conversation through planning, design responsibilities, estimates, construction and handover. Explain what the client supplies and how changes are discussed. Do not present every custom project as a fixed schedule when site conditions and approvals vary.']},
   {title:'Which questions belong on service pages?',body:['Explain whether you accept clients with land, work with an external architect, offer design-build or handle a specific build type. State any real project-fit criteria in clear language. Those answers help qualify inquiries before either party spends time on a call.']},
   {title:'How should answers support AI search?',body:['Start with a direct answer and support it with specific, readable details. Keep important information in visible text and make structured data agree with it. Google says its AI search features use the same foundational SEO practices; special Markdown files or AI-only schema are not a shortcut to citations.']},
  ]},
  {id:'technical-and-images',title:'7. Make the site easy to read, crawl and use on a phone',body:[
   'Give each page a clear main heading and a title that describes its specific subject. Use H2 headings for major sections and H3 headings for genuine subsections. There is no useful universal target for the number of headings, words or pictures; the page should cover the decision without needless repetition.',
   'Keep priority pages reachable through ordinary links. Check that important URLs return a successful response, are allowed to be indexed and point to the intended preferred URL. When changing an established address, plan a relevant redirect instead of leaving broken links.',
   'Optimize project images for their display size, provide dimensions and useful alt text, and load below-the-fold images efficiently. Test forms and phone links on a small screen. A beautiful gallery still needs a clear next step that works.',
  ]},
  {id:'measure-inquiries',title:'8. Measure suitable build inquiries, not just rankings',body:[
   'Search Console shows how your site appears in Google and which pages receive clicks. It does not tell you whether an inquiry has land, a suitable project or the ability to proceed. Connect the reporting with the information your team records during follow-up.',
   'Keep the stages separate: inquiry received, contact made, project fit confirmed, consultation arranged, proposal issued and work won. Use the landing page and source where available, without sending names, email addresses or private project details into analytics event parameters.',
   'Review the questions behind weak-fit inquiries. If people misunderstand the coverage, service or process, improve that explanation. If the inquiries fit but nobody follows up reliably, publishing another article will not repair the handoff.',
  ],table:{headers:['Measure','What it tells you','Decision it can support'],rows:[['Relevant impressions and clicks','Whether the right topics are being discovered','Improve useful pages and their search descriptions'],['Contactable, suitable inquiries','Whether visitors match the business offer','Clarify service, coverage and project-fit information'],['Consultations and proposals','Whether follow-up is advancing opportunities','Improve the handoff and buyer preparation'],['Won projects and contribution','Whether the channel supports the business','Decide where further investment is justified']] }},
  {id:'first-ninety-days',title:'9. Build a focused first 90-day SEO roadmap',body:[
   'In the first month, establish the baseline, fix important access or contact-path problems and improve the core build-type and process pages. Gather permissioned project material and agree what a qualified inquiry means. This creates a stronger foundation than publishing many near-identical local pages.',
   'In the second month, develop the most useful project stories and buyer answers, then connect them to relevant service and coverage pages. Use actual search queries and sales questions to choose the next brief. Preserve the URLs and helpful material already earning relevant discovery.',
   'In the third month, review search activity alongside inquiry quality. Expand only where the next page answers a distinct need and you have enough evidence to make it useful. SEO changes can take time to be crawled and evaluated; a 90-day roadmap is a work plan, not a deadline for first-place rankings.',
   'Need implementation help? Wonderweb can scope [SEO work](/services/seo/), [website improvements](/services/web-design/) and a wider [home-builder marketing plan](/solutions/home-builder-marketing/). Compare [current pricing](/pricing/) or start with the [free contractor SEO field guide](/guides/general-contractor-seo-guide/) to organize your priorities.',
  ]},
 ],
 faqs:[
  ['How much does SEO for a custom home builder cost?','The scope depends on the website, service areas, content evidence and implementation needed. Wonderweb lists focused services and connected monthly partnerships on its pricing page, then confirms the work and price in a written proposal.'],
  ['How long does custom home builder SEO take?','Timing varies with the site, competition, changes required and Google’s crawl and evaluation. Start by measuring the current pages and inquiries, then review progress over time. No page format or publishing schedule guarantees a first-page result by a fixed date.'],
  ['Does every city need its own home-builder page?','No. Create a separate page when it helps a buyer with distinct, accurate information about the work available there. A regional page may be stronger when the offer and evidence are shared across nearby areas.'],
  ['Do custom home builders need a blog?','Build the core service, process, project and inquiry pages first. Add articles when they answer real buyer questions and connect to services you offer. A blog is useful when it supports that journey, not simply because it increases page count.'],
  ['Can AI-generated images replace completed-project photos?','Use generated artwork for clearly identified concepts or explanations. Evidence of completed work should use authorized images and accurate facts about real projects. A conceptual home illustration should not be represented as a home your company built.'],
  ['Should a custom home builder run Google Ads while SEO develops?','It can be a separate acquisition test when the offer, landing page, budget and follow-up are ready. Ads do not improve organic rankings, and their spend and results should be measured separately from SEO.'],
  ['Can Wonderweb implement this SEO plan for us?','Yes. We can review your existing site, build areas, content and inquiry process, then propose the technical work, page improvements and ongoing review that fit your priorities. We work remotely with U.S. businesses.'],
 ],
 sources:[{title:'Google: SEO Starter Guide',url:'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'},{title:'Google: representing your business accurately',url:'https://support.google.com/business/answer/3038177'},{title:'Google: image SEO best practices',url:'https://developers.google.com/search/docs/appearance/google-images'},{title:'Google: AI features and your website',url:'https://developers.google.com/search/docs/appearance/ai-features'}],
},
];

// December expansion: answer the buying questions behind the observed U.S. searches.
const additions:{id:string;before:string;section:Section}[]=[
 {id:'16383',before:'job-fit',section:{id:'choose-your-channel',title:'Which marketing channel should an appliance repair business start with?',body:[
  'Start with the biggest gap between a local search and a repair appointment. Our first review looks at whether people can find you, whether the page explains the repairs you accept, and whether your office can turn a suitable inquiry into an appointment.',
  'For example, an independent company with available refrigerator-repair appointments could test a focused search campaign in its actual dispatch area. A company already receiving suitable calls but missing them needs a better intake process before it pays for more traffic. These are planning examples, not promised results.',
 ],table:{headers:['Your current situation','First priority','What we would check'],rows:[
  ['Open capacity, little search visibility','A focused Google Ads test','Repair categories, service ZIP codes, budget and call coverage'],
  ['Relevant searches, unclear or dated website','Service pages and mobile contact flow','Brands, diagnostic process, contact buttons and working forms'],
  ['Inconsistent local information','Local SEO foundations','Actual service area, eligible business profile and core repair pages'],
  ['Calls arrive but few appointments follow','Inquiry quality and dispatch handoff','Missed calls, out-of-area requests and accepted appointments'],
 ]}}},
 {id:'19151',before:'management-scope',section:{id:'keyword-to-project',title:'Match landscaping keywords to the right estimate request',body:[
  'Choose searches that describe work you sell, then send each group to a page that explains that work. The examples below are starting points for research, not verified search volumes or a ready-to-import keyword list.',
  'A patio contractor should not use the same offer as a weekly mowing service. An installation form can ask about project type, property location and timing; a maintenance form can ask about property type and service frequency. Keep the first step short, with detailed qualification during follow-up.',
 ],table:{headers:['Example customer search','Matching destination','Useful qualification'],rows:[
  ['paver patio installer near me','Patio and hardscape installation page','Project type, address and intended timing'],
  ['weekly lawn care in [city]','Recurring lawn-care service page','ZIP code, property type and frequency'],
  ['commercial landscape maintenance [city]','Commercial grounds-care page','Site type, scope and contract timing'],
  ['landscape design and installation [city]','Design-and-build service page','Design needs, location and consultation readiness'],
 ]}}},
 {id:'74097',before:'website-structure',section:{id:'builder-keywords',title:'Home-builder SEO keywords: match the search to the buyer',body:[
  'The best starting keywords describe the homes you build, where you build them and the decisions your buyers need to make. These are example research themes; validate them against your own Search Console data and the services you actually offer.',
  'Do not make one page for every phrase. A single strong page can answer closely related searches, while a different build type or a detailed project story may deserve its own URL. This guide targets builders choosing SEO help; your own website should speak to people choosing a builder.',
 ],table:{headers:['Example buyer search','Best page to develop','What the buyer needs to see'],rows:[
  ['custom home builder in [real service area]','A useful regional or service-area page','Actual coverage, relevant projects and the inquiry process'],
  ['build on your lot [service area]','A build-on-your-lot service page','Site information needed, responsibilities and planning steps'],
  ['luxury custom home builder [service area]','A relevant service page and project stories','Material decisions, design approach and authorized project photography'],
  ['design build vs architect and builder','A comparison guide linked to your real service','Who handles design, estimates and coordination'],
  ['how to choose a custom home builder','A practical buyer checklist','Questions about experience, process, responsibilities and references'],
 ]}}},
];
for(const addition of additions){
 const revision=revisions.find(r=>r.id===addition.id)!;
 const index=revision.sections.findIndex(s=>s.id===addition.before);
 if(index<0)throw new Error(`Missing section: ${addition.before}`);
 revision.sections.splice(index,0,addition.section);
}

const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const inline=(s:string)=>esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,href)=>`<a href="${href}"${href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':''}>${label}</a>`);
const para=(s:string)=>`<p>${inline(s)}</p>`;
function htmlSection(s:Section){return `<h2 id="${s.id}">${esc(s.title)}</h2>${s.body.map(para).join('')}${s.subheads?.map(h=>`<h3>${esc(h.title)}</h3>${h.body.map(para).join('')}`).join('')||''}${s.bullets?`<ul>${s.bullets.map(b=>`<li>${inline(b)}</li>`).join('')}</ul>`:''}${s.table?`<table><thead><tr>${s.table.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r=>`<tr>${r.map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}`;}
function mdSection(s:Section){return [`## ${s.title}`,s.body.join('\n\n'),s.subheads?.map(h=>`### ${h.title}\n\n${h.body.join('\n\n')}`).join('\n\n'),s.bullets?.map(b=>`- ${b}`).join('\n'),s.table?[`| ${s.table.headers.join(' | ')} |`,`| ${s.table.headers.map(()=>'---').join(' | ')} |`,...s.table.rows.map(r=>`| ${r.join(' | ')} |`)].join('\n'):null].filter(Boolean).join('\n\n');}
async function main(){
 const index=JSON.parse(await readFile('src/data/migrated/index.json','utf8'));
 const titles=JSON.parse(await readFile('src/data/migration-seo-titles.json','utf8'));
 for(const r of revisions){
  const file=`src/data/migrated/${r.kind}-${r.id}.json`;const doc=JSON.parse(await readFile(file,'utf8'));const entry=index.find((e:{id:string})=>e.id===r.id);
  const layout=priorityPagePresentation[entry.path];
  const html=r.sections.map(htmlSection).join('\n')+`\n<h2 id="primary-references">Primary references</h2><ul>${r.sources.map(s=>`<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a></li>`).join('')}</ul>`;
  const text=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();const words=text.split(/\s+/).length;
  const markdown=r.sections.map(s=>{const img=layout.illustrations.find(i=>i.afterId===s.id);return mdSection(s)+(img?`\n\n![${img.alt}](https://www.wonderwebstudio.com${img.src})\n\n${img.caption}`:'');}).join('\n\n')+`\n\n## Frequently asked questions\n\n${r.faqs.map(([q,a])=>`### ${q}\n\n${a}`).join('\n\n')}\n\n## Primary references\n\n${r.sources.map(s=>`- [${s.title}](${s.url})`).join('\n')}`;
  const fields={title:r.title,summary:r.summary,service:r.service,updated,words,readTime:`${Math.ceil((words+r.faqs.flat().join(' ').split(/\s+/).length)/220)} min read`};
  Object.assign(entry,fields);Object.assign(doc,fields,{html,text,markdown,headings:[...r.sections.map(s=>({id:s.id,title:s.title})),{id:'primary-references',title:'Primary references'}],faqs:r.faqs,editorialReview:{status:'rewritten',reviewed:updated,source:'Original Wonderweb editorial revision using November 2026 Search Console intent and cited primary guidance. Concept illustrations are not client work.'}});
  titles[entry.path]=r.seoTitle;
  await writeFile(file,JSON.stringify(doc,null,2)+'\n');console.log(`${entry.path}: ${words} body words; ${r.sections.length} main sections; ${r.faqs.length} FAQs`);
 }
 await writeFile('src/data/migrated/index.json',JSON.stringify(index,null,2)+'\n');await writeFile('src/data/migration-seo-titles.json',JSON.stringify(titles,null,2)+'\n');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
