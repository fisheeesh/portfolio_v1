export const stackTech = [
    "Next.js", "React.js", "Tailwind",
    "shadcn/ui", "Tanstack Query",
    "Zustand", "Express.js", "FastAPI",
    "Prisma", "PostgreSQL", "Redis",
    "MongoDB", "RabbitMQ", "Nginx",
    "Kubernetes", "Cloudflare",
    "Docker", "ClaudeCode", "Codex",
]

export const experiences = [
    {
        title: "Full-Stack Developer",
        role: "Full-Time",
        date: 'May 2026 - Present',
        location: "On-Site",
        description: "Leading zcr's products __end to end, from architecture to production__. I designed and built **zcrSIEM**, a next-gen multi-tenant SIEM, from scratch: a normalization pipeline that turns raw logs from every source into one actionable schema at **massive EPS with no log loss**, integrations with the major cloud and EDR platforms, MSSP monitoring for the SOC team, a report engine and custom query dashboards. I also built the central platform every zcr product relies on as its *single source of truth*, keeping the whole customer lifecycle in one place and running every product's AI features through one gateway, plus the zecura website it powers, which I designed and built on my own. I set the code quality standards, run CI/CD and security checks, and use agentic coding workflows to ship faster.",
        tech: [
            "React",
            "React Router",
            "FastAPI",
            "ClickHouse",
            "PostgreSQL",
            "Redis",
            "Vector",
            "RabbitMQ",
            "Celery",
            "Codex",
            "ClaudeCode"
        ],
    },
    {
        title: "Software Engineer",
        role: "Freelance / Internship",
        date: 'October 2025 - April 2026',
        location: "On-Site",
        description: "zcrLog was the first product I was handed, and I *led its V3 migration* into an enterprise log management platform customers rely on and pay for. I rebuilt the frontend for performance and usability, refactored the backend into a fast API that answers queries across **billions of log rows in seconds**, and designed **hot, warm and cold storage tiers** with encrypted, tamper-proof archives for audit and compliance. I also architected multi-tenant SaaS with tenant isolation, plan-based license gating, EPS throttling and payment management, and __shipped it to production on-premises and as SaaS__.",
        tech: [
            "React",
            "TanStack Query",
            "Zustand",
            "FastAPI",
            "ClickHouse",
            "PostgreSQL",
            "Redis",
            "Docker",
            "Cloudflare",
            "Nginx",
            "VMware"
        ],
    },
]

export const certification = [
    {
        title: "100 Days of DevOps",
        school: "KodeKloud",
        date: "December 2026 - 100 days",
        link: "https://github.com/fisheeesh/100-days-of-devops",
        description:
            "Completed KodeKloud's 100 Days of DevOps challenge, one hands-on lab a day. Got confident on the Linux command line, hardening SSH access, configuring firewalls and running web, app and database servers behind an Nginx load balancer, with Git for branching, rebasing and conflict resolution. Built Docker images and Compose stacks, then deployed and debugged Kubernetes workloads with rolling updates, volumes and secrets. Automated jobs and pipelines in Jenkins, configured servers with Ansible playbooks and roles, and took first steps provisioning AWS with Terraform. Turned all 100 days into an open guide for anyone stuck on the same labs.",
        tech: [
            "Linux",
            "Bash",
            "Git",
            "Docker",
            "Kubernetes",
            "Jenkins",
            "Ansible",
            "Terraform",
            "AWS",
            "Nginx",
        ],
    },
    {
        title: "Full-Stack Developer Class",
        school: "CodeCafe Lab",
        date: "August 2025 - 300 hours",
        link: "https://drive.google.com/file/d/1WllGNrEyonlFczW9diDHecyJGpNnGS5F/view?usp=sharing",
        description:
            "Completed an intensive, project-based program covering modern full-stack engineering from React + TypeScript to Node.js/Express APIs. Built a production-ready RESTful backend with PostgreSQL and Prisma, including strict request validation, layered JWT/refresh authentication, RBAC, and secure file uploads with Multer. Implemented queue workers with Redis for background jobs like image processing and cache invalidation. On the frontend, delivered data-driven UX using React Router loaders/actions, TanStack Query patterns, and persistent global state with Zustand while supporting optimistic updates, infinite scrolling, and protected routes. ",
        tech: [
            "React",
            "Express.js",
            "Tanstack Query",
            "Zustand",
            "shadcn/ui",
            "PostgreSQL",
            "Prisma",
            "Redis",
            "Queue Workers",
            "RESTful",
            "GraphQL"
        ]
    },
    {
        title: "Google AI Essentials",
        school: "Coursera",
        date: "August 2025 - 7 hours",
        link: "https://coursera.org/share/e74998025c12efcf84fdb6e31338c979",
        description:
            "Developed practical skills using generative AI tools to boost productivity by generating ideas, creating content, and accelerating daily tasks. Mastered writing clear, effective prompts to obtain precise AI outputs for summarizing, tagline creation, and problem-solving. Applied responsible AI practices by identifying biases and minimizing potential harm. Learned strategies to stay informed in the rapidly evolving AI landscape.",
        tech: [
            "Generative AI",
            "Innovation",
            "Prompt Engineering",
            "Data Ethics",
            "Productivity Software",
            "Machine Learning"
        ],
    },
    {
        title: "The Ultimate Next.js 15 Course",
        school: "JS Mastery",
        date: "August 2025 - 100 hours",
        link: "https://drive.google.com/file/d/1eab2lYUFbBXa9NwQRK0QvsG2Wfxitqtn/view?usp=sharing",
        description:
            "Gained deep expertise in modern React patterns and advanced Next.js 15 features, including server-side rendering, SEO optimization, and performance tuning. Built a production-grade Q&A platform integrating Groq AI for intelligent assistance. Designed flexible, scalable MongoDB schemas and implemented complex queries with advanced Mongoose aggregation pipelines. Developed a custom recommendation engine from scratch, leveraging user activities. Strengthened skills in authentication, secure route handling, and building elegant, responsive UIs using shadcn/ui and Tailwind CSS.",
        tech: [
            "Next.js",
            "React",
            "TypeScript",
            "NextAuth",
            "MongoDB",
            "Mongoose",
            "shadcn/ui",
            "Tailwind CSS",
            "Groq AI",
            "SSR",
            "SSG",
            "ISR",
        ],
    },
    {
        title: "JavaScript Algorithms and Data Structures",
        school: "freeCodeCamp",
        date: "July 2025 - 300 hours",
        link: "https://github.com/fisheeesh/freeCodeCamp_DSA",
        description:
            "Focued on mastering core JavaScript concepts such as variables, arrays, objects, loops, functions, and manipulating the DOM. Enhanced proficiency in Object-Oriented and Functional Programming, while sharpening problem-solving and algorithmic thinking. Gained hands-on experience with browser storage and integrating external data using APIs. Focused on building dynamic, responsive web applications through real-world use cases and coding best practices.",
        tech: [
            "JavaScript",
            "Algorithms Thinking",
            "OOP",
            "API Fetching",
            "Functions",
            "DOM",
        ],
    },
];

