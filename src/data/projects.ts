export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  color: string;
  fullDescription: string;
  role: string;
  duration: string;
  tools: string[];
  sections: {
    title: string;
    content: string;
    contentAfterImage?: string;
    image?: string;
    images?: string[];
    figmaEmbed?: string | string[];
  }[];
}

export const projects: Project[] = [
  {
    id: "disaster-recovery",
    title: "SiteContinuity",
    category: "Product Design",
    description: "Designing for Readiness in Enterprise Disaster Recovery — transforming a technical utility into a high-value enterprise solution by solving the Trust Gap.",
    image: "/images/wellness-card.png",
    color: "hsl(330 85% 95%)",
    fullDescription: "SiteContinuity evolved from a simple recovery tool into a platform for operational readiness. In disaster recovery, usability without trust is failure. By solving the 'Trust Gap', we transformed the product from a technical utility into a high-value enterprise solution that was cited as the deciding factor in closing multi-million contracts with Global 500 companies.",
    role: "Lead Product Designer",
    duration: "3 months",
    tools: ["Figma", "Blockly Prototyping", "User Research", "Usability Testing"],
    sections: [
      {
        title: "What Is Disaster Recovery — and Why It Matters",
        content: "Disaster Recovery (DR) is the discipline of restoring critical systems after failure, whether caused by hardware outages, cyberattacks, human error, or natural disasters.\n\nFor enterprises, DR isn't hypothetical. A failed recovery can result in hours or days of downtime, direct financial loss, regulatory violations, and long-term reputational damage. In regulated industries such as finance, healthcare, and infrastructure, recovery objectives (RTO/RPO) are often legally enforced rather than best-effort guidelines.\n\nDisaster recovery systems exist for moments when there is no tolerance for experimentation. They must work the first time, under extreme pressure, with zero margin for error.",
      },
      {
        title: "The Reality of Enterprise Disaster Recovery",
        content: "Disaster recovery products are high-stakes, low-frequency tools. Admins typically configure recovery in advance and may not interact with the system again until an incident occurs.\n\nWhen failure strikes: There is no safe sandbox for trial-and-error or graceful recovery from a failed recovery. Unlike most software, disaster recovery is judged by its worst day, not its best. Success is invisible and failure is catastrophic.",
      },
      {
        title: "The Starting Assumption",
        content: "We initially believed the primary UX problem in disaster recovery was execution. Early hypotheses focused on how to simplify recovery flows and improve visibility of progress and failures.\n\nThe underlying assumption was straightforward: If execution is easier, recovery will succeed.",
      },
      {
        title: "Research Changed the Direction",
        content: "We conducted qualitative interviews with IT admins across industries and company sizes. Instead of walking through screens, I asked participants to describe the moment before they initiate disaster recovery.\n\nWhat We Expected to Hear:\n• Confusion about configuration and recovery flow\n• Requests for more automation\n\nWhat We Actually Heard:\n• \"I know how to run recovery. I just don't know if it works.\"\n• \"The scariest part is pressing the button.\"\n• \"If this fails, I don't get a second chance.\"\n\nExecution wasn't the problem. Certainty was.",
        figmaEmbed: "https://embed.figma.com/proto/7C5W6xcOItSTxQOzlNVtjc/Untitled?node-id=303-18505&scaling=min-zoom&content-scaling=fixed&page-id=303%3A18468&embed-host=share",
      },
      {
        title: "The Mindset Shift",
        content: "Through research, we uncovered a consistent mental model: Admins don't see disaster recovery as an action. They see it as a bet.\n\nBefore executing, users are silently asking: Has anything changed since I last configured this? Are all dependencies still valid?\n\nReadiness wasn't a missing feature. It was a missing guarantee. This reframed hesitation as a rational response to uncertainty, not a usability failure.",
      },
      {
        title: "Reframing the Product",
        content: `This insight forced a fundamental pivot. The core problem wasn't how to help users recover with ease. It was how to eliminate doubt before recovery ever began.\n\nOur guiding question changed from "How do we help users recover?" to "How do we prove recovery won't fail before they try?"\n\nA faster recovery button has no value if users are afraid to click it.`,
      },
      {
        title: "New Product Vision",
        content: "Make disaster recovery trustworthy by design — from configuration to execution.\n\nWe reframed the product vision around a single belief: In disaster recovery, usability without trust is failure.\n\nTrust is the prerequisite for every critical action. Admins must trust that the system reflects reality, not stale assumptions. The configuration decisions made months ago are still valid today.\n\nTo earn that trust, SiteContinuity needed to succeed at two moments:\n\n1. During configuration (low urgency, high leverage) — When admins define DR plans infrequently, the system must prevent fragile setups, surface intent clearly, and make correctness the default.\n\n2. During execution (high urgency, zero tolerance for doubt) — When failure is already in progress, the system must remove ambiguity, prove readiness, and take responsibility for outcomes.",
      },
      {
        title: "Design Principles",
        content: "1. Confidence Must Be Shown, Not Inferred\nUsers should not assemble confidence from logs, alerts, or tribal knowledge. The system provides a clear readiness state backed by evidence.\n\n2. Hesitation Is a Signal, Not User Error\nMoments of pause revealed missing trust. The design goal was to eliminate hesitation, not educate users around it.\n\n3. If the System Can't Trust Itself, Users Won't\nUnknown states are treated as not ready. Silence is considered a failure mode.",
      },
      {
        title: "Designing for Configuration Clarity",
        content: "Readiness could only be trusted if the inputs feeding it were correct. To reduce misconfiguration risk, I started by mapping the end-to-end workflow from an admin's perspective, collecting live scenarios and identifying common use cases.\n\nThis helped uncover the mental model behind how admins prioritize systems and dependencies during configuration. I translated those insights into early sketches and process workflows, testing with real users.\n\nAt the core were three configuration building blocks:\n\n1. Define DR Components — Where does recovery run?\n2. Define Applications — What must work together?\n3. Define Resource Profiles — What must be available?",
      },
      {
        title: "Defining DR Components — Prioritizing Precision over Novelty",
        content: "The first step in configuration requires users to identify the core building blocks: Primary site and DR site.\n\nThe Conflict: I explored two interaction models — Drag-and-Drop visual mapping for perceived intuitiveness, and Dropdown-based structured selection for accuracy and control.\n\nWhile drag-and-drop felt more \"natural,\" it quickly broke down at enterprise scale. Admins managing hundreds of assets experienced accidental mappings, unclear state changes, and a lack of explicit confirmation — all of which eroded trust.\n\nThe Prototyping Phase: I developed a Blockly-based prototype to simulate the drag-and-drop mapping logic. The prototype confirmed my assumption: as the number of nodes increased, the \"spaghetti\" effect created significant visual noise.\n\nThe UX Fix: I finalized a Searchable Dropdown Selection pattern with type-ahead search, real-time metadata (location, status, compatibility), and validation that restricts selection to eligible resources. Users described this as \"reassuring\" — exactly the right outcome for disaster recovery.",
      },
      {
        title: "Defining Applications — Contextual Flexibility",
        content: "Defining an \"Application\" involves grouping multiple components and establishing their recovery priority and order.\n\nThe Pain Point: Users struggled to visualize complex configurations where a global script applied to all selected VMs overlapped with another script targeting only some of them, each using real-time credential validation and custom timing delays.\n\nThe Resolution — A Hybrid Interaction Model:\n• Drag-and-Drop Sectioning: Users can drag components into \"Application Containers\" to visually group them, creating an intuitive, high-level organizational structure.\n• In-Section Dropdowns: Once grouped, users can assign specific customizations and boot-order priorities within each container.\n\nThis \"macro-organization with micro-precision\" approach allowed admins to organize at the speed of thought while preserving granular control and explicit intent.",
      },
      {
        title: "Defining Resource Profiles — Smart Defaults",
        content: "Resource Profiles determine the mapping of the engine at the recovery site. The challenge was managing the complexity of different profiles for different workloads without overwhelming the user.\n\nThe Pain Point: Users felt information overload when forced to configure unique profiles for every single asset.\n\nThe Resolution — Default/Override Information Architecture:\n• Global Default Profile: A default that satisfies ~80% of the infrastructure, enabling a neat setup experience.\n• Explicit Custom Overrides: Users create targeted custom profiles for special use cases.\n\nThis hierarchy transformed configuration into management by exception.",
        figmaEmbed: "https://embed.figma.com/proto/7C5W6xcOItSTxQOzlNVtjc/Untitled?node-id=363-86845&scaling=scale-down-width&content-scaling=fixed&page-id=303%3A18468&starting-point-node-id=363%3A86845&embed-host=share",
      },
      {
        title: "Designing for Operation Clarity",
        content: "As readiness became the product's foundation, we needed to address operational ambiguity during recovery itself.\n\nEnterprise DR workflows often collapse multiple concepts into a single \"recover\" action. Through research and audits, we mapped three distinct operations:\n\n• Failover — moving production workloads to a secondary site\n• Tear Down — cleaning up temporary recovery resources after stabilization\n• Failback — returning workloads to the primary site\n\nWorkflow Design Principles:\n1. One Intent per Flow — Each workflow produces a single outcome.\n2. Explicit State Transitions — Users always know what state the system is moving from and to.\n3. Irreversibility Is Never Hidden — Destructive actions are visually and verbally distinct.\n4. Progressive Commitment — No workflow executes immediately; type-to-confirm is required to avoid human error.",
        figmaEmbed: ["https://embed.figma.com/proto/7C5W6xcOItSTxQOzlNVtjc/Untitled?node-id=359-86252&scaling=scale-down-width&content-scaling=fixed&page-id=303%3A18468&starting-point-node-id=359%3A86252&embed-host=share", "https://embed.figma.com/proto/7C5W6xcOItSTxQOzlNVtjc/Untitled?node-id=307-42336&scaling=scale-down-width&content-scaling=fixed&page-id=303%3A18468&starting-point-node-id=307%3A42336&embed-host=share"],
      },
      {
        title: "Usability Testing & Validation",
        content: "To validate the configuration and readiness model, I conducted usability testing with enterprise admins.\n\nThe result validated that admins complete the whole flow across plan setup, application grouping, resource profiles, and readiness decision-making confidently. Readiness signals replaced second-guessing, and hesitation before execution dropped significantly.\n\nThe results showed that trust is gained when shifted from individual judgment to system-backed guarantees.",
        figmaEmbed: "https://embed.figma.com/proto/7C5W6xcOItSTxQOzlNVtjc/Untitled?node-id=307-38754&scaling=scale-down-width&content-scaling=fixed&page-id=303%3A18468&starting-point-node-id=307%3A38754&embed-host=share",
      },
      {
        title: "Impact",
        content: "By solving the trust gap in Disaster Recovery, we transformed the product from a technical utility into a high-value enterprise solution.\n\nPost-release, SiteContinuity was cited as the deciding factor in closing multi-million contracts with Global 500 companies. The ability to demonstrate explainable readiness gave clients the confidence to sign. It also defined competitive differentiation in the data protection market, marked as Leader in the Gartner® Magic Quadrant™ for Backup & Data Protection.",
      }
    ]
  },
  {
    id: "fintech-app",
    title: "Gaia — AI Chat & Enterprise Search",
    category: "AI Product Design",
    description: "Designing a trustworthy AI experience for enterprise-scale data discovery.",
    image: "/images/gaia-card.png",
    color: "hsl(15 90% 95%)",
    fullDescription: "Gaia is an AI-powered chat and exhaustive search experience that enables enterprise users to ask natural-language questions and uncover insights across selected datasets within the Cohesity Data Cloud. My role was to lead the end-to-end UX, from defining the problem space to delivering a scalable, enterprise-ready AI experience that users could trust in real-world workflows.",
    role: "Lead UX Designer",
    duration: "1 month",
    tools: ["Figma", "Principle", "Maze", "Notion"],
    sections: [
      {
        title: "Interactive Prototype",
        content: "",
        figmaEmbed: "https://embed.figma.com/proto/zgU9CBRkyxZaYcn5M4FV0b/gaia?node-id=2025-7287&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2025%3A7287&embed-host=share",
      },
      {
        title: "Framing the Problem",
        content: "Before Gaia was introduced, users struggled to locate critical information spread across multiple data sources, reports, and backups. Existing search tools were rigid, keyword-driven, and often returned incomplete results. At the same time, introducing AI into enterprise data raised concerns around trust, transparency, and permissions.\n\nI worked closely with Product and Engineering to frame the problem around three core questions:\n\n• How might we help users ask questions in natural language and still feel confident in the answers?\n• How do we clearly communicate where information comes from and what data is being searched?\n• How do we design for ambiguity, failure, and recovery in an AI-driven experience?\n\nFrom this, I defined experience principles such as clarity over cleverness, guided discovery, and trust through transparency, which anchored all design decisions.",
      },
      {
        title: "Understanding Users & Workflows",
        content: "To ground the design in reality, I conducted discovery research with enterprise users who regularly searched across large, complex datasets. Through interviews and workflow walkthroughs, I learned that users often:\n\n• Didn't know which dataset to start with\n• Lost confidence when results lacked context or explanation\n• Needed to iterate quickly through follow-up questions\n\nI synthesized these insights into journey maps that highlighted friction points, emotional highs and lows, and moments where trust in the system was gained or lost. These journeys helped align cross-functional teams around user needs beyond just \"better search.\"",
      },
      {
        title: "Structuring Complexity",
        content: "One of the biggest challenges was structuring Gaia's information architecture to balance flexibility and simplicity. I designed an object model that clearly separated:\n\n• Dataset selection and scope\n• Query input and conversational context\n• AI-generated answers and supporting evidence\n\nBy mapping end-to-end workflows—including empty states, permission limitations, and ambiguous queries—I ensured Gaia handled real-world enterprise scenarios gracefully. These flow diagrams became a shared reference for product planning and engineering implementation.",
      },
      {
        title: "Design Rationale & Strategy",
        content: "1. How might we help users ask questions in natural language and still feel confident in the answers?\n\nDesign Strategy: Build confidence through guidance, transparency, and feedback loops. AI confidence doesn't come from \"smart answers\" alone — it comes from helping users understand why an answer is trustworthy and what to do next.\n\nKey UX strategies:\n• Guided entry, not a blank canvas — provide example prompts, suggested questions, or contextual hints\n• Progressive disclosure of confidence signals — pair answers with supporting context (sources, dataset indicators, timestamps)\n• Conversational refinement — encourage follow-up questions rather than treating each query as final\n• Clear system feedback — when confidence is low, Gaia communicates uncertainty rather than overconfident guesses\n\nPrinciple: Don't ask users to blindly trust AI — help them verify it easily.",
      },
      {
        title: "Data Transparency",
        content: "2. How do we clearly communicate where information comes from and what data is being searched?\n\nDesign Strategy: Make data scope and provenance visible at all times. In enterprise environments, trust depends on understanding scope, permissions, and source.\n\nKey UX strategies:\n• Explicit dataset selection & visibility — make dataset scope a first-class element of the experience\n• Source attribution embedded in answers — answers are paired with clear references to underlying data sources\n• Contextual metadata — use lightweight indicators to communicate data type, freshness, or permissions\n• Consistent mental model — separate \"question,\" \"answer,\" and \"source\" clearly in the interface\n\nPrinciple: Transparency beats explanation — show users what's happening instead of telling them to trust it.",
      },
      {
        title: "Designing for Ambiguity",
        content: "3. How do we design for ambiguity, failure, and recovery in an AI-driven experience?\n\nDesign Strategy: Treat ambiguity as a normal state, not an edge case. AI systems are probabilistic by nature. The UX must expect uncertainty and help users recover gracefully.\n\nKey UX strategies:\n• Graceful failure states — when Gaia can't find a clear answer, it explains why instead of returning empty or misleading results\n• Actionable recovery paths — offer next steps such as refining the query, switching datasets, or reviewing related results\n• Clarification prompts — ask follow-up questions when intent is ambiguous, turning failure into a collaborative moment\n• Design for partial success — even incomplete answers provide useful signals or directions\n\nPrinciple: In AI UX, recovery is more important than perfection.",
      },
      {
        title: "Exploring Interaction Models",
        content: "Rather than jumping straight into a single solution, I explored multiple interaction models through wireframes and concept sketches:\n\n• A pure conversational chat experience\n• A traditional search-first interface\n• A hybrid model combining chat with structured controls\n\nI documented design rationale and tradeoffs for each approach and facilitated design reviews with PMs and engineers. This process helped the team converge on a hybrid interaction model that preserved conversational flexibility while offering users clear controls and visibility into what Gaia was doing.",
      },
      {
        title: "Validating Through Prototypes",
        content: "To reduce risk, I built interactive prototypes demonstrating key scenarios: asking a question, refining queries, and reviewing sourced answers. These prototypes were used in usability testing sessions to assess:\n\n• Whether users understood which data was being searched\n• How confident they felt acting on AI-generated answers\n• How easily they could recover from unclear or incomplete results\n\nInsights from testing directly informed refinements, such as clearer dataset defaults, stronger visual hierarchy for results, and better feedback when Gaia needed clarification.",
      },
      {
        title: "Designing for Trust & Enterprise Readiness",
        content: "In high-fidelity design, I focused on creating an experience that felt reliable, readable, and enterprise-ready. I emphasized accessibility and consistency with the Helix design system, and defined comprehensive UI states for loading, partial responses, errors, and no-result scenarios, ensuring Gaia could scale across teams and products without sacrificing usability.\n\nThroughout development, I collaborated closely with engineering to ensure design intent translated into implementation, especially around AI-specific constraints such as streaming.",
      },
      {
        title: "Impact",
        content: "Gaia transformed how enterprise users discover and interact with their data, replacing rigid search patterns with a more natural, guided, and trustworthy experience. The design approach balanced innovation with enterprise realities, laying a foundation for future AI-driven workflows within the platform.\n\n\"Great to see GAIA being accepted with the biggest deal ever, after another big deal at RWS (Rijkswaterstaat, the Dutch Ministry of Infrastructure), this time at Wells Fargo. Congrats to everyone on the Gaia team who worked on it.\"\n\n— Sanjay Poonen, CEO & President, Cohesity",
      }
    ]
  },
  {
    id: "sheltered-harbor",
    title: "Sheltered Harbor",
    category: "Product Design",
    description: "A cyber resilience standard that enables financial institutions to securely protect and recover critical customer account data in the event of a catastrophic cyberattack.",
    image: "/images/sheltered-harbor-card.png",
    color: "hsl(270 60% 95%)",
    fullDescription: "Designing an e-commerce platform that celebrates craftsmanship while creating seamless shopping experiences.",
    role: "Senior Product Designer",
    duration: "5 months",
    tools: ["Figma", "Webflow", "Amplitude", "UserTesting"],
    sections: [
      {
        title: "The Challenge",
        content: "How do we create an online shopping experience that conveys the warmth and story behind handcrafted products?",
      },
      {
        title: "Design Strategy",
        content: "We focused on storytelling through product pages, introducing maker profiles and behind-the-scenes content to build emotional connections.",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80"
      },
      {
        title: "Results",
        content: "Increased conversion rate by 45% and average order value by 30% through improved product discovery and trust-building features.",
      }
    ]
  },
  {
    id: "expired-state",
    title: "Expired State & Restart Experience",
    category: "Product Design",
    description: "Improving the Expired State and Restart Experience for Sling TV to retain former customers through content-driven re-engagement.",
    image: "https://static.wixstatic.com/media/3f7510_028b49f9c67e4b5190ca69148e9211ad~mv2.png/v1/crop/x_1,y_0,w_1917,h_1080/fill/w_600,h_340,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/home%20page.png",
    color: "hsl(200 70% 95%)",
    fullDescription: "Sling TV is a subscription-based Live TV Streaming Service that allows users to subscribe and cancel plan at anytime. This project focused on improving the Expired State and Restart Experience to retain former customers by rebuilding the relationship with users who had canceled their subscription.",
    role: "User Research, Concept Development, Prototyping",
    duration: "2 weeks",
    tools: ["Figma", "User Research", "Prototyping", "A/B Testing"],
    sections: [
      {
        title: "Align Business and User Goals",
        content: "Users canceled subscription for various reasons, and some of them may want to come back one day. Expired State is a path for former users to access the Sling TV app after they canceled subscription. Because the cost of acquiring new users is higher than retaining a former user, the business goal is to increase the customer retention rate. The user goal is to gain from expired state and have a frictionless restarting experience.",
      },
      {
        title: "Current Expired State",
        content: "In the current Expired State, a former customer can rent a movie or purchase Pay-Per-View content. Upon clicking on the tile, users will be redirected to the In-App-Purchase page.",
        images: ["/images/expired-state-1.png", "/images/expired-state-2.png"],
      },
      {
        title: "",
        content: "When user clicks on the other tab, it will prompt a message that asks users to continue the subscription through phone or web page.",
        images: ["/images/expired-state-3.png", "/images/expired-state-4.png"],
      },
      {
        title: "The Problem",
        content: "Current Expired State experience only gives former users limited access. It lacks stimulation for users to re-subscribe to the app. Even if the former Sling customers attempt to come back, there is no easy path for them to do so. They have to make a call or go to the website to reactivate.",
      },
      {
        title: "The Challenge",
        content: "Create an Expired State experience that will give a user reasons to continue using the Sling TV app and provide an easy Restart flow for users to resume the service.",
      },
      {
        title: "Research & Findings",
        content: "The research focused on understanding our user:\n\n1. Why do people cancel subscription?\n2. What would bring them back? What's their motivation?\n\nAccording to the customer feedback, there are 5 common reasons why people canceled. We categorized the reasons and analyzed the strategy for each direction to decide our focus.",
        image: "https://static.wixstatic.com/media/3f7510_92ebb9a08d8046deaa565acc166ee1a4~mv2_d_2495_1605_s_2.png/v1/fill/w_1061,h_684,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/reasons.png",
        contentAfterImage: "We decided to focus on users who temporarily cancelled because of season over and missing content. Because the cancel reason is content-related and could potentially be solved by the Expired State, their likelihood of returning can be increased.",
      },
      {
        title: "Reframe the Problem",
        content: "How Might We rebuild the relationship with former users in the Expired State?\n\nTo narrow down the focus, we broke down the problem into the following challenges:\n\n1. How might we stay connected during the break time?\n2. How might we re-engage when they come back?\n3. How might we better understand what users want to watch?\n4. How might we minimize effort and save time in content discovery?",
      },
      {
        title: "Identify Key Issues",
        content: "1. Stay Connected\nThe Sling Marketing Team is usually in charge of actively staying connected with former users using media coverage, promotion emails, and website updates. Through user research, we identified that old habits and familiar patterns also indirectly help stay connected with users. In the current expired state, former users no longer have access to their favorite channels and watchlist from their previous subscription. That disconnection and unfamiliarity is discouraging them to continue the service.\n\n2. Re-Engage\nWhen the football season or a TV series comes to an end, the cancellation rate increased dramatically. The current strategy directs them to the restart page and pushes them to resume the subscription. However, the key to re-engage is to create a \"hook\" and let users see the value of restarting the service.\n\n3. Targeted Interest\nWhen users finished a season or a TV series, it's easier for them to continue the service if they find an interested replacement. Recommending a good replacement is more effective than letting users discover the content by themselves.",
      },
      {
        title: "Design Principles",
        content: "1. Stay Connected — Keep users' watching habits when they come back.\n\n2. Re-Engage — Provide value to users rather than pushing them to subscribe.\n\n3. Content Discovery — Recommend programs according to users' interests to make the process effortless.",
      },
      {
        title: "Success Criteria",
        content: "Metrics:\n\n• The duration of users stay in the expired state\n• Number of customer support tickets and calls\n• % change in Retention Revenue Rate\n• % change in customer retention rate",
      },
      {
        title: "Concept Exploration",
        content: "Stay Connected — Previous Watching Habits: Instead of replacing former users' watch history with a fresh restart, we decided to keep their old habits to remind them of their favorite shows and how much they enjoyed.",
        image: "/images/stay-connected.png",
        contentAfterImage: "Stay Connected — In-App Messaging: Another concept is to use the latest In-App Messaging tool to push notifications and remind users of their favorite content and channels. This feature is more of a future strategy than the MVP.",
      },
      {
        title: "",
        content: "",
        image: "/images/in-app-messaging.png",
        contentAfterImage: "Re-Engage — Free Content: As the value of our product is to provide content, we decided to present free content in the Expired State as a \"hook\" to give away valuable content and keep engaging former customers with the watching experience.",
      },
      {
        title: "",
        content: "",
        image: "/images/free-content.png",
        contentAfterImage: "Re-Engage — Featured: Featured content differentiates our service with other competitors. Featured content that everybody talks about is available in our service can help users see the value.",
      },
      {
        title: "",
        content: "",
        image: "/images/featured-content.png",
        contentAfterImage: "Content Discovery — Recommendations: As we learned users' watching preferences from their previous subscription, we can easily make recommendations based on their interests. These contents that require subscription to watch have a blue badge to differentiate from free content.",
      },
      {
        title: "",
        content: "",
        image: "/images/content-discovery.png",
        contentAfterImage: "Content Discovery — Add-On Packages: Recommending packages based on users' previous watching preferences to help discover interests.",
      },
      {
        title: "",
        content: "",
        image: "/images/addon-packages.png",
      },
      {
        title: "The Final Expired State",
        content: "",
        image: "/images/final-expired-state.png",
      },
      {
        title: "Restart Flow Information Architecture",
        content: "Currently, former users have to go through the restart process just as the first-use activation flow. The only difference is former users sign in rather than create an account. This process is time-consuming and inefficient.",
        image: "https://static.wixstatic.com/media/3f7510_6d0c9935138d4dac95c21740de66da4a~mv2.png/v1/crop/x_0,y_0,w_1222,h_428/fill/w_1080,h_380,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/New%20Restart%20Flow.png",
        contentAfterImage: "In the new restart modal, we decided to add an entry point on the TV platform so that users don't have to switch devices to restart. The reorganized IA gives users a one-click path to restart in front and an easy way to access the Expired State without restarting.",
      },
      {
        title: "",
        content: "",
        image: "/images/restart-flow-ia.png",
      },
      {
        title: "Restart Flow Walkthrough",
        content: "Path 1: Restart Service — When former users enter the app, the restart modal will pop up. Clicking Restart Service will bring up a confirmation modal. We proposed making the Back button the default focus state to avoid user error, but the business team requested the Confirm button as default. We conducted A/B testing to evaluate user performance. The Confirm button version received lots of customer support calls requesting refunds, so we finalized the Back button version.\n\nPath 2: Change Subscription — Directs users to customize their packages by selecting and deselecting options.\n\nPath 3: Continue to Sling TV — Directs users to the Expired State, where users can watch free content and restart service to watch subscription content.\n\nPath 4: Restart on Expired State — Clicking on subscription-required content directs users to the detailed information page, where they can learn about the subscription and restart to watch.",
        image: "/images/restart-flow-walkthrough.png",
      },
      {
        title: "Outcome & Business Impact Summary",
        content: "By redesigning the Restart Flow Information Architecture, we transformed a generic activation journey into a streamlined reactivation experience tailored to former subscribers.\n\nThe addition of a dedicated restart entry point on TV eliminated device-switching friction, while the reorganized IA provided a one-click restart path for high-intent users and a separate route to explore the expired state. This reduced unnecessary steps, improved clarity, and shortened time-to-restart.\n\nBusiness Success Metrics\n\n+15% increase in restart conversion rate\n\n32% reduction in time to complete restart\n\n20% decrease in flow abandonment\n\n26% lift in payment completion rate",
      }
    ]
  },
];
