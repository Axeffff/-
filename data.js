const siteData = {
  ar: {
    nav: {
      logo: "الدار الليبية",
      logoSub: "للاستشارات الهندسية والعمارة",
      projects: "المشاريع",
      about: "عن الدار",
      methodology: "منهجية العمل",
      services: "الخدمات",
      insights: "رؤى وأفكار",
      contact: "اتصل بنا"
    },
    hero: {
      title: "بيت الخبرة الوطنية لأكثر من أربعين عاماً",
      subtitle: "نحوّل الرؤى إلى مشاريع معمارية وهندسية تصنع أثراً مستداماً.",
      cta: "استكشف المشاريع",
      slides: [
        {
          image: "assets/hero_1.png",
          title: "المباني الحكومية السيادية",
          description: "عمارة تجسد هوية الدولة وهيبتها برؤية معاصرة."
        },
        {
          image: "assets/hero_2.png",
          title: "المجمعات التجارية الإدارية",
          description: "مساحات عمل مرنة تعزز الابتكار والتكامل الحضري."
        },
        {
          image: "assets/hero_3.png",
          title: "مشاريع إحياء التراث الوطني",
          description: "جسر يربط أصالة الماضي الليبي بآفاق المستقبل المستدام."
        }
      ]
    },
    whyAldar: {
      title: "لماذا الدار الليبية",
      subtitle: "نصمم للمستقبل بروح الأصالة والمعايير العالمية",
      cards: [
        {
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
          title: "خبرة وطنية راسخة",
          description: "أربعة عقود من القيادة في تشكيل المشهد المعماري والهندسي في ليبيا، وفهم عميق للبيئة المحلية."
        },
        {
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>`,
          title: "تصميم مستدام",
          description: "نلتزم بدمج حلول الطاقة المتجددة والمواد المحلية لتقليل الأثر البيئي وتعزيز كفاءة المباني."
        },
        {
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1v12z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
          title: "حلول متكاملة",
          description: "من التخطيط العمراني الأولي والتصميم المعماري إلى الهندسة الدقيقة والإشراف الكامل على التنفيذ."
        },
        {
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
          title: "شراكات استراتيجية",
          description: "علاقات وطيدة وموثوقة مع مؤسسات الدولة والقطاع الخاص لبناء مشاريع تخدم الأجيال القادمة."
        }
      ]
    },
    aboutPage: {
      legacyTitle: "إرثنا وتاريخنا",
      legacySubtitle: "مسيرتنا عبر الزمن في صياغة الفراغات وبناء الأثر",
      founderTitle: "مؤسس الدار",
      founderSub: "فلسفة معمارية وطنية برؤية عالمية",
      founderBio: "تأسست الدار الليبية على يد المهندس المعماري رائد العمارة الوطنية، الذي كرس حياته المهنية لدمج الهوية الثقافية الليبية بالتقنيات الهندسية الحديثة. نؤمن بأن العمارة ليست مجرد جدران وأسقف، بل هي وعاء حضاري يضم تطلعات المجتمع ويحمي البيئة.\n\nإن سعينا الدائم نحو الكمال الهندسي جعل من الدار شريكاً استراتيجياً في أكبر المشاريع السيادية والتعليمية في المنطقة. نلتزم بأعلى معايير النزاهة المهنية والابتكار لنظل دائماً الرواد في هذا المجال.",
      philosophyTitle: "فلسفة التصميم",
      philosophySubtitle: "المبادئ التوجيهية التي تشكل فكرنا المعماري والهندسي",
      philosophyItems: [
        {
          title: "عمارة إنسانية المرتكز",
          desc: "نصمم الفراغات لتلبية الاحتياجات النفسية والجسدية للمستخدمين، وتوفير بيئة ملهمة ومريحة."
        },
        {
          title: "احترام السياق والبيئة",
          desc: "يتفاعل كل مشروع مع موقعه الجغرافي، وسياقه الثقافي والاجتماعي، ليكون جزءاً طبيعياً متكاملاً معه."
        },
        {
          title: "أصالة الهوية المعاصرة",
          desc: "نستوحي من العمارة التقليدية الليبية عناصرها الجمالية والوظيفية، ونعيد صياغتها بأسلوب حداثي مبسط."
        },
        {
          title: "الاستدامة والوعي البيئي",
          desc: "نوظف استراتيجيات التصميم البيئي السلبي والإيجابي، ونحترم الموارد لضمان مستقبل أفضل للأجيال القادمة."
        },
        {
          title: "الخلود والقيمة الزمنية",
          desc: "نتجنب الصيحات العابرة؛ نهدف إلى خلق عمارة تتحدى الزمن وتزداد جمالاً وقيمة مع مرور السنين."
        }
      ],
      teamTitle: "فريق القيادة",
      teamSubtitle: "نخبة من المهندسين والمستشارين يقودون مشاريعنا بشغف ودقة هائلة",
      team: [
        {
          name: "د. مصطفى الخراز",
          role: "الشريك الإداري والمستشار الهندسي الرئيسي",
          image: "assets/founder.png"
        },
        {
          name: "م. ياسمين بن حليم",
          role: "رئيسة قسم التصميم المعماري",
          image: "assets/project_res.png"
        },
        {
          name: "م. طارق الزوي",
          role: "مدير مشاريع البنية التحتية والتخطيط العمراني",
          image: "assets/project_1.png"
        }
      ]
    },
    projectsPage: {
      title: "محفظة المشاريع",
      subtitle: "روائع معمارية وهندسية تجسد التزامنا بالتميز",
      all: "الكل",
      filterLabel: "تصفية المشاريع",
      categories: {
        all: "الكل",
        government: "حكومي",
        commercial: "تجاري",
        educational: "تعليمي",
        healthcare: "رعاية صحية",
        hospitality: "ضيافة",
        residential: "سكني",
        urban: "تخطيط عمراني",
        interior: "تصميم داخلي"
      }
    },
    projectDetail: {
      location: "الموقع",
      year: "السنة",
      client: "العميل",
      sector: "القطاع",
      brief: "ملخص المشروع",
      challenge: "تحدي التصميم",
      solution: "الحل الهندسي",
      details: "تفاصيل البناء والتشييد",
      related: "مشاريع مشابهة",
      back: "العودة للمشاريع"
    },
    servicesPage: {
      title: "خدماتنا",
      subtitle: "حلول استشارية وهندسية متكاملة تغطي كافة مراحل المشروع",
      items: [
        {
          num: "01",
          title: "التصميم المعماري",
          desc: "ابتكار مفاهيم معمارية فريدة تجمع بين الجمال والوظيفة، مع التركيز على الاستدامة والخطوط البسيطة."
        },
        {
          num: "02",
          title: "التخطيط الرئيسي",
          desc: "تطوير مخططات استراتيجية للأراضي والمشاريع الكبيرة تضمن التوزيع الأمثل للفراغات والحركة الحضرية."
        },
        {
          num: "03",
          title: "التصميم الحضري",
          desc: "صياغة البيئات الخارجية والمساحات العامة لتوفير تجربة معيشية صحية ومتكاملة للمجتمعات الحضرية."
        },
        {
          num: "04",
          title: "التصميم الداخلي",
          desc: "تصميم الفراغات الداخلية بتفاصيل دقيقة، واختيار مواد تعكس الرقي وتوفر الراحة القصوى للمستخدمين."
        },
        {
          num: "05",
          title: "الاستشارات الهندسية",
          desc: "دراسات هندسية شاملة (إنشائية، كهروميكانيكية، بِنْية تحتية) لضمان متانة وأمان المنشآت وحسب المعايير العالمية."
        },
        {
          num: "06",
          title: "إدارة المشاريع",
          desc: "إدارة وتخطيط زمن وتكلفة وموارد المشروع منذ البداية لضمان التسليم في الوقت المحدد وضمن الميزانية المرصودة."
        },
        {
          num: "07",
          title: "الإشراف على التنفيذ",
          desc: "متابعة أعمال البناء في الموقع لضمان مطابقة التنفيذ للتصاميم والمواصفات القياسية المعتمدة بكل دقة."
        }
      ]
    },
    methodologyPage: {
      title: "منهجية العمل",
      subtitle: "مسار منضبط ومدروس لنقل الأفكار من مسودات الرسم إلى واقع ملموس",
      steps: [
        {
          num: "01",
          title: "الاستكشاف والفهم",
          desc: "نجلس مع العميل لنفهم رؤيته، متطلباته، وأهدافه الاستراتيجية والمالية والموقع المقترح للمشروع."
        },
        {
          num: "02",
          title: "البحث والدراسة",
          desc: "نقوم بتحليل السياق الجغرافي، والتاريخي، والبيئي، بالإضافة إلى دراسة التشريعات والأنظمة المعمارية."
        },
        {
          num: "03",
          title: "التصميم المبدئي",
          desc: "نصيغ الخطوط العريضة والأفكار الأولية للمشروع في رسومات هندسية ومجسمات ثلاثية الأبعاد أولية."
        },
        {
          num: "04",
          title: "تطوير التصميم",
          desc: "نقوم بدمج الأنظمة الهندسية (الإنشائية والميكانيكية والكهربائية) وتفصيل المخططات المعمارية بشكل متكامل."
        },
        {
          num: "05",
          title: "الوثائق والمخططات التنفيذية",
          desc: "إعداد مستندات الطرح، والمواصفات الفنية وجداول الكميات والتفاصيل الإنشائية اللازمة لبدء البناء الفعلي."
        },
        {
          num: "06",
          title: "دعم التشييد والإشراف",
          desc: "ندعم المقاولين في الموقع ونجيب على الاستفسارات الفنية ونشرف على جودة التنفيذ لضمان سلامة الرؤية التصميمية."
        }
      ]
    },
    insightsPage: {
      title: "رؤى وأفكار",
      subtitle: "نشارككم دراساتنا ومقالاتنا حول عمارة المستقبل والتنمية العمرانية في ليبيا",
      readMore: "اقرأ المزيد",
      items: [
        {
          id: 1,
          category: "أبحاث معمارية",
          title: "أصالة القوس في العمارة الليبية: تطور وظيفي وحضاري عبر التاريخ",
          date: "15 مايو 2026",
          image: "assets/hero_3.png",
          desc: "دراسة تحليلية في الهندسة المعمارية التقليدية وكيف يمكن استعارة هندسة القوس في واجهات المباني الإدارية الحديثة."
        },
        {
          id: 2,
          category: "أخبار الدار",
          title: "الدار الليبية تحوز جائزة التميز لتصميم المجمع التعليمي الوطني الجديد",
          date: "28 أبريل 2026",
          image: "assets/project_4.png",
          desc: "فوز مقترحنا المعماري لتصميم حرم مدرسي متكامل يعتمد كلياً على الطاقة الشمسية والتهوية الطبيعية المستدامة."
        },
        {
          id: 3,
          category: "مقالات علمية",
          title: "مستقبل المدن المستدامة في شمال أفريقيا: التحديات والفرص الهندسية",
          date: "10 مارس 2026",
          image: "assets/hero_1.png",
          desc: "كيف يمكن للتخطيط العمراني الذكي أن يسهم في تقليص استهلاك المياه والطاقة في ظل المناخ الصحراوي الجاف."
        }
      ]
    },
    contactPage: {
      title: "اتصل بنا",
      subtitle: "تواصل مع خبراء العمارة والهندسة لبدء مشروعك القادم",
      officeTitle: "المكتب الرئيسي",
      address: "شارع الظل، طريق الفلاح، طرابلس، ليبيا",
      phone: "الهاتف: 218210000000+",
      email: "البريد الإلكتروني: info@aldar.ly",
      hours: "أوقات العمل: الأحد - الخميس | 8:30 ص - 3:30 م",
      formTitle: "رسالة جديدة",
      namePlaceholder: "الاسم الكامل",
      emailPlaceholder: "البريد الإلكتروني",
      phonePlaceholder: "رقم الهاتف",
      companyPlaceholder: "الشركة / المؤسسة",
      messagePlaceholder: "تفاصيل مشروعك أو استفسارك...",
      submit: "إرسال الرسالة",
      sending: "جاري الإرسال...",
      success: "تم إرسال رسالتك بنجاح. سيتواصل فريقنا معك قريباً."
    }
  },
  en: {
    nav: {
      logo: "Aldar Al Libya",
      logoSub: "For Architecture & Engineering Consultancy",
      projects: "Projects",
      about: "About",
      methodology: "Methodology",
      services: "Services",
      insights: "Insights",
      contact: "Contact"
    },
    hero: {
      title: "National Expertise for Over Forty Years",
      subtitle: "We translate ambitious visions into sustainable architectural and engineering realities.",
      cta: "Explore Projects",
      slides: [
        {
          image: "assets/hero_1.png",
          title: "Sovereign Government Buildings",
          description: "Architecture representing state identity with a contemporary, prestigious vision."
        },
        {
          image: "assets/hero_2.png",
          title: "Commercial & Business Hubs",
          description: "Flexible work environments that foster innovation and architectural integration."
        },
        {
          image: "assets/hero_3.png",
          title: "Cultural Heritage Renovation",
          description: "Bridging the richness of Libyan history with sustainable futuristic designs."
        }
      ]
    },
    whyAldar: {
      title: "Why Aldar",
      subtitle: "Designing for the future with heritage and global engineering standards",
      cards: [
        {
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
          title: "Established National Expertise",
          description: "Four decades of leadership in shaping Libya's built environment, with deep context understanding."
        },
        {
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>`,
          title: "Sustainable Design First",
          description: "We merge renewable energy and local materials to minimize environmental impact and maximize efficiency."
        },
        {
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1v12z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
          title: "Integrated Engineering",
          description: "From master planning and conceptual design to high-precision engineering and site construction supervision."
        },
        {
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
          title: "Strategic Partnerships",
          description: "Trusted relations with governmental institutions and private developers to build lasting generational infrastructure."
        }
      ]
    },
    aboutPage: {
      legacyTitle: "Our Legacy",
      legacySubtitle: "Our journey through time crafting spaces and making an impact",
      founderTitle: "The Founder",
      founderSub: "National design philosophy with a global architectural perspective",
      founderBio: "Aldar Al Libya was founded by a pioneer of Libyan architectural practice, who dedicated his career to blending cultural identity with contemporary engineering. We believe architecture is not merely about walls and roofs, but a vessel for societal aspirations and environmental care.\n\nOur constant pursuit of engineering precision has made Aldar a key partner for massive sovereign and educational developments in the region. We hold ourselves to the highest standards of integrity and innovation.",
      philosophyTitle: "Design Philosophy",
      philosophySubtitle: "The core guidelines that shape our architectural thinking",
      philosophyItems: [
        {
          title: "Human-Centered Architecture",
          desc: "We shape environments around the psychological and physical comfort of users, creating inspiring spaces."
        },
        {
          title: "Context & Place",
          desc: "Every project responds to its geographical setting, landscape, and cultural history to feel natural and contextual."
        },
        {
          title: "Modern Identity",
          desc: "We abstract traditional Libyan architectural language, simplifying arches and geometries into elegant minimalist forms."
        },
        {
          title: "Sustainability & Future",
          desc: "Using passive cooling, local stones, and smart resources to guarantee longevity and low environmental footprint."
        },
        {
          title: "Timeless Quality",
          desc: "We avoid fleeting architectural trends, designing structures that age gracefully and retain value over decades."
        }
      ],
      teamTitle: "Leadership",
      teamSubtitle: "Distinguished architects and consultants leading projects with immense precision",
      team: [
        {
          name: "Dr. Mustafa Al-Kharraz",
          role: "Managing Partner & Principal Engineer",
          image: "assets/founder.png"
        },
        {
          name: "Eng. Yasmin Ben Halim",
          role: "Head of Architectural Design",
          image: "assets/project_res.png"
        },
        {
          name: "Eng. Tariq Al-Zawi",
          role: "Director of Infrastructure & Urban Planning",
          image: "assets/project_1.png"
        }
      ]
    },
    projectsPage: {
      title: "Portfolio",
      subtitle: "A curated selection of architectural and engineering masterpieces",
      all: "All",
      filterLabel: "Filter Projects",
      categories: {
        all: "All",
        government: "Government",
        commercial: "Commercial",
        educational: "Educational",
        healthcare: "Healthcare",
        hospitality: "Hospitality",
        residential: "Residential",
        urban: "Urban Planning",
        interior: "Interior Design"
      }
    },
    projectDetail: {
      location: "Location",
      year: "Year",
      client: "Client",
      sector: "Sector",
      brief: "Project Brief",
      challenge: "Design Challenge",
      solution: "Engineering Solution",
      details: "Construction Details",
      related: "Related Projects",
      back: "Back to Portfolio"
    },
    servicesPage: {
      title: "Services",
      subtitle: "Integrated consultancy and engineering solutions from concept to delivery",
      items: [
        {
          num: "01",
          title: "Architectural Design",
          desc: "Crafting unique concepts that blend functionality, aesthetics, and minimalist structural integrity."
        },
        {
          num: "02",
          title: "Master Planning",
          desc: "Developing large-scale plans for land use, maximizing spatial distribution and community flow."
        },
        {
          num: "03",
          title: "Urban Design",
          desc: "Shaping outdoor public spaces to enrich city life and establish continuous public connections."
        },
        {
          num: "04",
          title: "Interior Design",
          desc: "Creating sophisticated, detail-oriented indoor spaces using curated materials and custom detailing."
        },
        {
          num: "05",
          title: "Engineering Consultancy",
          desc: "Full structural, MEP, and civil engineering studies complying with global standards for maximum safety."
        },
        {
          num: "06",
          title: "Project Management",
          desc: "Controlling cost, time, and quality parameters from inception to commissioning for smooth delivery."
        },
        {
          num: "07",
          title: "Construction Supervision",
          desc: "On-site quality monitoring to guarantee alignment with structural blueprints and design details."
        }
      ]
    },
    methodologyPage: {
      title: "Methodology",
      subtitle: "A disciplined, step-by-step approach to translating sketches into physical icons",
      steps: [
        {
          num: "01",
          title: "Discovery & Briefing",
          desc: "We discuss vision, goals, financial targets, and location constraints in detail with the client."
        },
        {
          num: "02",
          title: "Research & Analysis",
          desc: "Analyzing geographic, environmental, historical context, and examining regulatory requirements."
        },
        {
          num: "03",
          title: "Concept Design",
          desc: "Drafting the project's layout guidelines, sketches, and preliminary 3D models."
        },
        {
          num: "04",
          title: "Design Development",
          desc: "Integrating structural, HVAC, plumbing, and electrical systems into detailed architecture."
        },
        {
          num: "05",
          title: "Execution Documentation",
          desc: "Compiling tender documents, precise blueprints, specifications, and bill of quantities for builders."
        },
        {
          num: "06",
          title: "Construction Support",
          desc: "Answering site queries, reviewing fabricator shop drawings, and providing quality oversight."
        }
      ]
    },
    insightsPage: {
      title: "Insights",
      subtitle: "Our latest articles, research notes, and architectural developments in Libya",
      readMore: "Read More",
      items: [
        {
          id: 1,
          category: "Research",
          title: "The Arch in Libyan Architecture: Historical Evolution and Contemporary Adaptations",
          date: "May 15, 2026",
          image: "assets/hero_3.png",
          desc: "An analytical study of traditional structural arches and their abstract application in modern civic facades."
        },
        {
          id: 2,
          category: "News",
          title: "Aldar Al Libya Wins Design Award for New National Eco-Educational Campus",
          date: "April 28, 2026",
          image: "assets/project_4.png",
          desc: "Our architectural proposal for a solar-powered school campus with passive cooling gets first-place recognition."
        },
        {
          id: 3,
          category: "Articles",
          title: "The Future of Sustainable Cities in North Africa: Challenges and Structural Opportunities",
          date: "March 10, 2026",
          image: "assets/hero_1.png",
          desc: "Exploring how integrated planning can optimize water preservation and energy expenditure in desert environments."
        }
      ]
    },
    contactPage: {
      title: "Contact",
      subtitle: "Get in touch with our architecture and engineering experts for your next project",
      officeTitle: "Head Office",
      address: "Al-Zill Street, Al-Falah Road, Tripoli, Libya",
      phone: "Phone: +218 21 000 0000",
      email: "Email: info@aldar.ly",
      hours: "Hours: Sunday - Thursday | 8:30 AM - 3:30 PM",
      formTitle: "New Inquiry",
      namePlaceholder: "Full Name",
      emailPlaceholder: "Email Address",
      phonePlaceholder: "Phone Number",
      companyPlaceholder: "Company / Institution",
      messagePlaceholder: "Tell us about your project or inquiry...",
      submit: "Send Message",
      sending: "Sending...",
      success: "Your message has been sent successfully. Our team will contact you shortly."
    }
  },
  
  // Projects Database
  projects: [
    {
      id: "sovereign-civic-palace",
      category: "government",
      images: ["assets/project_1.png", "assets/hero_2.png", "assets/hero_3.png"],
      ar: {
        title: "قصر العدالة والديوان الرئاسي",
        location: "طرابلس، ليبيا",
        client: "وزارة العدل والديوان الحكومي",
        year: "2024",
        sector: "مباني حكومية سيادية",
        brief: "تصميم مجمع حكومي متكامل يجمع بين الهيبة الوطنية والخطوط المعمارية الحديثة، ليعكس الشفافية والقوة المؤسسية.",
        challenge: "تكمن الصعوبة في دمج المتطلبات الأمنية المشددة داخل مجمع يبدو منفتحاً للجمهور، مع المحافظة على طابع العمارة الليبية العريقة.",
        solution: "استخدام ساحات مفتوحة تفصل بينها قواطع من الحجر المحلي الصلب، وإدخال قناطر عمودية عملاقة تشبه الأقواس التقليدية ولكن بقوالب خرسانية مبسطة.",
        details: "المساحة الإجمالية 45,000 متر مربع، هيكل خرساني مسبق الصنع مع تكسية بحجر جبل نفوسة المحلي والزجاج العازل للحرارة."
      },
      en: {
        title: "The Sovereign Palace of Justice",
        location: "Tripoli, Libya",
        client: "Ministry of Justice",
        year: "2024",
        sector: "Sovereign Government Buildings",
        brief: "Design of an integrated governmental complex blending civic prestige with modern lines to reflect institutional strength.",
        challenge: "Integrating high-security standards within a complex that visually welcomes the public, while maintaining architectural roots.",
        solution: "Utilized open plazas separated by solid local stone bulkheads and massive vertical arches cast in minimalist geometric concrete.",
        details: "Total area of 45,000 sqm, pre-cast concrete structure cladded with local Nafusa stone and high-performance insulated glazing."
      }
    },
    {
      id: "tripoli-financial-center",
      category: "commercial",
      images: ["assets/project_2.png", "assets/hero_1.png", "assets/project_res.png"],
      ar: {
        title: "مركز طرابلس المالي والإداري",
        location: "طرابلس، ليبيا",
        client: "المحفظة الاستثمارية الوطنية",
        year: "2023",
        sector: "مكاتب ومجمعات تجارية",
        brief: "أبراج تجارية وإدارية مستدامة تعيد تعريف الأفق العمراني للعاصمة، وتعتمد كلياً على تقنيات البناء الصديقة للبيئة.",
        challenge: "مقاومة درجات الحرارة المرتفعة مع الحفاظ على واجهات زجاجية واسعة توفر إضاءة طبيعية دون تحميل أنظمة التكييف حملاً إضافياً.",
        solution: "تطوير كاسرات شمس ذكية متحركة مستوحاة من المشربيات التقليدية، ومصنوعة من ألواح الألومنيوم المثقبة بتصميم هندسي دقيق.",
        details: "برجان بارتفاع 22 طابقاً، أنظمة تهوية طبيعية ذكية، وحائز على شهادة تقييم مباني خضراء إقليمية."
      },
      en: {
        title: "Tripoli Financial & Business Hub",
        location: "Tripoli, Libya",
        client: "National Investment Portfolio",
        year: "2023",
        sector: "Commercial Offices & Mixed-Use",
        brief: "Sustainable commercial and corporate towers redefining the capital's skyline, incorporating eco-friendly smart construction.",
        challenge: "Mitigating intense solar heat gain while utilizing expansive glass facades for natural day-lighting.",
        solution: "Designed custom automated kinetic louvers inspired by traditional Islamic mashrabiyas, made of perforated minimalist aluminum panels.",
        details: "Dual 22-story towers, smart natural ventilation, and regional green building certification."
      }
    },
    {
      id: "eco-educational-campus",
      category: "educational",
      images: ["assets/project_4.png", "assets/project_edu.png", "assets/hero_2.png"],
      ar: {
        title: "جامعة الغد: الحرم التعليمي الصديق للبيئة",
        location: "مصراتة، ليبيا",
        client: "وزارة التعليم العالي والبحث العلمي",
        year: "2025",
        sector: "صروح ومجمعات تعليمية",
        brief: "حرم جامعي حديث يمتد على مساحة شاسعة، صُمم ليكون واحة خضراء تشجع على التعلم التفاعلي والتبادل الفكري بين الطلاب.",
        challenge: "توفير ممرات مبردة طبيعياً بين كليات الجامعة المختلفة دون الاعتماد على التكييف الاصطناعي في الفراغات المفتوحة.",
        solution: "استغلال حركة الرياح السائدة عبر توجيه المباني، وتصميم فناءات داخلية مظللة تحتوي على برك مائية وأحواض نباتية تعمل على تلطيف الهواء.",
        details: "سعة الحرم 12,000 طالب، يضم قاعات ذكية، مكتبة مركزية ومختبرات علمية متقدمة بمواصفات أمان دولية."
      },
      en: {
        title: "Al-Ghad Eco-Educational Campus",
        location: "Misrata, Libya",
        client: "Ministry of Higher Education",
        year: "2025",
        sector: "Educational Facilities",
        brief: "A modern university campus spread over a vast site, designed as a green oasis promoting collaborative and interactional learning.",
        challenge: "Providing naturally cooled walkways between faculties without using mechanical cooling in open plazas.",
        solution: "Oriented buildings to harness prevailing wind currents, integrating shaded courtyards with water bodies and native plants to lower temperatures.",
        details: "12,000-student capacity, smart classrooms, a central library, and high-spec international science labs."
      }
    },
    {
      id: "benghazi-medical-city",
      category: "healthcare",
      images: ["assets/project_3.png", "assets/hero_1.png", "assets/project_edu.png"],
      ar: {
        title: "مجمع بنغازي الطبي الاستشاري",
        location: "بنغازي، ليبيا",
        client: "وزارة الصحة العامة",
        year: "2022",
        sector: "مستشفيات ورعاية صحية",
        brief: "مستشفى تخصصي متكامل مصمم وفقاً لأحدث المعايير الطبية العالمية لتقديم خدمات رعاية متقدمة في بيئة استشفائية مريحة.",
        challenge: "الجمع بين سهولة حركة الكادر الطبي وعربات الطوارئ وبين خصوصية المرضى وهدوء أجنحة الإقامة والاستشفاء.",
        solution: "تصميم أفقي منقسم إلى كتل وظيفية واضحة متصلة بممرات زجاجية علوية معلقة، مع إطلالات مباشرة على حدائق داخلية مهدئة.",
        details: "سعة 400 سرير، 12 غرفة عمليات رقمية متكاملة، وأنظمة تعقيم وتنقية هواء ميكانيكية متقدمة للغاية."
      },
      en: {
        title: "Benghazi Medical City & Research Center",
        location: "Benghazi, Libya",
        client: "Ministry of Public Health",
        year: "2022",
        sector: "Healthcare & Hospitals",
        brief: "An integrated specialized hospital designed according to global medical standards, offering advanced care in a healing environment.",
        challenge: "Balancing rapid medical flow and emergency access with patient privacy and absolute quietness in the recovery wings.",
        solution: "Adopted a horizontal design divided into clear functional blocks connected by elevated glass bridges, overlooking healing gardens.",
        details: "400-bed capacity, 12 digital operating rooms, and state-of-the-art mechanical air filtration systems."
      }
    },
    {
      id: "mediterranean-dunes-resort",
      category: "hospitality",
      images: ["assets/project_5.png", "assets/project_res.png", "assets/hero_3.png"],
      ar: {
        title: "منتجع كثبان البحر المتوسط الاستشفائي",
        location: "سوسة، ليبيا",
        client: "الشركة الليبية للاستثمار السياحي",
        year: "2024",
        sector: "فنادق وضيافة فاخرة",
        brief: "منتجع سياحي فاخر يندمج مع الطبيعة الساحلية، مصمم بخطوط معمارية ناعمة تحاكي انحناءات الكثبان الرملية المحيطة بالبحر.",
        challenge: "تأسيس بنية تحتية ومبانٍ فاخرة في منطقة ساحلية حساسة بيئياً دون إلحاق الضرر بالنظام الإيكولوجي المحلي أو الشواطئ الطبيعية.",
        solution: "رفع جزء من الوحدات السكنية على ركائز خرسانية نحيفة، واستخدام مواد طبيعية بالكامل مثل الأخشاب المعالجة والخرسانة الرملية المصبوبة في الموقع.",
        details: "يضم 80 فيلا شاطئية مستقلة، نادٍ صحي متكامل، ومحطة تصفية وتحلية مياه ذاتية تعمل بالطاقة الشمسية."
      },
      en: {
        title: "Mediterranean Dunes Eco-Resort",
        location: "Susa, Libya",
        client: "Libyan Tourism Investment Co.",
        year: "2024",
        sector: "Luxury Hospitality & Wellness",
        brief: "A luxury resort blending with the coastal landscape, utilizing soft architectural profiles matching the dunes.",
        challenge: "Establishing luxury villas on an ecologically sensitive coast without disrupting the native beach ecosystems.",
        solution: "Elevated residential units on slender columns and specified locally sourced materials, treated wood, and sand-aggregate concrete.",
        details: "80 standalone beachfront villas, a wellness spa, and an off-grid solar desalination plant."
      }
    },
    {
      id: "oasis-villas-residential",
      category: "residential",
      images: ["assets/project_res.png", "assets/hero_1.png", "assets/project_1.png"],
      ar: {
        title: "ضاحية الواحة: فلل سكنية فاخرة",
        location: "طرابلس، ليبيا",
        client: "شركة الدار العقارية الخاصة",
        year: "2025",
        sector: "سكني فاخر وفلل مستقلة",
        brief: "مجمع سكني مغلق يضم مجموعة من الفلل المعمارية الراقية التي تجسد مفهوم العمارة المستقلة والخصوصية المطلقة لعائلات العصر الحديث.",
        challenge: "تحقيق التوازن الصعب بين الخصوصية العائلية الكاملة (المطلوبة في المجتمع المحلي) وبين الرغبة في الانفتاح المعماري والزجاج الواسع.",
        solution: "تصميم الفلل حول فناءات داخلية واسعة بأسلوب البيوت العربية التقليدية، مما يسمح للواجهات الداخلية بالانفتاح بالكامل على مسابح خاصة بينما تظل الواجهات الخارجية صلبة.",
        details: "30 فيلا مستقلة بمساحات بناء تتراوح بين 500 و 800 متر مربع، مجهزة بأنظمة تحكم ذكية وصديقة للبيئة."
      },
      en: {
        title: "The Oasis: Luxury Residential Villas",
        location: "Tripoli, Libya",
        client: "Al-Dar Private Real Estate",
        year: "2025",
        sector: "Luxury Residential & Villas",
        brief: "A gated residential enclave of premium architectural villas, redefining privacy and contemporary family living.",
        challenge: "Achieving family privacy (highly valued locally) while incorporating open architectural spaces and wide glass walls.",
        solution: "Designed villas around central inner courtyards, enabling floor-to-ceiling glass facades facing private pools, while maintaining solid street-side walls.",
        details: "30 custom villas ranging from 500 to 800 sqm of built-up area, equipped with eco-friendly smart home networks."
      }
    }
  ],
  
  // Legacy Timeline Database
  timeline: [
    {
      year: "1984",
      image: "assets/project_1.png",
      ar: {
        story: "تأسيس الدار الليبية للاستشارات الهندسية في العاصمة طرابلس كأحد أول المكاتب الاستشارية الوطنية المتخصصة.",
        project: "المشروع الأول: التخطيط الهيكلي لبلدية طرابلس الكبرى."
      },
      en: {
        story: "Founding of Aldar Al Libya in Tripoli as one of the first national specialized engineering consultancy practices.",
        project: "First Milestone: Urban Master Plan for Greater Tripoli."
      }
    },
    {
      year: "1995",
      image: "assets/project_2.png",
      ar: {
        story: "توسيع نطاق الخدمات ليشمل التصميم المعماري المتكامل والمباني التعليمية الكبرى على مستوى المحافظات.",
        project: "المشروع البارز: المجمع التعليمي والمهني بمصراتة."
      },
      en: {
        story: "Expanding services to cover integrated architectural design and major educational complexes across regions.",
        project: "Featured Project: Misrata Vocational & Educational Complex."
      }
    },
    {
      year: "2008",
      image: "assets/project_3.png",
      ar: {
        story: "الفوز بالعديد من المشاريع السيادية الحكومية وتطوير البنية التحتية والمطارات الإقليمية.",
        project: "المشروع البارز: تصميم وتطوير صالة كبار الزوار بمطار طرابلس الدولي."
      },
      en: {
        story: "Winning multiple major governmental sovereign projects and regional infrastructure/airport schemes.",
        project: "Featured Project: VIP Terminal at Tripoli International Airport."
      }
    },
    {
      year: "2017",
      image: "assets/project_4.png",
      ar: {
        story: "إعادة هيكلة الدار وإدخال تقنيات النمذجة ثلاثية الأبعاد المتقدمة (BIM) والتصميم المستدام كعنصر أساسي.",
        project: "المشروع البارز: المركز الطبي التخصصي للأمراض الباطنية ببنغازي."
      },
      en: {
        story: "Restructuring of the firm, introducing advanced BIM technologies and declaring sustainable design as our core pillar.",
        project: "Featured Project: Benghazi Specialized Internal Medicine Clinic."
      }
    },
    {
      year: "2025",
      image: "assets/project_res.png",
      ar: {
        story: "إطلاق رؤية الدار الخمسينية الجديدة والتركيز الكامل على العمارة المستدامة، الذكية، وصفرية الانبعاثات الكربونية.",
        project: "المشروع المستقبلي: حرم جامعة الغد البيئية وحاضنة التقنيات المستدامة."
      },
      en: {
        story: "Launching Aldar's new 50-year vision, focusing fully on carbon-neutral, smart, and ecological architecture.",
        project: "Future Milestone: Al-Ghad Eco-University & Sustainable Technology Incubator."
      }
    }
  ]
};