export const projects = [
    {
        cat: "All, Next, Backend",
        title: "zecura",
        img: "/gallery/zecura.webp",
        link: "https://next.zcr.ai",
        tech: ["Next.js", "TypeScript", "Tailwind", "shadcn/ui"],
        desc: "Where the world meets zecura, a cybersecurity brand going global, which I designed and built solo, plus products like zcrLog and zcrSIEM I led end to end from architecture to production.",
        modal: `🔐 zecura (zcr) is Cyber Defense TH's new cybersecurity brand going global, and this website is its storefront: the place that presents every zcr product and lets organizations pick only what their environment needs. zecura sells eleven separate products and services across every security layer, from log management (zcrLog), SIEM (zcrSIEM) and SOAR (zcrSOAR) to exposure management, WAF, OT and network monitoring, plus managed SOC and MDR services, and each one runs as its own app and works on its own. **I designed and built the whole website on my own, end to end**: 40+ pages including a dedicated page for every product, seven solution pages, eight partner program pages, an interactive pricing page where you describe what you need in one sentence and watch the price roll in, a blog with its own Markdown pipeline, careers with application forms, and twelve partner slide decks with a full presenter mode. It runs on Next.js 16 and React 19 with Cache Components and Partial Prefetching, prerendered static-first on Cloudflare Workers, with a custom three.js hero of floating product keycaps over an ASCII dither backdrop, hand-drawn isometric blueprints, our own icon set, light and dark themes, and structured data on every page for SEO. Every section went through rounds of design variants before it earned its place, because I wanted zecura to feel like *a premium international brand that security buyers trust at first glance*.

            When I first joined Cyber Defense TH as a full-stack developer, zcrLog was the first product handed to me, and I took it from a hard-to-use tool with a messy codebase to *a product customers rely on and pay for*. I led the UI migration to make it genuinely usable, hunted down bugs, and refactored the backend into a fast, clean API on ClickHouse that answers queries across **billions of log rows in seconds**. I designed hot, warm and cold storage tiers to run the full data lifecycle and retention policy, so customer logs are kept securely for audits and compliance, and every sealed archive and export is encrypted with AES-256 and verified with SHA-256 integrity checks. I led it from development all the way to production on both on-premises and SaaS, where it now serves existing and new customers and __earns real revenue for the company__.

            Next came zcrSIEM, a next-gen SIEM I **designed, built and led from scratch**. Its whole job is *turning raw logs nobody can read into visibility a team can act on*. I designed the ingestion pipeline and normalization engine that takes raw logs from every source and maps them into one centralized, actionable schema, built to handle massive EPS with no log loss. I built integrations with the major cloud, EDR and identity platforms, so a customer's whole environment is monitored in one place. On top of that I built multi-tenant MSSP support so our SOC analysts can watch every customer environment, a report engine for daily, monthly MDR, executive, SOC shift and many more reports with customizable layouts and elegant templates, and a custom query feature so customers and analysts can build their own dashboard widgets and dashboards and carry the same data into their reports.

            Then I built the control plane behind every zcr product, the **single source of truth for license management and tracking**. It makes license registration, extensions and plan changes seamless, pushes every change out to the products through signed webhooks, and manages the API keys products use to call it securely. It tracks customers and payments like a CRM so the team always knows where the money is, gives sales team and individual dashboards, and powers the zecura website's dynamic content: blogs, banners, careers and the self-service free trial flow. I wrote the API documentation so developers of other zcr products can plug into its license flow, set up role-based access control, and built a **centralized AI gateway** so every zcr product's AI features run through one place where token and credit usage is monitored and analyzed per product.

            I could spend all day listing everything, honestly, because the scope kept growing as my ideas grew and I kept making them happen, often wearing a team lead hat along the way. What I'm most proud of is how it was built: *nothing shipped just because it worked*. Every feature was carefully designed, tested against its edge cases and checked again, with clean, maintainable code, best practices, clear separation of concerns and a solid architecture, like keeping high-volume event data in ClickHouse and identity, config and workflow in PostgreSQL, so these systems stay healthy in production. I also own what happens after deployment: maintenance, CI/CD and security inspections. Next up, I'm planning a move to Kubernetes for zero-downtime deployments, payment gateway integration for self-service purchases, and local AI model integration to take zecura and its products to the next level. This project turned me from a developer who builds features into **someone who owns products end to end**, from architecture and code to customers and revenue, and if you want to know who I am as a developer, this website says it better than I can 🙌`,
    },
    {
        title: "EMC Web",
        img: "/gallery/ata-web.webp",
        code: "https://github.com/fisheeesh/emc-web",
        link: "https://emc.syp.dev",
        tech: ["React", "Express.js", "Tanstack Query", "PostgreSQL", "GroqAI"],
        desc: "My university senior project's a comprehensive AI-powered full-stack employee well-being platform that bridges attendance management with emotional health monitoring.",
        modal: `🎓 My university senior project's a comprehensive AI-powered full-stack employee well-being platform that **bridges attendance management with emotional health monitoring**. Features AI-powered text analysis, real-time dashboards, CSV imports, real-time email notify, and rich MDX content editing to help organizations create healthier work environments. Employees check in daily via a mobile app, sharing their feelings through emoji selections and short notes, while HR and Super Admins access a powerful web dashboard displaying emotion trends, attendance patterns, and actionable insights through intuitive charts and reports.

            This project marks a significant milestone in my development journey, pushing me far beyond my previous capabilities. Building on the foundation I established with Furnivo, I integrated advanced features like **AI-powered sentiment analysis using GroqAI** to automatically detect emotional patterns in employee notes, Cloudinary for scalable image management, bulk CSV uploads for efficient data import, and MDX editor integration for creating rich, dynamic content. The combination of real-time emotion tracking with traditional attendance data required careful database design, complex query optimization, and thoughtful UX considerations to ensure both privacy and actionable insights. I implemented role-based access control (RBAC) to separate employee, HR, and Super Admin permissions, designed responsive data visualization components, and built sophisticated filtering and reporting systems that transform raw emotional data into meaningful organizational insights.

            Working on this project **truly matured me as a full-stack developer**. Beyond strengthening my core skills with React, Express.js, and PostgreSQL, I gained invaluable experience integrating AI capabilities into real-world applications—from handling API rate limits and error fallbacks to designing user-friendly interfaces that make AI feel natural and helpful rather than intrusive. I learned to architect systems that handle sensitive employee data responsibly, implementing proper encryption, secure authentication, and privacy-first design patterns. The challenge of combining emotional intelligence with technical infrastructure taught me how to balance multiple stakeholder needs: employees wanting privacy and ease of use, HR teams needing actionable insights, and administrators requiring comprehensive control. I mastered designing scalable database schemas with complex relationships between users, check-ins, emotions, and organizational hierarchies, processing bulk CSV uploads with proper validation and error handling, and implementing real-time email notifications as background tasks to enhance API response times and maintain system performance. Creating intuitive content editing experiences with MDX further expanded my technical toolkit. This project showed me that being a mature full-stack developer *isn't just about writing code, it's about understanding the human problems you're solving*, designing thoughtful solutions, and building systems that genuinely improve people's lives. The Emotion Check-in System transformed me from someone who could build features into someone who could __architect complete, production-ready solutions that create real impact__.`,
    },
    {
        title: "DevFlow",
        img: "/gallery/devflow.webp",
        code: "https://github.com/fisheeesh/devflow",
        link: "https://devflow.syp.dev",
        tech: ["Next.js", "TypeScript", "shadcn/ui", "GroqAI", "MongoDB", "Mongoose"],
        desc: "A modern Q&A platform built with Next.js and integrated Groq AI assistance. Developers can ask questions, share knowledge, and receive intelligent help to improve their queries.",
        modal: `🤖 A modern Q&A platform built with Next.js 15, React 19, and integrated Groq AI assistance. Developers can ask questions, share knowledge, and receive intelligent help to improve their queries. The platform emphasizes performance, usability, and clean UI, with a strong focus on scalable architecture and advanced database queries.

            One of the core challenges in building DevFlow was designing a scalable and flexible MongoDB schema and choosing between an array of references and creating multiple collections to manage complex relationships between users, questions, answers, tags, and activity logs. Building the **recommendation system entirely from scratch** was one of the most challenging yet rewarding aspects of the project. Integrating AI assistance via Groq while maintaining performance and response speed required careful architectural decisions. Implementing an advanced global search system with efficient filtering and sorting also lead to *late night grinds*. Balancing feature-rich functionality with optimal performance, SEO, and clean user experience was a constant challenge.

            I could spend all day describing the lessons that I learned while working on this project, but the most important ones involved in my newfound understanding of NoSQL database design, handling atomic functions with **mongoose transactions and advanced aggregation pipelines**. Working with Groq AI helped me learn how to integrate AI in a way that adds real value to users. Creating a custom recommendation system from the ground up was a standout highlight of the project, offering both a challenging and highly rewarding learning experience. I also learned the importance of code organization, consistent refactoring, and optimizing for readability and scalability. This project taught me how to design a production-grade application that is __not only functional but also performant, secure, and SEO-friendly__ ultimately helping me grow into a more confident and capable full-stack developer.`,
    },
    {
        title: "Prostore",
        img: "/gallery/prostore.webp",
        code: "https://github.com/fisheeesh/prostore",
        link: "https://prostore.syp.dev",
        tech: ["Next.js", "TypeScript", "shadcn/ui", "PayPal", "Stripe", "PostgreSQL"],
        desc: "A full featured Ecommerce platform from scratch using Next.js, TypeScript, shadcn/ui, PostgreSQL, and Prisma. Integrated secure and flexible payment options with Stripe and PayPal.",
        modal: `🛒 A full featured Ecommerce platform from scratch using Next.js, TypeScript, shadcn/ui, PostgreSQL, and Prisma. Integrated secure and flexible payment options with **Stripe and PayPal**, supporting both one-time and multi-product purchases. Features include user authentication, admin panel product management, shopping cart, order history, checkout process, and responsive UI. I designed both customer-facing and admin interfaces, implemented role-based access control, automated email confirmations for orders upon placement and shipment, and handled edge cases like failed transactions and stock availability. *One cool feature* is that I implemented **session cart for guest users** and they can add and remove items from cart without login to the platform.

            This project gave me deep hands-on experience with e-commerce logic, some real-world atomic funcationality, scalable backend design, and full-stack payment flows. I tested **over 100 transactions** in sandbox mode for both PayPal and Stripe to ensure reliability, proper webhook handling, and graceful error management. Prostore helped me solidify my knowledge of building __production-grade applications with real-world complexity__ and a strong focus on performance and user experience.`,
    },
    {
        title: "TWO Web",
        img: "/gallery/thewildoasis-web.webp",
        code: "https://github.com/fisheeesh/the-wild-oasis-website",
        link: "https://thewildoasis.syp.dev",
        tech: ["React", "Next.js", "Tailwind", "Supabase", "NextAuth", "Framer Motion"],
        desc: 'A customer facing website of "The Wild Oasis" designed to let users explore and book serene stays with ease, built with Next.js and Supabase. Ensure fast load times and excellent SEO.',
        modal: `🌐 A customer facing website of "*The Wild Oasis*" designed to let users explore and book serene stays with ease, built with Next.js and Supabase. It uses a combination of SSR (Server-Side Rendering), SSG (Static Site Generation), and ISR (Incremental Static Regeneration) to balance performance and freshness, resulting in **up to 40% faster load times** across key booking and browsing pages. Authentication is secured using Google Sign-In via NextAuth.js, providing users with a simple and secure login experience.

            This project focuses on performance-first rendering strategies, smooth UX, and clean UI design powered by Tailwind CSS and Framer Motion. Users can explore cabin options with dynamic content, filter by availability, and view details without delay. I carefully structured data fetching logic and page generation methods to boost SEO. Building this platform helped me __master hybrid rendering in Next.js__ and deliver a seamless, production-ready experience.`,
    },
    {
        title: "TWO Dash",
        img: "/gallery/thewildoasis-d.webp",
        code: "https://github.com/fisheeesh/the-wild-oasis-dashboard",
        link: "https://thewildoasis-dashboard.syp.dev",
        tech: ["React", "Supabase", "React Query", "Styled Components", "Recharts"],
        desc: "An internal Hotel Management Dashboard for staff to handle bookings, guests, cabins, and settings, with insights via interactive charts and a clean UI.",
        modal: `🖥️ A clean and efficient Hotel Management Dashboard built with React, Supabase, React Query, and Recharts. It enables staff to manage bookings, check-ins, cabins, guest records, and hotel settings with features like role-based access control, filtering, pagination, and data validation for smooth handling of large datasets. The dashboard uses Recharts to visualize **booking stats, occupancy trends, and revenue**, providing actionable insights. Real-time sync with Supabase ensures up-to-date information and a responsive interface.

            **React Query’s caching** optimizes performance by minimizing repeated data fetching and instantly displaying cached results. This __reduces server load__ and keeps data fresh automatically, so staff always see the latest booking and occupancy updates *without needing manual refreshes*.`,
    },
    {
        cat: "All, React, Backend",
        title: "FastShip",
        img: "/gallery/fastship.webp",
        code: "https://github.com/fisheeesh/fastship",
        link: "https://github.com/fisheeesh/fastship",
        tech: ["FastAPI", "React", "PostgreSQL", "Celery", "Redis", "Docker"],
        desc: "A full-stack delivery management platform that auto-assigns parcels to local riders by zip code, keeps customers updated at every step and confirms every hand-over with a one-time code.",
        modal: `🚚 A full-stack delivery management platform that connects online sellers with local delivery partners. When a seller creates a shipment, FastShip instantly assigns it to a partner who covers the destination and has room to carry it. Customers get updates at every step, can follow their parcel on a public tracking page, and confirm the hand-over with a **one-time code at the door**, while partners scan a parcel's QR label to update its status in seconds.

            This project was my very first touch with FastAPI. I picked it up because my work needed it, and honestly it blew me away with how fast it is, both at runtime and in how quickly you can ship features with it. Coming from Express.js, having type hints handle validation, serialization and auto-generated OpenAPI docs all at once *felt like magic*, and I used that OpenAPI schema to generate a **fully typed API client** for the React Router frontend so the two sides never drift apart. I built the API fully async with SQLModel and PostgreSQL, leaned on FastAPI's dependency injection for database sessions, authentication and role checks, and offloaded emails and SMS to Celery workers backed by Redis so every request responds instantly while the heavy lifting happens in the background. Redis also powers token blacklisting on logout and the short-lived delivery codes that expire on their own. One bug that taught me a lot was a brand new shipment showing "7 hours ago", which pushed me to properly understand time zones and store every timestamp in UTC.

            Learning FastAPI through FastShip helped me so much during my internship and now in my full-time work. Beyond the framework itself, I learned how to model a real business workflow with strict status transitions and ownership checks so sellers and partners can only touch what belongs to them, how to design background job pipelines that keep APIs fast, and how to test async endpoints properly with pytest. Packaging everything with Docker Compose, a local Mailpit inbox and a GitHub Actions pipeline showed me what it takes to build a project **anyone can clone and run with one command**. FastShip turned FastAPI from "the framework my job needs" into __one of my favourite tools to build with__, and it made me a much more confident backend developer 😇`,
    },
    {
        cat: "All, Backend",
        title: "NextGen Bank",
        img: "/gallery/nextgen-bank.webp",
        code: "https://github.com/fisheeesh/nextgen-bank",
        link: "https://github.com/fisheeesh/nextgen-bank",
        tech: ["FastAPI", "RabbitMQ", "scikit-learn", "MLflow", "Docker"],
        desc: "A banking REST API built with FastAPI that scores every transfer with a machine learning fraud model before any money moves, holds risky ones for human review and retrains itself from every verdict.",
        modal: `🏦 A banking REST API built with FastAPI where every transfer and withdrawal is scored by a **machine learning fraud model before any money moves**. Customers open multi-currency accounts, send money confirmed with a one-time code, top up virtual cards and download PDF statements, while tellers handle cash deposits and withdrawals, account executives activate accounts and review the transactions the model holds back, and super admins train, compare and deploy fraud models. The model is a Gradient Boosting classifier built with scikit-learn and tracked in MLflow. It retrains every night, gets evaluated against fraud that humans actually confirmed, and the best version is promoted to production on its own, so every verdict an account executive gives becomes a new label that makes the next model smarter.

            If FastShip was my first touch with FastAPI, NextGen Bank is where I took it to another level. This time I cared a lot about project structure and clean code, splitting routes, services, models and schemas into their own layers, sticking to one coding standard across the whole codebase, and handling errors consistently so every failure comes back in the same predictable shape. Since it's a bank, security came first: argon2 password hashing, an email OTP on every login, account lockout after repeated failed attempts, JWTs in httpOnly cookies instead of local storage, role-based access control, and per-route rate limiting with Redis to slow down brute-force attacks. Handling money taught me the hardest lessons. *A double-clicked transfer button should never send money twice*, so transfers and card top-ups take an **idempotency key**, balances are locked with **SELECT FOR UPDATE** so two requests can't spend the same money at the same time, every transfer gets its own one-time code, and balances are stored as exact decimals instead of floats. I also finally understood why RabbitMQ is worth it: emails, image uploads, PDF statements and model training all run on Celery workers fed by RabbitMQ queues, with ML jobs on their own queue so a long training run never holds up a login OTP. On top of that, everything is logged with loguru, so tracing who did what and when during an audit is quick instead of painful.

            The fraud detection side was the part I enjoyed the most. I engineered **more than 60 features** from timing patterns, amounts and each customer's 90-day history, and learned about data leakage the hard way when I caught training rows peeking at transactions that happened after them. I also hit a sneaky train/serve skew bug where live scoring encoded features differently from training, so the model was basically seeing different data in production, and fixing it taught me to share one encoding step between both. On the DevOps side, I wrote multi-stage Dockerfiles that build Python wheels in one stage and copy them into a slim runtime image to keep it light, set up separate development and production Docker Compose stacks with Mailpit and Flower locally and Traefik with automatic Let's Encrypt HTTPS in production, managed the database with Alembic migrations, and automated the everyday jobs with a Makefile and a bash deploy script. I documented the whole API with a Postman collection and an architecture diagram so anyone can clone it and try it out. NextGen Bank taught me that a real backend isn't just about making endpoints work, it's about making them __safe, traceable and ready for production__, and it made me so much more confident building APIs where a mistake costs real money 🤩`,
    },
];

