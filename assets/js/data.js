/* =====================================================================
 *  PORTFOLIO DATA — Ibrahim Sheikh
 *  ---------------------------------------------------------------------
 *  Edit ONLY this file to update your portfolio. Everything on the page
 *  is rendered from this object.
 *
 *  Tips
 *  - Leave a string empty ("") or an array empty ([]) to hide that item.
 *    An empty array hides its whole section (e.g. testimonials: []).
 *  - Image paths are relative to index.html (e.g. "assets/images/...").
 *  - Icons:
 *      * "icon"       -> Google Material Symbols name
 *                        (https://fonts.google.com/icons) e.g. "code", "cloud"
 *      * social "icon"-> Bootstrap Icons name without "bi-"
 *                        (https://icons.getbootstrap.com) e.g. "github"
 *
 *  - {years} anywhere in a text is replaced with the years of experience,
 *    calculated from profile.careerStart (e.g. "{years}+ Years" -> "9+ Years").
 *  - {projects} is replaced with the number of projects listed below.
 *
 *  Lines marked  TODO  are placeholders / need your update.
 * ===================================================================== */

const PORTFOLIO = {
  /* ---------- SEO / page meta ---------- */
  meta: {
    title: "Ibrahim Sheikh — Senior Software Engineer",
    description: "Portfolio of Ibrahim Sheikh, Senior Software Engineer and Oracle Certified Java Professional with {years}+ years building enterprise web applications with Java, Spring Boot and Angular."
  },

  /* ---------- Profile / hero ---------- */
  profile: {
    name: "Ibrahim Sheikh",
    initials: "IS",
    title: "Senior Software Engineer",
    /* First job start (YYYY-MM). Years of experience are calculated from this
       and inserted wherever you write {years} in this file. */
    careerStart: "2017-07",
    roles: [
      "Senior Software Engineer",
      "Full-Stack Java Developer",
      "Oracle Certified Java Professional",
      "Enterprise Solutions Builder"
    ],
    tagline: "I build enterprise web applications with Java, Spring Boot and Angular — from freight-forwarding platforms to hospital management systems — with a focus on quality, maintainability and real business impact.",
    photo: "assets/images/profile.jpg",
    availability: "Open to new opportunities",   // TODO: "" to hide
    location: "Dhaka, Bangladesh",
    timezone: "Asia/Dhaka",                       // shows your local time in the hero ("" to hide)
    /* Shown in the hero code window. If empty, the first skill of each category is used. */
    stack: ["Java", "Spring Boot", "Angular", "Oracle"],
    email: "isheikh03@gmail.com",
    phone: "",                                    // TODO: add if you want it public
    resume: "",                                   // TODO: e.g. "assets/resume.pdf" (updated CV)
    floatingChips: [
      { icon: "workspace_premium", text: "{years}+ Years" },
      { icon: "verified", text: "Oracle Certified Java" }
    ]
  },

  /* ---------- Social links ---------- */
  socials: [
    { name: "GitHub",     icon: "github",     url: "https://github.com/isheikh03" },
    { name: "LinkedIn",   icon: "linkedin",   url: "https://www.linkedin.com/in/isheikh03" },
    { name: "HackerRank", icon: "hackerrank", url: "https://www.hackerrank.com/profile/isheikh03" },
    { name: "Facebook",   icon: "facebook",   url: "https://www.facebook.com/isheikh03" },
    { name: "X",          icon: "twitter-x",  url: "https://x.com/isheikh03" }
  ],

  /* ---------- Hero statistics ---------- */
  stats: [
    { value: "{years}+", label: "Years Experience" },
    { value: "{projects}+", label: "Projects Delivered" },
    { value: "3",   label: "Companies" },
    { value: "OCP", label: "Java SE Certified" }
  ],

  /* ---------- About ---------- */
  about: {
    heading: "Building reliable enterprise software since 2017",
    paragraphs: [
      "I'm Ibrahim Sheikh, a Senior Software Engineer at Innoweb Limited (Expo Group) and an Oracle Certified Professional, Java SE 6 Programmer. I'm a passionate full-stack engineer with over {years} years of professional experience in the dynamic, ever-evolving world of software development.",
      "I've built ERP systems, a hospital information system, a virtual-hospital platform and a freight-forwarding automation platform. My toolset centres on object-oriented Java, Spring Boot, Jasper Reports, relational databases (Oracle, PostgreSQL, MySQL), JavaScript and TypeScript (including Node.js), Angular and Bootstrap.",
      "My journey has been marked by continuous learning and innovation, and a deep commitment to delivering high-quality solutions, both as a team leader and as a team player."
    ],
    facts: [
      { label: "Current",       value: "Senior Software Engineer, Innoweb Ltd." },
      { label: "Location",      value: "Dhaka, Bangladesh" },
      { label: "Experience",    value: "{years}+ years (since Jul 2017)" },
      { label: "Certification", value: "Oracle Certified Professional, Java SE 6" },
      { label: "Education",     value: "Master in IT, Jahangirnagar University" },
      { label: "Languages",     value: "Bengali (native), English" }
    ],
    highlights: [
      { icon: "coffee",       title: "Java & Spring Boot",   text: "Object-oriented Java, Spring, Hibernate/JPA and RESTful APIs for robust back-ends." },
      { icon: "domain",       title: "Enterprise Systems",   text: "ERP, hospital information and freight-forwarding platforms for real businesses." },
      { icon: "web",          title: "Full-Stack Web",       text: "Angular, TypeScript, Bootstrap and Jasper Reports for complete, polished products." },
      { icon: "groups",       title: "Team Player & Leader", text: "Requirement analysis, mock-ups, product demos, mentoring and R&D on new technologies." }
    ]
  },

  /* ---------- Skills ----------
   * items can be plain strings (shown as chips)
   * or { name: "Java", level: 90 } (shown as progress bars)
   * ------------------------------------------------------------------- */
  skills: [
    { category: "Programming Languages", icon: "code",       items: ["Java", "Python (basic)", "C (basic)", "JavaScript", "TypeScript"] },
    { category: "Frameworks",            icon: "layers",     items: ["Spring", "Spring Boot", "Hibernate", "JPA", "JSF", "Thymeleaf", "Node.js", "JUnit"] },
    { category: "Web Technologies",      icon: "web",        items: ["Angular", "React", "HTML", "CSS", "jQuery", "Bootstrap", "Material UI", "Tailwind CSS", "Ajax", "JSON", "RESTful API", "D3", "XML", "Cloudflare Workers"] },
    { category: "Database",              icon: "database",   items: ["Oracle", "PostgreSQL", "MySQL", "SQLite", "NoSQL", "Firebase Firestore"] },
    { category: "Reporting & Build",     icon: "description",items: ["Jasper Reports", "Maven", "Tomcat", "UML"] },
    { category: "Mobile & Tools",        icon: "smartphone", items: ["Android", "Flutter", "Git", "GitHub", "GitLab", "Linux"] }
  ],
  tools: [],   // extra chips under the skill cards (optional)

  /* ---------- Experience (latest first) ---------- */
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Innoweb Limited, Expo Group",
      companyUrl: "",
      location: "Tejgaon, Dhaka",
      start: "Jul 2024",
      end: "Present",
      summary: "Developing and enhancing Shipment Online (SOL), a web platform that automates the freight-forwarding business.",
      achievements: [],                          // TODO: add your recent achievements
    },
    {
      role: "Analyst – Software Development",
      company: "Innoweb Limited, Expo Group",
      companyUrl: "",
      location: "Tejgaon, Dhaka",
      start: "Mar 2022",
      end: "Jun 2024",
      summary: "Developed the Shipment Online application to automate the freight-forwarding business, and kept customer support running smoothly.",
      achievements: [
        "Developed 3 new modules for Shipment Online (SOL).",
        "Reduced existing user-support requests by 30%."
      ],
    },
    {
      role: "Software Engineer (Java Programmer)",
      company: "MySoft Limited",
      companyUrl: "",
      location: "Kawran Bazar, Dhaka",
      start: "Apr 2019",
      end: "Mar 2022",
      summary: "Worked on healthcare products: a full Hospital Information System (HIS) and MyHealthBD, the virtual hospital of Bangladesh.",
      achievements: [
        "Built features for the Hospital Information System, which covers OPD/IPD, pharmacy, pathology, radiology, accounting, HR/payroll and more.",
        "Contributed to MyHealthBD, which offers online appointments, telemedicine, EMR, a patient portal and home sample collection."
      ],
    },
    {
      role: "Java Programmer",
      company: "CTrends Software & Services Ltd.",
      companyUrl: "https://www.ctrends-software.com",
      location: "Gulshan, Dhaka",
      start: "Jul 2017",
      end: "Mar 2019",
      summary: "Programmer on CTrends EBS, the company's ERP product.",
      achievements: [
        "Gained thorough knowledge of ERP systems and gathered client requirements.",
        "Designed mock-ups and prototypes and verified them with the product owner.",
        "Built user interfaces, programmed the back-end and wrote database scripts.",
        "Did R&D on new technologies, managed the team and prepared product demos."
      ],
    }
  ],

  /* ---------- Projects ----------
   * category : used for the filter chips (auto-generated)
   * links    : live    -> opens the live site in a new tab
   *            details -> external case-study / details page ("" to hide)
   *            source  -> repository link ("" to hide)
   * steps    : shown in the details modal as an image slider + stepper.
   *            Each step = { title, image, description }
   *            If a step has no image, the project thumbnail is used.
   *            TODO: add real screenshots per step (e.g. assets/images/projects/shipment-online/step-1.png)
   * ------------------------------------------------------------------- */
  projects: [
    {
      id: "shipment-online",
      title: "Shipment Online (SOL)",
      category: "Enterprise / ERP",
      featured: true,
      thumbnail: "assets/images/projects/shipment-online/cover.png",
      shortDescription: "A web application that automates the freight-forwarding business, from order management to costing and partner collaboration.",
      overview: "Freight forwarders serve customers across trade lanes, modes and industries, where accurate, timely documentation is critical and margins are easily eroded by manual mistakes. Shipment Online gives them a platform to collaborate across partners and grow into new trade lanes and modes. It delivers flexible, agile order management with fine-grained costing.",
      role: "Analyst → Senior Software Engineer",
      duration: "2022 – Present",
      client: "Innoweb Limited, Expo Group",
      tech: ["Java", "Spring Boot", "Jasper Reports", "Oracle-DB"],          // TODO: verify
      features: [
        "Import / export operation management",
        "Ocean & air booking dashboards",
        "Partner and finance management",
        "Shipment tracking and reporting"
      ],
      links: { live: "http://www.shipmentonline.co/efl/grp1/users/userLogin.html", details: "", source: "" },
      steps: [
        { title: "Dashboard",                image: "", description: "A live overview of ocean and air bookings, with quick access to every operation module." },
        { title: "Order Management",         image: "", description: "Create and manage master files and general jobs, and open or close shipment files, with flexible, agile order handling." },
        { title: "Partners & Finance",       image: "", description: "Manage import partners, finance and fine-grained costing to protect the margin on every shipment." },
        { title: "Tracking & Reports",       image: "", description: "Track shipments end to end and generate finance and operational reports." }
      ]
    },
    {
      id: "hospital-information-system",
      title: "Hospital Information System",
      category: "Enterprise / ERP",
      featured: true,
      thumbnail: "assets/images/projects/hism/cover.png",
      shortDescription: "A complete, customisable ERP for managing all hospital operations.",
      overview: "Hospital Information System (HIS) is a customisable, comprehensive and integrated system designed to manage all hospital operations.",
      role: "Java Programmer",
      duration: "2019 – 2022",
      client: "MySoft Limited",
      tech: ["Java", "Spring Boot", "Microservice", "Angular Framework", "Jasper Report"],                            // TODO: add stack
      features: [
        "Outpatient & inpatient management",
        "Pharmacy, pathology & radiology",
        "Accounting, HR/payroll & inventory",
        "Doctor & patient portals",
        "Lab machine, biometric & HL7/PACS integration",
        "Business intelligence"
      ],
      links: { live: "", details: "", source: "" },
      steps: [
        { title: "Patient Management",  image: "", description: "Outpatient and inpatient management, online appointments and secured messaging." },
        { title: "Clinical Services",   image: "", description: "Pharmacy, pathology, radiology, blood bank and dietary modules." },
        { title: "Back Office",         image: "", description: "Accounting, HR/payroll, inventory and feedback management." },
        { title: "Integrations & BI",   image: "", description: "Lab machine and biometric integration, HL7/integrated PACS, and business intelligence." }
      ]
    },
    {
      id: "myhealthbd",
      title: "MyHealthBD",
      category: "Healthcare",
      featured: true,
      thumbnail: "assets/images/projects/myhealthbd/home.jpg",
      shortDescription: "Virtual Hospital of Bangladesh: a cloud healthcare platform for appointments, e-prescriptions, patient records and telemedicine.",
      overview: "MyHealthBD is a one-stop healthcare platform for Bangladesh, built to give an enhanced healthcare ecosystem. It connects patients, doctors, hospitals and diagnostic centres. Most people live in rural and suburban areas while most hospitals and renowned doctors are in the cities, so MyHealthBD acts as a digital healthcare database and a bridge between them. Patients get electronic health records through the patient portal, book doctors online and use telemedicine. Doctors get a cloud practice-management system for appointments, e-prescriptions and patient records.",
      role: "Java Programmer",
      duration: "2019 – 2022",
      client: "MySoft Limited",
      tech: ["Java", "Spring Boot", "Angular Framework", "Jasper Report"],   
      features: [
        "Doctor appointment management",
        "E-prescription system",
        "Centralised patient record management",
        "Online appointments at partner hospitals & diagnostic centres",
        "Telemedicine (video consultation) & teleradiology",
        "Patient portal with electronic health records",
        "Ambulance service & home sample collection",
        "Online payment"
      ],
      links: { live: "https://myhealthbd.com", details: "", source: "" },
      steps: [
        { title: "One-Stop Healthcare Platform", image: "assets/images/projects/myhealthbd/home.jpg",           description: "A cloud-based platform where doctors run their practice and patients reach doctors, hospitals and diagnostic services online." },
        { title: "E-Prescription & OPD",         image: "assets/images/projects/myhealthbd/e-prescription.jpg", description: "Doctors work through the OPD queue and record vitals, chief complaints, history, examinations and diagnoses. They write the Rx with dose and duration, view past consultations, and start a video consultation in one click." },
        { title: "Hospitals & Diagnostic Centres", image: "assets/images/projects/myhealthbd/hospitals.jpg",    description: "Patients choose from partner hospitals and diagnostic centres, such as Lubana General Hospital, Comfort Diagnostic Center and LABAID, and book a doctor's appointment online." },
        { title: "Virtual Hospital Ecosystem",   image: "assets/images/projects/myhealthbd/about.jpg",          description: "A digital healthcare database. The patient portal holds electronic health records, alongside telemedicine, teleradiology, ambulance service and home sample collection, connecting rural patients with city doctors." }
      ]
    },
    {
      id: "ctrends-ebs",
      title: "CTrends EBS",
      category: "Enterprise / ERP",
      featured: true,
      thumbnail: "assets/images/projects/ctrends-ebs/cover.jpg",
      shortDescription: "CTrends Enterprise Business Solution, an ERP product of CTrends Software & Services Ltd.",
      overview: "I worked as a programmer on CTrends EBS, the ERP product of CTrends Software and Services Ltd. My work covered requirement analysis, UI/UX mock-ups, back-end programming and database scripting.",
      role: "Java Programmer",
      duration: "2017 – 2019",
      client: "CTrends Software & Services Ltd.",
      tech: ["Java", "Oracle"],                  // TODO: verify
      features: [
        "ERP modules for enterprise business",
        "Client-driven requirements & prototypes",
        "Modern UI with database-backed back-end"
      ],
      links: { live: "https://www.ctrends-software.com/products", details: "", source: "" },
      steps: []
    },
    {
      id: "tomcat-deployment-manager",
      title: "Tomcat Deployment Manager",
      category: "DevOps",
      featured: true,
      thumbnail: "assets/images/projects/tdm/cover.jpg",
      shortDescription: "A web app that builds Java WAR releases from Git and deploys them to many Tomcat servers, with preflight checks, backups, health verification and rollback.",
      overview: "Copying WAR files to servers by hand is slow, and mistakes are hard to undo. Tomcat Deployment Manager replaces that with a guided, recorded process for Linux hosts and Apache Tomcat, with no Jenkins, Docker or Kubernetes needed on the target servers. Releases can be uploaded or built straight from a Git repository with Maven or Gradle. Before a deployment it checks every target, backs up the running version, verifies the uploaded file by checksum, and confirms that the application is healthy before calling it a success. If the connection drops midway, the result is marked unknown for an administrator to inspect, never guessed or retried blindly. More than 300 automated tests cover builds, deployments and rollbacks against a real PostgreSQL database and an embedded SSH server. Server names, addresses and users in the screenshots have been replaced.",
      role: "Sole developer",
      duration: "2026",
      client: "",
      tech: ["Java 21", "Spring Boot 4", "Spring Security", "PostgreSQL", "Thymeleaf", "Spring Data JPA", "Flyway", "Apache MINA SSHD", "Bootstrap 5", "Git", "Maven / Gradle", "Testcontainers"],
      features: [
        "Deploys over SSH/SFTP or the Tomcat Manager interface, chosen per instance",
        "Builds releases from Git: detects Maven or Gradle and the JDK, installs a missing JDK, and picks the WAR in multi-module projects",
        "Release library with SHA-256 checksums, automatic version numbers and Java / Servlet API detection",
        "Preflight checks with blockers and warnings before anything changes",
        "Guided wizard or one-page quick deployment, one-at-a-time or in parallel, starting no new target after a failure",
        "Finds the Tomcat instances on a server by reading it over SFTP, and copies an instance's settings to add a new one",
        "Per-instance restart options: hot deployment, file replacement only, systemd service or Tomcat scripts",
        "Automatic backup, checksum-verified upload and atomic file replacement",
        "Health check after each deployment, and guided rollback to a restore point",
        "Teams and four roles, from super user to read-only viewer",
        "Append-only audit log, in-app notifications and optional email",
        "Server credentials encrypted with AES-256-GCM, and SSH host keys pinned"
      ],
      links: { live: "", details: "", source: "https://github.com/isheikh03/tomcat-deployment-manager" },
      steps: [
        { title: "Dashboard", image: "assets/images/projects/tdm/cover.jpg", description: "Hosts, Tomcat instances, releases and storage at a glance, with recent deployments and anything that needs attention." },
        { title: "Linux Hosts & Tomcat Instances", image: "assets/images/projects/tdm/hosts.jpg", description: "Register each server once with its SSH login, by password or private key, and pin its host key. Each Tomcat instance on it then gets its own environment, deployment method and WAR filename." },
        { title: "Release Library", image: "assets/images/projects/tdm/releases.jpg", description: "Releases come from an upload or a build from Git, and the library shows which. Each WAR is stored once, with its version and SHA-256 checksum. The app inspects the file to find the Java version and Servlet API it needs, and checks them against the target instances." },
        { title: "Deployment Wizard", image: "assets/images/projects/tdm/wizard.jpg", description: "Choose the release, environment, targets and strategy, then review an exact preview. Nothing changes on any server until that preview is confirmed, and Production needs an extra typed confirmation." },
        { title: "Track Every Target", image: "assets/images/projects/tdm/deployment.jpg", description: "Each target moves through backup, upload, deploy and health check. Here one release went to three production instances, one at a time. Work runs on the server, so the browser can be closed." },
        { title: "Step-by-Step Log", image: "assets/images/projects/tdm/log.jpg", description: "The log records each step: the backup, the upload to a temporary file, the checksum match, the atomic swap and the health checks. A target succeeds only after consecutive healthy responses." },
        { title: "Backups & Rollback", image: "assets/images/projects/tdm/backups.jpg", description: "The running WAR is saved before it is replaced. A rollback checks the restore point's integrity first, restores it, and then verifies that the application is healthy again." },
        { title: "Health Monitoring", image: "assets/images/projects/tdm/health.jpg", description: "See the health of every application in one place, with the last check, last success and number of failures. Checks can run on a schedule or on demand." },
        { title: "Teams, Roles & Audit", image: "assets/images/projects/tdm/users.jpg", description: "Teams own their hosts and applications, and operators and viewers see only the instances granted to them. Sign-ins, changes and deployments go to an audit log that the database protects from edits and deletion." }
      ]
    },
    {
      id: "univpn",
      title: "UniVPN",
      category: "Desktop App",
      featured: true,
      thumbnail: "assets/images/projects/univpn/cover.jpg",
      shortDescription: "One desktop app for all your VPNs: OpenVPN, WireGuard, IKEv2, FortiGate, AnyConnect, SSH tunnels and more. For Linux, with early versions for Windows and macOS.",
      overview: "People who work with several offices or clients often need a different VPN program for each one. UniVPN keeps all of these connections in one place and switches between them with one click. It doesn't invent its own encryption: it drives proven VPN programs and the operating system, and shows Connected only after they confirm it. Passwords and keys stay in the system's own credential store, and the app itself runs without administrator rights. Linux is the complete version, with packages tested on eight distributions. Windows is an early version, and macOS a first one with fewer VPN types. The code is split into modules, so each system and VPN type has its own part, backed by a suite of more than 300 automated tests. Installers for all three systems are on GitHub. The screenshots show example data.",
      role: "Sole developer",
      duration: "2026",
      client: "Personal project",
      tech: ["Kotlin", "Compose Multiplatform", "Java 25", "Coroutines", "Material 3", "Koin", "SQLite", "Flyway", "NetworkManager / D-Bus", "Gradle", "JUnit", "Docker"],
      features: [
        "OpenVPN, WireGuard, IKEv2, IPsec, L2TP, SSTP, Cisco AnyConnect and Fortinet SSL VPN on Linux",
        "SSH tunnels, SOCKS5, HTTP and HTTPS proxies, and Shadowsocks",
        "Import of .ovpn and WireGuard .conf files",
        "Search, favorites and groups, and switching between VPNs with one click",
        "Export and import of selected profiles, encrypted with a password you choose",
        "Kill switch on Linux that holds even if the app crashes, for every VPN type except SSTP",
        "Split tunneling by network, own DNS servers and IPv6 blocking for each profile",
        "Passwords and keys in the system's credential store, never in the database",
        "Built-in setup guides for Sophos, FortiClient, Cisco, AWS, pfSense and others",
        "Diagnostics, live traffic counters and a history with the steps of each connection",
        "Packages for Linux (.deb, .rpm, AppImage), Windows (.exe, .msi) and macOS, with Java included",
        "Light and dark themes, tray icon and notifications"
      ],
      links: { live: "", details: "", source: "https://github.com/isheikh03/UniVPN" },
      steps: [
        { title: "Dashboard", image: "assets/images/projects/univpn/cover.jpg", description: "One large button connects or disconnects. Next to it are all saved VPNs, and Switch moves to another one in a single click. The page also shows whether internet traffic really goes through the VPN, and how much was transferred." },
        { title: "VPN Profiles", image: "assets/images/projects/univpn/profiles.jpg", description: "Every connection is a profile, whatever its type. Search them, mark favorites, sort them into groups, or duplicate one as a starting point. Each profile has its own choices for traffic, IPv6 and what happens if the VPN drops." },
        { title: "Setup Guides", image: "assets/images/projects/univpn/guide.jpg", description: "Users rarely know which VPN type they have, so the guide starts with what they were given: a file, a FortiClient instruction or a shared key. It then leads to the right steps." },
        { title: "Step by Step, with an Example", image: "assets/images/projects/univpn/forticlient.jpg", description: "Each guide lists what you need, then the steps, then an example with every field filled in. A button opens the form for that VPN type." },
        { title: "Move to Another Computer", image: "assets/images/projects/univpn/export.jpg", description: "Export all or selected profiles to one file. If passwords and keys go along, the file is encrypted with a password you choose, and only that password opens it." },
        { title: "Diagnostics", image: "assets/images/projects/univpn/diagnostics.jpg", description: "Checks what the system has and what is missing for each VPN type, and shows which way internet traffic takes. The report can be copied for support." },
        { title: "Dark Mode", image: "assets/images/projects/univpn/dark.jpg", description: "The whole app has a light and a dark theme, and can follow the setting of the system." }
      ]
    },
    {
      id: "opendesk",
      title: "OpenDesk",
      category: "Desktop App",
      featured: true,
      thumbnail: "assets/images/projects/opendesk/overview.jpg",
      shortDescription: "See and control another computer on your own network, with chat and file copying built in. For Linux and Windows, with no server, account or internet connection.",
      overview: "OpenDesk is a remote desktop app in the style of AnyDesk, made for computers on the same network. You type the ID and passcode shown on the other computer, its owner presses Accept, and you see its screen and use its mouse and keyboard. The two computers talk directly to each other, so nothing passes through a server. The passcode itself is never sent, everything is encrypted, and nothing is shared before the owner accepts. The owner also chooses whether to allow control, copy and paste, and access to files. OpenDesk is written in Rust, with separate screen capture and input code for Wayland, X11 and Windows behind common interfaces, and more than 300 automated tests. The project also has command-line tools that stream over WebRTC. The screenshots show example data.",
      role: "Sole developer",
      duration: "2026",
      client: "Personal project",
      tech: ["Rust", "egui", "wgpu", "winit", "H.264 (OpenH264)", "PipeWire", "Wayland / X11", "Windows DXGI", "WebRTC", "SPAKE2", "ChaCha20-Poly1305", "Tokio"],
      features: [
        "Live screen with mouse and keyboard control, between Linux and Windows in either direction",
        "Connection by ID and passcode, with no IP addresses to look up",
        "Accept prompt on the shared computer, which declines by itself after 60 seconds",
        "Separate choices for control, copy and paste, and file access",
        "Encrypted sessions, with a passcode that is never sent and changes after every session",
        "Growing pauses after repeated wrong passcodes",
        "File manager with both computers' folders side by side, and drag and drop",
        "File copies that never replace an existing file",
        "Text chat that isn't saved anywhere",
        "Shared clipboard for text",
        "Recent connections with names of your choice",
        "Packaged as a .deb for Linux and a single .exe for Windows that needs no installation"
      ],
      links: { live: "", details: "", source: "https://github.com/isheikh03/OpenDesk" },
      steps: [
        { title: "Control Another Computer", image: "assets/images/projects/opendesk/cover.jpg", description: "The other computer's screen fills the window, and your mouse and keyboard work on it. The toolbar shows that the session is encrypted and how long it has lasted, and has chat, files and full screen." },
        { title: "ID & Passcode", image: "assets/images/projects/opendesk/home.jpg", description: "Each computer shows its own ID and passcode on the left. To connect, enter the ones from the other computer on the right. The ID stays the same, and the passcode changes after every session. Computers you connected to before are listed below." },
        { title: "The Owner Decides", image: "assets/images/projects/opendesk/accept.jpg", description: "Even with the right passcode, nothing is shared until someone at the computer presses Accept. They can allow viewing only, or turn off copy and paste or file access." },
        { title: "Chat During a Session", image: "assets/images/projects/opendesk/chat.jpg", description: "Both people can write to each other next to the shared screen. While you type a message, your keys stay on your computer. The conversation ends with the session and isn't saved." },
        { title: "Copy Files Both Ways", image: "assets/images/projects/opendesk/files.jpg", description: "The folders of both computers appear side by side. Select files or whole folders and copy them with the button or by dragging. Each copy shows its progress on one line and can be cancelled, and existing files are never replaced." },
        { title: "On the Shared Computer", image: "assets/images/projects/opendesk/sharing.jpg", description: "A red bar says who is connected and what they can do, with a Disconnect button. Files sent to this computer wait until someone here saves or declines them." }
      ]
    },
    {
      id: "bongsho-kotha",
      title: "BongshoKotha (বংশকথা)",
      category: "Web App",
      featured: true,
      thumbnail: "assets/images/projects/bongsho-kotha/cover.jpg",
      shortDescription: "A bilingual family-history app: family trees, biographies, oral histories and heirlooms, kept by the whole family and linked across marriages.",
      overview: "BongshoKotha lets any family keep its history across generations. Each family has its own private archive, and relatives look after their own branches. When two families are joined by marriage, their archives connect through one shared profile instead of two copies. The app runs without a custom server: every workflow, from claiming a profile to merging duplicates, is a single batched write from the browser, checked by Firestore security rules. More than 100 automated checks run the real app code against those rules, including attempts to break in. The screenshots show fictional sample families.",
      role: "",                                  // TODO: e.g. "Designer & Developer"
      duration: "2026",
      client: "Personal project",
      tech: ["React", "TypeScript", "Tailwind CSS", "Firebase Auth", "Cloud Firestore", "Firestore Security Rules", "Firebase Hosting", "Leaflet", "PWA", "Vite"],
      features: [
        "Family tree in three views: three generations, all ancestors, all descendants",
        "Automatic generation numbers along the father's line",
        "Printable tree posters from A4 to A2",
        "How are we related? Relationship words in Bangla and English (চাচা, ফুপু, খালা, মামা…)",
        "Family calendar of birthdays, anniversaries and remembrance days, with Bangla and Hijri dates",
        "Family timeline beside Bangladesh's history, a map of birthplaces and moves, and family facts",
        "Duplicate detection across Bangla and English spellings",
        "Family archives linked by marriage through shared profiles",
        "Branch ownership, one-time claim codes and invites",
        "Suggested changes with approve / decline, and an activity log",
        "Oral histories with voice recording, story prompts and an interview-an-elder guide",
        "GEDCOM import and export, and a JSON backup",
        "Read-only share links for relatives without an account",
        "Search by name, place, occupation or generation",
        "English & Bangla, light & dark themes, desktop & mobile",
        "Installable app (PWA) that opens offline"
      ],
      links: { live: "https://bongsho-kotha-bk.web.app", details: "", source: "" },
      steps: [
        { title: "Family Tree",            image: "assets/images/projects/bongsho-kotha/cover.jpg",       description: "See parents above, the selected person and spouse in the middle, and children below. Click anyone to move the view to them. Each photo carries a small gender badge, the purple line marks a spouse whose profile is shared with another family's archive, and a strip above the tree shows birthdays coming up this week." },
        { title: "Start an Archive",       image: "assets/images/projects/bongsho-kotha/landing.jpg",     description: "Sign up with Google or email and become the first person in your family's archive. If a relative has already added you, enter their claim code to take over your profile." },
        { title: "Add People Only Once",   image: "assets/images/projects/bongsho-kotha/add-person.jpg",  description: "While you type, the app looks for people already on record. Here a name typed in Bangla finds a possible match, ready to link. Matching also uses birth year, birthplace, shared relatives, and NID or birth registration number." },
        { title: "How Are We Related?",    image: "assets/images/projects/bongsho-kotha/relation.jpg",    description: "Pick any two people to see the relationship word families actually use, in English and Bangla, and the chain of links between them. Families can choose চাচা/ফুপু or কাকা/পিসি words." },
        { title: "Ancestors & Descendants", image: "assets/images/projects/bongsho-kotha/descendants.jpg", description: "Switch the tree to show everyone descended from one person, or all of someone's ancestors. Branches open and close, and any chart prints as a poster from A4 to A2." },
        { title: "Family Calendar",        image: "assets/images/projects/bongsho-kotha/calendar.jpg",    description: "Birthdays, wedding anniversaries and remembrance days for the year ahead, with each date also shown in the Bangla and Hijri calendars. Add them all to a phone calendar in one step." },
        { title: "Family Map",             image: "assets/images/projects/bongsho-kotha/map.jpg",         description: "Where the family was born, where they live now, and how they moved, drawn from the places on each profile. The Explore tab also has a family timeline beside Bangladesh's history, family facts and an activity feed." },
        { title: "Stories & Oral Histories", image: "assets/images/projects/bongsho-kotha/stories.jpg",   description: "A timeline of oral histories, documents, milestones and heirlooms, each linked to the people it is about. The app suggests elders to interview and questions to ask, and records their voice in the browser." },
        { title: "Approvals & Duplicates", image: "assets/images/projects/bongsho-kotha/approvals.jpg",   description: "Relatives can suggest changes to profiles they don't manage. The owner compares current and proposed values, then approves or declines. Admins can merge duplicate profiles." },
        { title: "Share a Read-Only Link", image: "assets/images/projects/bongsho-kotha/share.jpg",       description: "Admins can send relatives without an account a link to view the tree. ID numbers, contacts, photos and stories are never included, and living people show only their names unless the admin chooses otherwise." },
        { title: "Bangla & Dark Mode",     image: "assets/images/projects/bongsho-kotha/bangla-dark.jpg", description: "The whole interface switches between English and Bangla, including digits and dates, with light and dark themes." },
        { title: "On the Phone",           image: "assets/images/projects/bongsho-kotha/mobile.jpg",      description: "The tree, calendar and stories adapt to small screens, so relatives can add to the archive from anywhere. Members can install it on their home screen like any other app." }
      ]
    },
    {
      id: "wallet-history",
      title: "Wallet-History",
      category: "Web App",
      featured: true,
      thumbnail: "assets/images/projects/wallet-history/cover.jpg",
      shortDescription: "An offline-first personal accounting app for income, expenses, payables and receivables, in English and Bangla, installable as a PWA.",
      overview: "Wallet-History keeps everyday money records in one place. Users log credit and debit transactions under their own record types, then see the balance, charts and a day-by-day list for any period. Money owed and money lent are tracked per person, with every part payment kept in a history. It also has to-do lists, birthday reminders, and a book of cards and accounts. The app keeps working without a connection: new records appear at once and sync when the device is back online. The screenshots show a demo account with fictional data.",
      role: "",                                  // TODO: e.g. "Designer & Developer"
      duration: "",
      client: "Personal project",
      tech: ["React", "Material UI", "Firebase Auth", "Cloud Firestore", "i18next", "PWA", "Vite"],
      features: [
        "Dashboard with credit, debit, balance, payable and receivable totals",
        "Charts for credit vs debit, spending by record type and trend over time",
        "Views for this month, last month, this year or a custom date range",
        "Payables and receivables with part payments, history and progress",
        "Custom record types (Groceries, Transport, Salary…)",
        "Offline entry with automatic sync and a live sync status",
        "To-do lists and birthday reminders with countdowns",
        "Card holder, and bank / mobile-banking account book",
        "English & Bangla, ৳ or $ display, light & dark themes",
        "Installable PWA for mobile and desktop"
      ],
      links: { live: "https://wallet-history-a2z.web.app/login", details: "", source: "" },
      steps: [
        { title: "Create an Account", image: "assets/images/projects/wallet-history/register.jpg", description: "Sign up with an email and password and go straight to the dashboard. Records are stored under each user's own account." },
        { title: "Dashboard", image: "assets/images/projects/wallet-history/dashboard.jpg", description: "See credit, debit and balance for the chosen period, plus what is still payable and receivable. Switch between this month, last month, this year or a custom date range." },
        { title: "Spending Charts", image: "assets/images/projects/wallet-history/charts.jpg", description: "A breakdown by record type shows where the money went, with the amount and share of each. Below it, a trend chart compares credit and debit day by day." },
        { title: "Add a Transaction", image: "assets/images/projects/wallet-history/add-transaction.jpg", description: "Tap + and choose credit or debit, then enter the amount, date, record type and an optional note. A missing record type can be added from the same form." },
        { title: "Daily Transactions", image: "assets/images/projects/wallet-history/transactions.jpg", description: "Switch from charts to a list grouped by day. Each day shows its credit, debit and net result, and expands to show the individual records." },
        { title: "Payable & Receivable", image: "assets/images/projects/wallet-history/payable.jpg", description: "Track what you owe and what you are owed, person by person. Record part payments as they happen; the remaining balance, history and overall progress update automatically." },
        { title: "Birthdays & To-Do", image: "assets/images/projects/wallet-history/organiser.jpg", description: "Birthdays are sorted by the days left, with age and relationship, and a reminder appears on the day. To-do lists show open tasks first and keep completed ones folded away." },
        { title: "Cards & Accounts", image: "assets/images/projects/wallet-history/cards-accounts.jpg", description: "Keep card and account details to hand. Card numbers are masked on screen until revealed, and bank account details can be copied or shared in one tap." },
        { title: "Works Offline", image: "assets/images/projects/wallet-history/offline.jpg", description: "The badge at the top shows the connection state. The bus fare here was added with no connection: it appeared in the totals at once, then synced when the connection returned." },
        { title: "Bangla & Dark Mode", image: "assets/images/projects/wallet-history/bangla-dark.jpg", description: "Settings switch the language between English and Bangla, the theme between system, light and dark, and the currency symbol between ৳ and $. The layout adapts to desktop and phone." }
      ]
    },
    {
      id: "alumni-portal",
      title: "Alumni Portal",
      category: "Web App",
      featured: true,
      thumbnail: "assets/images/projects/alumni-portal/cover.jpg",
      shortDescription: "An alumni registration and payment portal for North Kotalipara Ram Mohon High School (est. 1927).",
      overview: "A portal for the school's alumni association. Former students register, pay the registration fee for themselves and their guests by bank, bKash, Nagad or Rocket, share batch events, and browse the alumni album. Admins track registrations and payments from a dashboard.",
      role: "",                                  // TODO
      duration: "",
      client: "UKRM High School Alumni Association",
      tech: ["React", "Firebase Auth", "Cloud Firestore", "Cloudinary", "Cloudflare Workers", "jsPDF", "PWA", "Vite"],
      features: [
        "Alumni registration with guest count",
        "Pay now or pay later: bank / bKash / Nagad / Rocket with TrxID & slip upload",
        "Automatic fee calculation (self + guests)",
        "Batch events feed",
        "Registered alumni album",
        "Registration & payment dashboard",
        "Real-time notifications",
        "Role-based access (user / admin / super admin)",
        "Installable PWA"
      ],
      links: { live: "https://alumni-app.gsms2k23.workers.dev/", details: "", source: "" },
      steps: [
        { title: "Register",          image: "assets/images/projects/alumni-portal/registration.jpg", description: "Alumni register with their phone number, which is also their first password. They add their name, gender, blood group, T-shirt size, SSC batch (1927 onwards) and a profile photo. A video guide and an Install App button are built in." },
        { title: "Pay the Fee",       image: "assets/images/projects/alumni-portal/payment.jpg",      description: "Choose Pay Now or Pay Later. The payable amount updates automatically with the number of guests. Pay by bank, bKash, Nagad or Rocket, then enter the account number and TrxID and upload the payment slip." },
        { title: "Sign In",           image: "assets/images/projects/alumni-portal/login.jpg",        description: "Registered alumni sign in with their phone number and password to reach the portal." },
        { title: "Events",            image: "", description: "Share and discover what your batch is up to." },
        { title: "Alumni Album",      image: "", description: "Browse every registered alumnus in one album." },
        { title: "Admin Dashboard",   image: "", description: "Admins see a registration and payment overview at a glance, and manage users by role." }
      ]
    },
    {
      id: "madrasa-fees",
      title: "Madrasa Fees",
      category: "Web App",
      featured: false,
      thumbnail: "assets/images/projects/madrasa-fees/cover.png",
      shortDescription: "A madrasa student management system for admission, attendance, fees and reporting.",
      overview: "An online platform for managing madrasa activities, such as online admission, student attendance, student fees, email notifications and reporting.",
      role: "",                                  // TODO
      duration: "",
      client: "",
      tech: [],                                  // TODO
      features: [
        "Online admission management",
        "Student attendance management",
        "Student fee management",
        "Email notifications & reporting"
      ],
      links: { live: "https://madrasafees.com", details: "", source: "" },
      steps: [
        { title: "Online Admission", image: "", description: "Students apply online and administrators manage admissions in one place." },
        { title: "Attendance",       image: "", description: "Daily student attendance tracking." },
        { title: "Fee Management",   image: "", description: "Collect and track student fees, and send email notifications." },
        { title: "Reporting",        image: "", description: "Reports on admissions, attendance and fee collection." }
      ]
    },
    {
      id: "io-chat",
      title: "IO Chat",
      category: "Web App",
      featured: false,
      thumbnail: "assets/images/projects/io-chat/cover.png",
      shortDescription: "A social chat application to connect with friends and family.",
      overview: "Three friends and I built a chat application called IO Chat. It uses Firebase Firestore and Node.js, is styled with Bootstrap 4, and runs on GitHub Pages.",
      role: "Co-creator (team of 3)",
      duration: "",
      client: "Personal project",
      tech: ["Firebase Firestore", "Node.js", "Bootstrap 4", "JavaScript"],
      features: [
        "Real-time messaging with Firestore",
        "Hosted on GitHub Pages"
      ],
      links: { live: "https://isheikh03.github.io/gossiping_web", details: "", source: "https://github.com/isheikh03/gossiping_web" },
      steps: []
    },
    {
      id: "advertisement-system",
      title: "Advertisement System",
      category: "Web App",
      featured: false,
      thumbnail: "assets/images/projects/advertisement-system/cover.svg",   // TODO: screenshot
      shortDescription: "An online advertisement web application built with Java and Spring.",
      overview: "An online advertisement web application, built as a course group project with Java, the Spring Framework, Hibernate, MySQL and other web technologies.",
      role: "Course group project",
      duration: "",
      client: "",
      tech: ["Java", "Spring", "Hibernate", "MySQL"],
      features: [],
      links: { live: "", details: "", source: "https://github.com/isheikh03/Advertisement_System" },
      steps: []
    }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "Master in Information Technology",
      institution: "Institute of Information Technology, Jahangirnagar University",
      start: "2020",
      end: "2022",
      details: ""
    },
    {
      degree: "Postgraduate Diploma in Enterprise Systems Analysis & Design (J2EE)",
      institution: "The Computers Limited, IDB-BISEW IT Scholarship Project",
      start: "2016",
      end: "2017",
      details: ""
    },
    {
      degree: "B.Sc. (Honours) in Chemistry",
      institution: "Govt. Titumir College, Dhaka",
      start: "2009",
      end: "2013",
      details: ""
    }
  ],

  /* ---------- Certifications ---------- */
  /* { name, issuer, year, credentialId, url, stars, note }
     url   -> adds a "Verify" link
     stars -> shows a star rating (e.g. HackerRank badge level, out of 5)
     note  -> small extra line (e.g. "21 challenges solved") */
  certifications: [
    { name: "Mastering DevOps: From Fundamentals to Advanced Practices", issuer: "Ostad", year: "", credentialId: "C40507", url: "https://ostad.app/share/certificate/c40507-ibrahim-sheikh" },   // TODO: add year
    { name: "Oracle Certified Professional, Java SE 6 Programmer", issuer: "Oracle University", year: "2017", credentialId: "OC1713195", url: "https://www.credly.com/badges/ce9f6d09-6be1-438a-b2b8-1185343aced5/public_url" },
    { name: "Java Badge", issuer: "HackerRank", year: "", stars: 4, note: "21 Java challenges solved", url: "https://www.hackerrank.com/profile/isheikh03" },
    { name: "Mobile Application Development – Android", issuer: "BASIS Institute of Technology & Management (BITM)", year: "2018", credentialId: "13/MAD/DHK-49/0183", url: "assets/images/projects/certificate/mad-android-bitm.png" }   // parents' names covered; original kept out of git
  ],

  /* ---------- Testimonials ---------- */
  testimonials: [],   // TODO: add e.g. LinkedIn recommendations { name, role, photo, quote }

  /* ---------- Contact ---------- */
  contact: {
    heading: "Let's work together",
    text: "I'm available for work and open to any ideas for collaboration. Send me a message and I'll get back to you.",
    formEndpoint: ""   // optional, e.g. https://formspree.io/f/xxxx
  },

  /* ---------- Footer ---------- */
  footer: {
    text: "© {year} Ibrahim Sheikh. All rights reserved."
  }
};