export const galleryShowCases = [
    {
        cat: "All, Next, Design, Backend",
        title: "zecura",
        img: "/gallery/zecura.webp",
        link: "https://next.zcr.ai",
        tech: ["Next.js", "TypeScript", "Tailwind", "shadcn/ui"],
        modal: `🔐 zecura (zcr) is Cyber Defense TH's new cybersecurity brand going global, and this website is its storefront: the place that presents every zcr product and lets organizations pick only what their environment needs. zecura sells eleven separate products and services across every security layer, from log management (zcrLog), SIEM (zcrSIEM) and SOAR (zcrSOAR) to exposure management, WAF, OT and network monitoring, plus managed SOC and MDR services, and each one runs as its own app and works on its own. **I designed and built the whole website on my own, end to end**: 40+ pages including a dedicated page for every product, seven solution pages, eight partner program pages, an interactive pricing page where you describe what you need in one sentence and watch the price roll in, a blog with its own Markdown pipeline, careers with application forms, and twelve partner slide decks with a full presenter mode. It runs on Next.js 16 and React 19 with Cache Components and Partial Prefetching, prerendered static-first on Cloudflare Workers, with a custom three.js hero of floating product keycaps over an ASCII dither backdrop, hand-drawn isometric blueprints, our own icon set, light and dark themes, and structured data on every page for SEO. Every section went through rounds of design variants before it earned its place, because I wanted zecura to feel like *a premium international brand that security buyers trust at first glance*.

            When I first joined Cyber Defense TH as a full-stack developer, zcrLog was the first product handed to me, and I took it from a hard-to-use tool with a messy codebase to *a product customers rely on and pay for*. I led the UI migration to make it genuinely usable, hunted down bugs, and refactored the backend into a fast, clean API on ClickHouse that answers queries across **billions of log rows in seconds**. I designed hot, warm and cold storage tiers to run the full data lifecycle and retention policy, so customer logs are kept securely for audits and compliance, and every sealed archive and export is encrypted with AES-256 and verified with SHA-256 integrity checks. I led it from development all the way to production on both on-premises and SaaS, where it now serves existing and new customers and __earns real revenue for the company__.

            Next came zcrSIEM, a next-gen SIEM I **designed, built and led from scratch**. Its whole job is *turning raw logs nobody can read into visibility a team can act on*. I designed the ingestion pipeline and normalization engine that takes raw logs from every source and maps them into one centralized, actionable schema, built to handle massive EPS with no log loss. I built integrations with the major cloud, EDR and identity platforms, so a customer's whole environment is monitored in one place. On top of that I built multi-tenant MSSP support so our SOC analysts can watch every customer environment, a report engine for daily, monthly MDR, executive, SOC shift and many more reports with customizable layouts and elegant templates, and a custom query feature so customers and analysts can build their own dashboard widgets and dashboards and carry the same data into their reports.

            Then I built the control plane behind every zcr product, the **single source of truth for license management and tracking**. It makes license registration, extensions and plan changes seamless, pushes every change out to the products through signed webhooks, and manages the API keys products use to call it securely. It tracks customers and payments like a CRM so the team always knows where the money is, gives sales team and individual dashboards, and powers the zecura website's dynamic content: blogs, banners, careers and the self-service free trial flow. I wrote the API documentation so developers of other zcr products can plug into its license flow, set up role-based access control, and built a **centralized AI gateway** so every zcr product's AI features run through one place where token and credit usage is monitored and analyzed per product.

            I could spend all day listing everything, honestly, because the scope kept growing as my ideas grew and I kept making them happen, often wearing a team lead hat along the way. What I'm most proud of is how it was built: *nothing shipped just because it worked*. Every feature was carefully designed, tested against its edge cases and checked again, with clean, maintainable code, best practices, clear separation of concerns and a solid architecture, like keeping high-volume event data in ClickHouse and identity, config and workflow in PostgreSQL, so these systems stay healthy in production. I also own what happens after deployment: maintenance, CI/CD and security inspections. Next up, I'm planning a move to Kubernetes for zero-downtime deployments, payment gateway integration for self-service purchases, and local AI model integration to take zecura and its products to the next level. This project turned me from a developer who builds features into **someone who owns products end to end**, from architecture and code to customers and revenue, and if you want to know who I am as a developer, this website says it better than I can 🙌`,
    },
    {
        cat: "All, Backend",
        title: "EMC Web",
        img: "/gallery/ata-web.webp",
        code: "https://github.com/fisheeesh/emc-web",
        link: "https://emc.syp.dev",
        tech: ["React", "Express.js", "Tanstack Query", "PostgreSQL", "GroqAI"],
        modal: `🎓 My university senior project's a comprehensive AI-powered full-stack employee well-being platform that **bridges attendance management with emotional health monitoring**. Features AI-powered text analysis, real-time dashboards, CSV imports, real-time email notify, and rich MDX content editing to help organizations create healthier work environments. Employees check in daily via a mobile app, sharing their feelings through emoji selections and short notes, while HR and Super Admins access a powerful web dashboard displaying emotion trends, attendance patterns, and actionable insights through intuitive charts and reports.

            This project marks a significant milestone in my development journey, pushing me far beyond my previous capabilities. Building on the foundation I established with Furnivo, I integrated advanced features like **AI-powered sentiment analysis using GroqAI** to automatically detect emotional patterns in employee notes, Cloudinary for scalable image management, bulk CSV uploads for efficient data import, and MDX editor integration for creating rich, dynamic content. The combination of real-time emotion tracking with traditional attendance data required careful database design, complex query optimization, and thoughtful UX considerations to ensure both privacy and actionable insights. I implemented role-based access control (RBAC) to separate employee, HR, and Super Admin permissions, designed responsive data visualization components, and built sophisticated filtering and reporting systems that transform raw emotional data into meaningful organizational insights.

            Working on this project **truly matured me as a full-stack developer**. Beyond strengthening my core skills with React, Express.js, and PostgreSQL, I gained invaluable experience integrating AI capabilities into real-world applications—from handling API rate limits and error fallbacks to designing user-friendly interfaces that make AI feel natural and helpful rather than intrusive. I learned to architect systems that handle sensitive employee data responsibly, implementing proper encryption, secure authentication, and privacy-first design patterns. The challenge of combining emotional intelligence with technical infrastructure taught me how to balance multiple stakeholder needs: employees wanting privacy and ease of use, HR teams needing actionable insights, and administrators requiring comprehensive control. I mastered designing scalable database schemas with complex relationships between users, check-ins, emotions, and organizational hierarchies, processing bulk CSV uploads with proper validation and error handling, and implementing real-time email notifications as background tasks to enhance API response times and maintain system performance. Creating intuitive content editing experiences with MDX further expanded my technical toolkit. This project showed me that being a mature full-stack developer *isn't just about writing code, it's about understanding the human problems you're solving*, designing thoughtful solutions, and building systems that genuinely improve people's lives. The Emotion Check-in System transformed me from someone who could build features into someone who could __architect complete, production-ready solutions that create real impact__.`,
    },
    {
        cat: "All",
        title: "EMC Mob",
        img: "/gallery/ata-mob.webp",
        code: "https://github.com/fisheeesh/emc-mob",
        link: "https://github.com/fisheeesh/emc-mob",
        tech: ["Dart", "Flutter", "Flutter Secure Storage", "SQLite"],
        modal: `📱 The mobile counterpart to my Emotion Check-in System, designed specifically for employees to seamlessly log their daily attendance and emotional state. This Flutter application serves as the primary touchpoint where employees share their feelings through intuitive emoji selections and optional notes, which are then **analyzed by AI to generate emotion scores** that help HR teams identify patterns and provide timely support.

            This marked *my first experience building a mobile application* that integrates with a custom REST API, and it taught me invaluable lessons about mobile development best practices. I focused heavily on writing clean, maintainable code with proper project structure, separating concerns across models, services, controllers, and UI layers. To optimize performance and reduce unnecessary database queries, I implemented intelligent **memory caching strategies using SQLite** for local data persistence, combined with Flutter Secure Storage for handling sensitive authentication tokens and user credentials securely. I learned to balance between local data availability for offline-first experiences and server synchronization for real-time updates. Working with Flutter's reactive UI framework challenged me to think differently about state management and widget lifecycle, while integrating with the backend API taught me about handling network requests, error states, loading indicators, and graceful fallbacks in mobile environments.

            Building this mobile app deepened my understanding of full-stack development from an entirely new perspective, creating seamless experiences across web dashboards and mobile interfaces while maintaining data consistency and security. I'm actively continuing development on this project, gaining more insights with each feature I implement. My goal is to deploy this application on the **Google Play Store**, making it accessible to real organizations looking to improve their workplace culture and employee well-being. This journey from concept to production-ready mobile app is shaping me into __a more versatile developer capable of building complete ecosystem solutions__ 😊`,
    },
    {
        cat: "All, Next",
        title: "DevFlow",
        img: "/gallery/devflow.webp",
        code: "https://github.com/fisheeesh/devflow",
        link: "https://devflow.syp.dev",
        tech: ["Next.js", "TypeScript", "shadcn/ui", "GroqAI", "MongoDB", "Mongoose"],
        modal: `🤖 A modern Q&A platform built with Next.js 15, React 19, and integrated Groq AI assistance. Developers can ask questions, share knowledge, and receive intelligent help to improve their queries. The platform emphasizes performance, usability, and clean UI, with a strong focus on scalable architecture and advanced database queries.

            One of the core challenges in building DevFlow was designing a scalable and flexible MongoDB schema and choosing between an array of references and creating multiple collections to manage complex relationships between users, questions, answers, tags, and activity logs. Building the **recommendation system entirely from scratch** was one of the most challenging yet rewarding aspects of the project. Integrating AI assistance via Groq while maintaining performance and response speed required careful architectural decisions. Implementing an advanced global search system with efficient filtering and sorting also lead to *late night grinds*. Balancing feature-rich functionality with optimal performance, SEO, and clean user experience was a constant challenge.

            I could spend all day describing the lessons that I learned while working on this project, but the most important ones involved in my newfound understanding of NoSQL database design, handling atomic functions with **mongoose transactions and advanced aggregation pipelines**. Working with Groq AI helped me learn how to integrate AI in a way that adds real value to users. Creating a custom recommendation system from the ground up was a standout highlight of the project, offering both a challenging and highly rewarding learning experience. I also learned the importance of code organization, consistent refactoring, and optimizing for readability and scalability. This project taught me how to design a production-grade application that is __not only functional but also performant, secure, and SEO-friendly__ ultimately helping me grow into a more confident and capable full-stack developer.`,
    },
    {
        cat: "All, Next",
        title: "Prostore",
        img: "/gallery/prostore.webp",
        code: "https://github.com/fisheeesh/prostore",
        link: "https://prostore.syp.dev",
        tech: ["Next.js", "TypeScript", "shadcn/ui", "PayPal", "Stripe", "PostgreSQL"],
        modal: `🛒 A full featured Ecommerce platform from scratch using Next.js, TypeScript, shadcn/ui, PostgreSQL, and Prisma. Integrated secure and flexible payment options with **Stripe and PayPal**, supporting both one-time and multi-product purchases. Features include user authentication, admin panel product management, shopping cart, order history, checkout process, and responsive UI. I designed both customer-facing and admin interfaces, implemented role-based access control, automated email confirmations for orders upon placement and shipment, and handled edge cases like failed transactions and stock availability. *One cool feature* is that I implemented **session cart for guest users** and they can add and remove items from cart without login to the platform.

            This project gave me deep hands-on experience with e-commerce logic, some real-world atomic funcationality, scalable backend design, and full-stack payment flows. I tested **over 100 transactions** in sandbox mode for both PayPal and Stripe to ensure reliability, proper webhook handling, and graceful error management. Prostore helped me solidify my knowledge of building __production-grade applications with real-world complexity__ and a strong focus on performance and user experience.`,
    },
    {
        cat: "All, React, Backend",
        title: "Furnivo",
        img: "/gallery/furnivo.webp",
        code: "https://github.com/fisheeesh/furnivo",
        link: "https://github.com/fisheeesh/furnivo",
        tech: ["React", "Express.js", "Zustand", "Tanstack Query", "PostgreSQL"],
        modal: `🛋️ A full-stack modern furniture marketplace built with React.js + React Router, TypeScript, Zustand and shadcn/ui on the frontend, and Node.js, Express.js, Prisma, and PostgreSQL on the backend. It features JWT authentication, file uploads with Multer, and background job processing using **BullMQ with Redis**.

            *My first full-stack application with a custom REST API backend*, marking a shift from my previous experience with serverless or Next.js servers. I gained hands-on experience building and structuring an Express.js backend, handling middleware, integrating Prisma ORM with MySQL, PostgreSQL, and SQLite, and implementing **secure JWT-based authentication flows**, including registration, OTP verification, password reset, and token rotation. I also learned to optimize performance and scalability by offloading heavy tasks to background workers using BullMQ and Redis for tasks like image processing and cache invalidation. On the frontend, I strengthened my skills with React Router’s loaders, actions, and forms, API integration with TanStack Query, and global state management using Zustand. I mastered keeping data alive across routes, handling loading states, infinite scrolling, query caching, protected routes, and request interceptors with Axios. Beyond technical skills, I learned the importance of balancing code organization, performance, and security while maintaining a smooth user experience, which helped me grow into a more confident full-stack developer.

            I could spend all day describing the lessons I learned while working on this project, but the most important involved gaining a solid understanding of backend fundamentals and **production-ready REST API design**. I gained hands-on experience building and structuring an Express.js backend, handling middleware, integrating Prisma ORM with multiple databases, and implementing secure authentication with token rotation. Learning to offload heavy tasks to background workers using BullMQ and Redis was a game-changer for performance and scalability. On the frontend, I strengthened my skills with React Router’s loaders and actions, API integration with TanStack Query, and global state management using Zustand. I mastered using React Router’s Form, useFetcher for actions, and useNavigation for handling loading states, while keeping data alive across routes. I developed solid concepts like infinite scrolling, query caching, protected routes, and request interceptors with Axios. Beyond technical skills, I learned how crucial it is to balance code organization, performance, and security while maintaining a smooth user experience. This project helped me grow into a more confident full-stack developer with __a clearer understanding of both frontend and backend problem-solving__.`,
    },
    {
        cat: "All, React, Backend",
        title: "FastShip",
        img: "/gallery/fastship.webp",
        code: "https://github.com/fisheeesh/fastship",
        link: "https://github.com/fisheeesh/fastship",
        tech: ["FastAPI", "React", "PostgreSQL", "Celery", "Redis", "Docker"],
        modal: `🚚 A full-stack delivery management platform that connects online sellers with local delivery partners. When a seller creates a shipment, FastShip instantly assigns it to a partner who covers the destination and has room to carry it. Customers get updates at every step, can follow their parcel on a public tracking page, and confirm the hand-over with a **one-time code at the door**, while partners scan a parcel's QR label to update its status in seconds.

            This project was my very first touch with FastAPI. I picked it up because my work needed it, and honestly it blew me away with how fast it is, both at runtime and in how quickly you can ship features with it. Coming from Express.js, having type hints handle validation, serialization and auto-generated OpenAPI docs all at once *felt like magic*, and I used that OpenAPI schema to generate a **fully typed API client** for the React Router frontend so the two sides never drift apart. I built the API fully async with SQLModel and PostgreSQL, leaned on FastAPI's dependency injection for database sessions, authentication and role checks, and offloaded emails and SMS to Celery workers backed by Redis so every request responds instantly while the heavy lifting happens in the background. Redis also powers token blacklisting on logout and the short-lived delivery codes that expire on their own. One bug that taught me a lot was a brand new shipment showing "7 hours ago", which pushed me to properly understand time zones and store every timestamp in UTC.

            Learning FastAPI through FastShip helped me so much during my internship and now in my full-time work. Beyond the framework itself, I learned how to model a real business workflow with strict status transitions and ownership checks so sellers and partners can only touch what belongs to them, how to design background job pipelines that keep APIs fast, and how to test async endpoints properly with pytest. Packaging everything with Docker Compose, a local Mailpit inbox and a GitHub Actions pipeline showed me what it takes to build a project **anyone can clone and run with one command**. FastShip turned FastAPI from "the framework my job needs" into __one of my favourite tools to build with__, and it made me a much more confident backend developer 😇`,
    },
    {
        cat: "All, Backend",
        title: "NextGen Bank",
        img: "/gallery/nextgen-bank.webp",
        code: "https://github.com/fisheeesh/nextgen-bank",
        link: "https://github.com/fisheeesh/nextgen-bank",
        tech: ["FastAPI", "RabbitMQ", "scikit-learn", "MLflow", "Docker"],
        modal: `🏦 A banking REST API built with FastAPI where every transfer and withdrawal is scored by a **machine learning fraud model before any money moves**. Customers open multi-currency accounts, send money confirmed with a one-time code, top up virtual cards and download PDF statements, while tellers handle cash deposits and withdrawals, account executives activate accounts and review the transactions the model holds back, and super admins train, compare and deploy fraud models. The model is a Gradient Boosting classifier built with scikit-learn and tracked in MLflow. It retrains every night, gets evaluated against fraud that humans actually confirmed, and the best version is promoted to production on its own, so every verdict an account executive gives becomes a new label that makes the next model smarter.

            If FastShip was my first touch with FastAPI, NextGen Bank is where I took it to another level. This time I cared a lot about project structure and clean code, splitting routes, services, models and schemas into their own layers, sticking to one coding standard across the whole codebase, and handling errors consistently so every failure comes back in the same predictable shape. Since it's a bank, security came first: argon2 password hashing, an email OTP on every login, account lockout after repeated failed attempts, JWTs in httpOnly cookies instead of local storage, role-based access control, and per-route rate limiting with Redis to slow down brute-force attacks. Handling money taught me the hardest lessons. *A double-clicked transfer button should never send money twice*, so transfers and card top-ups take an **idempotency key**, balances are locked with **SELECT FOR UPDATE** so two requests can't spend the same money at the same time, every transfer gets its own one-time code, and balances are stored as exact decimals instead of floats. I also finally understood why RabbitMQ is worth it: emails, image uploads, PDF statements and model training all run on Celery workers fed by RabbitMQ queues, with ML jobs on their own queue so a long training run never holds up a login OTP. On top of that, everything is logged with loguru, so tracing who did what and when during an audit is quick instead of painful.

            The fraud detection side was the part I enjoyed the most. I engineered **more than 60 features** from timing patterns, amounts and each customer's 90-day history, and learned about data leakage the hard way when I caught training rows peeking at transactions that happened after them. I also hit a sneaky train/serve skew bug where live scoring encoded features differently from training, so the model was basically seeing different data in production, and fixing it taught me to share one encoding step between both. On the DevOps side, I wrote multi-stage Dockerfiles that build Python wheels in one stage and copy them into a slim runtime image to keep it light, set up separate development and production Docker Compose stacks with Mailpit and Flower locally and Traefik with automatic Let's Encrypt HTTPS in production, managed the database with Alembic migrations, and automated the everyday jobs with a Makefile and a bash deploy script. I documented the whole API with a Postman collection and an architecture diagram so anyone can clone it and try it out. NextGen Bank taught me that a real backend isn't just about making endpoints work, it's about making them __safe, traceable and ready for production__, and it made me so much more confident building APIs where a mistake costs real money 🤩`,
    },
    {
        cat: "All, Next",
        title: "My Portfolio",
        img: "/gallery/portfolio-v2.webp",
        code: "https://github.com/fisheeesh/syp-portfolio",
        link: "https://www.syp.dev",
        tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
        modal: `🌐 This is my personal developer portfolio built with Next.js, styled using Tailwind CSS. It highlights my skills, projects, and certifications with a focus on smooth user interaction using libraries like Framer Motion, React Scroll, and React Type Animation.

            It represents my current learning, clean code habits, and visual preferences as a developer.`,
    },
    {
        cat: "All, React",
        title: "LitLibrary",
        img: "/gallery/lit-library.webp",
        code: "https://github.com/fisheeesh/lit-library",
        link: "https://litlibrary.syp.dev",
        tech: ["React", "Firebase", "Tailwind", "Context API", "Zod", "Swpier.js"],
        modal: `📚 A vibrant blogging platform designed to foster a positive and supportive community. Users can share personal growth experiences, life knowledge, advice, and insights while engaging with others' blogs. It’s *a place to inspire, learn, and connect*. I love writing blogs there too — it’s my way of sharing what I’ve learned and connecting with others.

            This was actually **my very first React project**, and it taught me a lot about building component-based UIs and managing real-time state. It also includes a **real-time notification feature** using Firebase, alerting users instantly when new content or interactions happen. Working on LitLibrary helped me explore schema validation with Zod, and gave me confidence in creating a __fully functional interactive web app__.`,
    },
    {
        cat: "All, React",
        title: "Filmpire",
        img: "/gallery/filmpire.webp",
        code: "https://github.com/fisheeesh/filmpire",
        link: "https://filmpire.syp.dev",
        tech: ["React", "TMDB API", "Alan AI", "MUI"],
        modal: `🎬 Filmpire is a dynamic and fully responsive movie showcase platform built with React and Material UI, powered by The Movie Database (TMDB) API. Users can explore trending and top-rated films, search by genre, view trailers, see ratings, and build a personalized watchlist and engaging cinematic experience. I created custom API endpoints using RTK Query to fetch and cache movie data efficiently, allowing for smoother performance and seamless interaction with the TMDB API.

            I also integrated Alan AI to enable voice command interactions, which gave me hands-on experience in building voice-powered user interfaces.`,
    },
    {
        cat: "All, Next",
        title: "TWO Web",
        img: "/gallery/thewildoasis-web.webp",
        code: "https://github.com/fisheeesh/the-wild-oasis-website",
        link: "https://thewildoasis.syp.dev",
        tech: ["React", "Next.js", "Tailwind", "Supabase", "NextAuth", "Framer Motion"],
        modal: `🌐 A customer facing website of "*The Wild Oasis*" designed to let users explore and book serene stays with ease, built with Next.js and Supabase. It uses a combination of SSR (Server-Side Rendering), SSG (Static Site Generation), and ISR (Incremental Static Regeneration) to balance performance and freshness, resulting in **up to 40% faster load times** across key booking and browsing pages. Authentication is secured using Google Sign-In via NextAuth.js, providing users with a simple and secure login experience.

            This project focuses on performance-first rendering strategies, smooth UX, and clean UI design powered by Tailwind CSS and Framer Motion. Users can explore cabin options with dynamic content, filter by availability, and view details without delay. I carefully structured data fetching logic and page generation methods to boost SEO. Building this platform helped me __master hybrid rendering in Next.js__ and deliver a seamless, production-ready experience.`,
    },
    {
        cat: "All, React",
        title: "TWO Dash",
        img: "/gallery/thewildoasis-d.webp",
        code: "https://github.com/fisheeesh/the-wild-oasis-dashboard",
        link: "https://thewildoasis-dashboard.syp.dev",
        tech: ["React", "Supabase", "React Query", "Styled Components", "Recharts"],
        modal: `🖥️ A clean and efficient Hotel Management Dashboard built with React, Supabase, React Query, and Recharts. It enables staff to manage bookings, check-ins, cabins, guest records, and hotel settings with features like role-based access control, filtering, pagination, and data validation for smooth handling of large datasets. The dashboard uses Recharts to visualize **booking stats, occupancy trends, and revenue**, providing actionable insights. Real-time sync with Supabase ensures up-to-date information and a responsive interface.

            **React Query’s caching** optimizes performance by minimizing repeated data fetching and instantly displaying cached results. This __reduces server load__ and keeps data fresh automatically, so staff always see the latest booking and occupancy updates *without needing manual refreshes*.`,
    },
    {
        cat: "All, Vue",
        title: "Chatty",
        img: "/gallery/chatty.webp",
        code: "https://github.com/fisheeesh/chatty",
        link: "https://chatty-1090b.web.app/",
        tech: ["Vue", "Firebase", "Boostrap"],
        modal: `💬 A real-time chat application built with Vue.js and Firebase. It allows users to send and receive messages in real-time, providing a seamless and interactive messaging experience.`,
    },
    {
        cat: "All, Vue",
        title: "Audionix",
        img: "/gallery/audionix.webp",
        code: "https://github.com/fisheeesh/audionix",
        link: "https://music-b055.web.app/",
        tech: ["Vue", "Pinia", "Firebase", "i18n", "Tailwind", "Howler.js", "VeeValidate"],
        modal: `🎵 A modern music application where users can enjoy and manage music in a seamless experience.Audionix offers intuitive tools to explore, upload, and manage your music. Built with Vue 3, Firebase, Pinia, Howler.js and Tailwind CSS, this single-page application (SPA) ensures smooth interactions, an elegant design, and secure features for everyone. It also support mutli-language like English and Burmese`,
    },
    {
        cat: "All, React",
        title: "Fast React Pizza",
        img: "/gallery/fast-react-pizza.webp",
        code: "https://github.com/fisheeesh/fast-react-pizza.git",
        link: "https://fast-pizza.syp.dev",
        tech: ["React", "React Router", "Redux", "Tailwind", "JS"],
        modal: `🍕 A blazing-fast pizza ordering app built with React, Redux, React Router, and Tailwind CSS. Users can browse pizzas, customize orders, select quantity, and place orders with live delivery tracking and pricing`,
    },
    {
        cat: "All, React",
        title: "React Quiz",
        img: "/gallery/react-quiz.webp",
        code: "https://github.com/fisheeesh/quiz.git",
        link: "https://mini-quiz.syp.dev",
        tech: ["React", "Redux", "JS"],
        modal: `🧠 A mini quiz app to test your React Mastery.`,
    },
    {
        cat: "All, React",
        title: "WorldWise",
        img: "/gallery/theworldwise.webp",
        code: "https://github.com/fisheeesh/worldwise.git",
        link: "https://worldwise.syp.dev",
        tech: ["React", "React Leaflet", "React Router", "JS"],
        modal: `🌍 A mini app that helps users track places they’ve visited around the world. Built with React-Leaflet, it allows users to mark locations on a map, add personal notes or memories, and view them later.`,
    },
    {
        cat: "All, Design, React, App",
        title: "RentMate",
        img: "/gallery/rentmate.webp",
        code: "https://github.com/fisheeesh/rentmate.git",
        link: "https://rentmate.syp.dev",
        tech: ["React", "Tailwind", "Lottie", "JS", "Recharts", "Zod"],
        modal: `📦 A responsive web application that enables users to rent and lend everyday items in a seamless and secure way. The platform supports two user roles — Renter and Lender, and each user can switch roles anytime.`,
    },
    {
        cat: "All, Design",
        title: "Clipboard",
        img: "/gallery/clipboard.webp",
        code: "https://github.com/fisheeesh/bootstrap-training.git",
        link: "https://clip-board-syp.netlify.app/",
        tech: ["HTML", "CSS", "Tailwind"],
        modal: `🖇️ Landing page design for tracking copy history website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, Tailwind and JavaScript.`,
    },
    {
        cat: "All, Design",
        title: "LoopStudios",
        img: "/gallery/loop-studio.webp",
        code: "https://github.com/fisheeesh/bootstrap-training.git",
        link: "https://loop-stuido.netlify.app/",
        tech: ["HTML", "CSS", "Tailwind", "JS"],
        modal: `📀 Landing page design for virtual reality production studio website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, Tailwind and JavaScript.`,
    },
    {
        cat: "All, Design",
        title: "Shortly",
        img: "/gallery/shortly.webp",
        code: "https://github.com/fisheeesh/tailwind_training.git",
        link: "https://shortly-syp.netlify.app/",
        tech: ["HTML", "CSS", "Tailwind"],
        modal: `⛓️ Landing page design for URL shortening website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, Tailwind.`,
    },
    {
        cat: "All, Design",
        title: "Fylo",
        img: "/gallery/fylo.webp",
        code: "https://github.com/fisheeesh/bootstrap-training.git",
        link: "https://fylo-website-syp.netlify.app/",
        tech: ["HTML", "CSS", "Tailwind", "JS"],
        modal: `Landing page design for tracking copy history website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, Tailwind and JavaScript. It features a clean UI with support for light and dark theme toggling.`,
    },
    {
        cat: "All, Design",
        title: "Bookmark",
        img: "/gallery/bookmark.webp",
        code: "https://github.com/fisheeesh/tailwind_training.git",
        link: "https://book-mark-webiste.netlify.app/",
        tech: ["HTML", "CSS", "Tailwind", "JS"],
        modal: `🔖 Landing page design for bookmarking website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, Tailwind and JavaScript.`,
    },
    {
        cat: "All, Design",
        title: "Portfolio v1",
        img: "/gallery/portfolio-v1.webp",
        code: "https://github.com/fisheeesh/bootstrap-training.git",
        link: "https://fissheeesh.netlify.app/",
        tech: ["HTML", "CSS", "Bootstrap", "Scss", "JS"],
        modal: `🌐 My first personal portfolio design, showcasing a sleek, professional look. Built with HTML, CSS, JavaScript, Bootstrap, and SCSS to ensure clean structure and responsive performance.`,
    },
    {
        cat: "All, Design",
        title: "Blog Mastery",
        img: "/gallery/blog-mastery.webp",
        code: "https://github.com/fisheeesh/bootstrap-training.git",
        link: "https://ebook-website-black-nine.vercel.app/",
        tech: ["HTML", "CSS", "Bootstrap", "Scss"],
        modal: `📝 Landing page design for blogging website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, Boostrap and Scss.`,
    },
    {
        cat: "All, Design",
        title: "Carso Training",
        img: "/gallery/carso.webp",
        code: "https://github.com/fisheeesh/bootstrap-training.git",
        link: "https://carso-website-syp.netlify.app/",
        tech: ["HTML", "CSS", "Bootstrap", "Scss", "JS"],
        modal: `📝 Landing page design for personal training website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, Boostrap and Scss.`,
    },
    {
        cat: "All, Design",
        title: "Vera",
        img: "/gallery/vera.webp",
        code: "https://github.com/fisheeesh/bootstrap-training.git",
        link: "https://vera-website-syp.netlify.app/",
        tech: ["HTML", "CSS", "Bootstrap", "Scss", "JS"],
        modal: `🏢 Landing page design for IT Software Solution company website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, JS, Bootstrap and Scss.`,
    },
    {
        cat: "All, Design",
        title: "Skywings",
        img: "/gallery/skywings.webp",
        code: "https://github.com/fisheeesh/skywings.git",
        link: "https://skywings.syp.dev",
        tech: ["HTML", "CSS", "JS", "Swiper.js"],
        modal: `✈️ Landing page design for Air tickets booking website featuring a modern and minimalist aesthetic, crafted using HTML, CSS, JS and with the help of Swiper.js.`,
    },
]
