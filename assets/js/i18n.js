/* ==========================================================================
   FEECORE — International B2B Localization (English / 日本語 / 한국어)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "feecore_lang";
  const SUPPORTED = ["en", "ja", "ko"];

  const LANG_META = {
    en: { code: "EN", short: "EN", native: "English", htmlLang: "en" },
    ja: { code: "JA", short: "日本語", native: "日本語", htmlLang: "ja" },
    ko: { code: "KO", short: "한국어", native: "한국어", htmlLang: "ko" }
  };

  const DICT = {
    en: {
      meta: {
        title_home: "FEECORE | International Steviol Glycoside Food Ingredients Supplier",
        title_about: "About Us | FEECORE — Advancing Ingredients. Nourishing Life.",
        title_products: "Products | Six Steviol Glycoside Series (RA, RM, SG, GSG, STV, RD) — FEECORE",
        title_applications: "Applications | Food & Beverage Formulations — FEECORE Steviol Glycosides",
        title_contact: "Contact Us | B2B Commercial, R&D Sample & Documentation Inquiries — FEECORE"
      },
      common: {
        utility_region: "Global B2B Ingredient Supply · United States · Canada · Worldwide",
        utility_reg: "Regulatory & Quality Standards",
        utility_tds: "Request TDS / SDS / COA",
        utility_sample: "Request R&D Samples",
        lang_label: "Language",
        nav_home: "Home",
        nav_about: "About Us",
        nav_products: "Products",
        nav_applications: "Applications",
        nav_contact: "Contact Us",
        cta_header: "Request Samples & Quote",
        mobile_menu: "Toggle Menu",
        footer_desc: "FEECORE는 글로벌 식품·음료 산업을 위한 고품질 천연 감미 원료의 개발, 생산, 공급에 주력하는 스테비올 배당체 전문 기업입니다.",
        footer_company: "Company",
        footer_products: "Product Series",
        footer_desks: "B2B Commercial Desks",
        footer_desk_na_title: "United States & Canada Desk",
        footer_desk_na_sub: "Food & Beverage Manufacturers, Co-Packers & Distributors",
        footer_desk_intl_title: "International Export & QA",
        footer_desk_intl_sub: "Worldwide Supply, Regulatory Dossiers & Technical Samples",
        footer_req_sample: "Request R&D Sample",
        footer_req_tds: "Request TDS / SDS / COA",
        footer_copyright: "© 2026 FEECORE Ingredients. All rights reserved. International B2B Steviol Glycoside Supplier.",
        footer_slogan: "Advancing Ingredients. Nourishing Life.",
        view_specs: "View Specifications"
      },
      home: {
        badge: "International B2B Food Ingredients Supplier",
        h1: "Advancing Ingredients.<br><span>Nourishing Life.</span>",
        lead: "With a strong focus on stevia technology and manufacturing, we offer a comprehensive range of steviol glycosides, including Reb A, Reb M, SG, GSG, and other specialized grades to support diverse formulation needs.",
        cta_explore: "Explore Six Product Series",
        cta_samples: "Request Samples & TDS",
        comp_fda: "US FDA GRAS Compliance",
        comp_hc: "Health Canada Permitted",
        comp_eu: "EU E960 & JECFA Specs",
        comp_hplc: "HPLC Assay 40%–99%",
        spec_label: "Standardized Purity",
        spec_value: "40% – 99% HPLC",
        spec_sub: "Zero-Calorie · Batch COA Verified",
        leaf_hint: "Interactive Stevia Profile · Click a leaf point",
        leaf_badge: "40%–99% HPLC",
        leaf_sweet_suffix: "vs. Sucrose",
        leaf_solubility: "Solubility",
        leaf_step_prefix: "Series",
        leaf_prev: "Previous ingredient",
        leaf_next: "Next ingredient",
        photo_leaf_alt: "Fresh green Stevia rebaudiana leaves cultivated for steviol glycoside extraction",
        photo_powder_alt: "Refined pure white stevia extract powder for food and beverage manufacturing",
        inset_title: "Purified Extract Powder",
        inset_sub: "RA, RM, SG, GSG, STV & RD Series",
        trust1_title: "Regulatory Readiness",
        trust1_desc: "Aligned with US FDA GRAS, Health Canada, EU E960, FCC, and JECFA standards.",
        trust2_title: "Analytical QC Control",
        trust2_desc: "HPLC glycoside profiling, heavy metals, residual solvent, and microbiological verification.",
        trust3_title: "R&D to Bulk Scale",
        trust3_desc: "Benchtop trial samples (1 kg foil packs) through multi-metric-ton commercial production.",
        trust4_title: "North America & Global",
        trust4_desc: "Dedicated B2B commercial and technical support for US, Canadian, and worldwide buyers.",
        prod_eyebrow: "Steviol Glycoside Portfolio",
        prod_h2: "Six Specialized Product Series Engineered for Industrial Formulation",
        prod_desc: "From benchmark Rebaudioside A to next-generation Rebaudioside M and high-solubility Glucosyl Steviol Glycosides, FEECORE delivers precision carbohydrate-reduction systems with consistent sweetness curves and transparent specifications.",
        tag_ra: "Wide Application Range",
        name_ra: "Rebaudioside A",
        desc_ra: "Reb A (RA40–RA99) — versatile and widely used across food and beverage, pharmaceutical, nutraceutical, and pet food applications, with clean, dependable sweetness (~150×–200×).",
        tag_rm: "Higher Sweetness, Premium",
        name_rm: "Rebaudioside M",
        desc_rm: "Higher-sweetness Reb M (RM80–RM99, 300×–350×) with a clean, sugar-like profile for premium food and beverage, pharmaceutical, nutraceutical, and pet food use.",
        tag_sg: "Wide Use, Cost-Effective",
        name_sg: "Steviol Glycosides",
        desc_sg: "Standardized total steviol glycosides (SG90 / SG95, custom Reb A ratios available) with a broad application range and relatively low price.",
        tag_gsg: "JECFA Standard, Superior Taste",
        name_gsg: "Glucosyl Steviol Glycosides",
        desc_gsg: "JECFA-produced GSG95–GSG99 with better solubility (20%–25% w/w) and a sucrose-like taste for full-range premium applications.",
        tag_stv: "Pharmaceutical Excipient",
        name_stv: "Stevioside Series",
        desc_stv: "Purified Stevioside (STV40–STV90), used primarily as a pharmaceutical excipient in the pharmaceutical sector.",
        tag_rd: "Premium Clean Taste",
        name_rd: "Rebaudioside D",
        desc_rd: "High-purity Reb D (95%–97%) with clean, rounded sweetness for premium food and beverage, pharmaceutical, nutraceutical, and pet food—priced slightly above SG and RA.",
        lbl_purity: "Purity (HPLC)",
        lbl_sweetness: "Sweetness",
        lbl_solubility: "Solubility",
        btn_compare: "Compare All Six Product Series",
        btn_custom_specs: "Request Custom Specs & R&D Samples",
        about_eyebrow: "About FEECORE",
        about_h2: "우리가 늘 지켜온 약속: Advancing Ingredients, Nourishing Life",
        about_p: "At FEECORE, we believe that reliable ingredients, technical expertise, and long-term partnerships are the foundation of sustainable growth.",
        topcta_eyebrow: "Welcome to FEECORE",
        topcta_h2: "Specialized in Steviol Glycosides, Committed to Natural Sweetness",
        topcta_p: "FEECORE is a specialized steviol glycosides company focused on the development, production, and supply of high-quality natural sweetening ingredients for the global food and beverage industry.",
        topcta_btn1: "About FEECORE",
        topcta_btn2: "Explore Our Products",
        rotary_hint: "Auto-Rotating Showcase · Click any photo or dial to explore",
        rotary_auto_on: "Pause Auto-Rotate",
        rotary_auto_off: "Start Auto-Rotate",
        rotary_prev: "Previous photo",
        rotary_next: "Next photo",
        rotary_pause_badge: "Paused",
        rotary_auto_badge: "Auto",
        about_btn: "Learn More About FEECORE",
        slides: {
          s1: {
            tag: "01 · Agronomic Origin",
            short: "Cultivation",
            title: "Controlled Stevia rebaudiana Cultivation",
            desc: "FEECORE partners with carefully managed agricultural growers to cultivate selected Stevia rebaudiana cultivars under strict agronomic protocols. Harvesting at peak leaf glycoside concentration establishes consistent sweetness quality and clean botanical integrity from the very first step.",
            h1: "Traceable farm-to-lot botanical sourcing",
            h2: "Optimized harvest timing for high Reb A & Reb M yield",
            h3: "Low pesticide residue & sustainable agricultural standards",
            cta: "Explore Six Product Series",
            href: "products.html"
          },
          s2: {
            tag: "02 · Botanical Preparation",
            short: "Leaf Extraction",
            title: "Natural Leaf Harvest & Food-Grade Extraction",
            desc: "Freshly harvested and carefully dried stevia leaves undergo gentle food-grade aqueous extraction and multi-stage filtration. Chlorophyll, plant fibers, and botanical off-notes are removed while preserving the natural steviol glycoside profile required for industrial formulation.",
            h1: "Food-grade aqueous extraction process",
            h2: "Effective removal of chlorophyll & plant impurities",
            h3: "Consistent raw extract profile ready for precision refining",
            cta: "View Supply Chain Overview",
            href: "about.html#regulatory"
          },
          s3: {
            tag: "03 · Purification & Refinement",
            short: "Pure Extract",
            title: "Multi-Stage Chromatographic Purification",
            desc: "Through advanced resin chromatography and controlled recrystallization, FEECORE transforms crude botanical extract into crisp, pure white crystalline steviol glycoside powders—delivering standardized RA, RM, SG, GSG, STV, and RD series with reliable dissolution.",
            h1: "HPLC-standardized purity from 40% up to 99%",
            h2: "Clean white free-flowing crystalline powder",
            h3: "Enzymatic α-glucosylation available (GSG series)",
            cta: "Compare Product Specifications",
            href: "products.html#comparison"
          },
          s4: {
            tag: "04 · Analytical Testing",
            short: "HPLC Analysis",
            title: "Advanced HPLC Chromatography & Assay Control",
            desc: "Every production batch is profiled using High-Performance Liquid Chromatography (HPLC) to quantify individual steviol glycosides accurately. Our analytical laboratory verifies purity assay, sweetness equivalence, and conformity with FCC, JECFA, and EU E960 monographs.",
            h1: "Precise profiling of RA, RM, SG, GSG, STV & RD",
            h2: "Verified batch-to-batch sweetness consistency",
            h3: "Full compliance testing against FCC, JECFA & E960 specs",
            cta: "Request TDS / SDS / COA",
            href: "contact.html?type=tds"
          },
          s5: {
            tag: "05 · QA & Compliance",
            short: "Quality Control",
            title: "Rigorous Quality Assurance & Global Regulatory Support",
            desc: "Our QC specialists conduct comprehensive contaminant, heavy metal, residual solvent, and microbiological screening prior to lot release. Manufacturers in the United States, Canada, and worldwide receive full batch documentation ready for regulatory and procurement audits.",
            h1: "Heavy metals, residual solvent & microbial safety testing",
            h2: "Lot-numbered COA, TDS, SDS & allergen declarations",
            h3: "Aligned with US FDA GRAS & Health Canada standards",
            cta: "View Global Regulatory Standards",
            href: "about.html#regulatory"
          },
          s6: {
            tag: "06 · R&D Application Support",
            short: "R&D Support",
            title: "Application Formulation & Stability Collaboration",
            desc: "Beyond ingredient supply, FEECORE supports food and beverage R&D teams with bench samples, sweetness curve calibration, and dissolution or thermal stability guidance—helping your team scale smoothly from pilot trials to commercial production.",
            h1: "Tailored sweetness curve & flavor modulation advice",
            h2: "Acid, UHT & high-heat baking stability guidance",
            h3: "1 kg aluminum foil R&D sample packs for pilot trials",
            cta: "Request R&D Bench Samples",
            href: "contact.html?type=sample"
          }
        },
        app_eyebrow: "Industrial Applications",
        app_h2: "Formulated for Modern Food & Beverage Manufacturing",
        app_desc: "Our six steviol glycoside series help R&D and procurement teams achieve clean-label sugar reduction without compromising flavor clarity, shelf stability, or production economics.",
        app1_title: "Beverages & RTD Systems",
        app1_desc: "Sparkling waters, carbonated soft drinks, iced teas, and functional beverages requiring high clarity and acid stability.",
        app2_title: "Dairy & Plant-Based",
        app2_desc: "Flavored milks, stirred yogurts, oat and almond beverages, and frozen desserts with rounded mouthfeel after UHT processing.",
        app3_title: "Bakery & Confectionery",
        app3_desc: "Reduced-sugar baked goods, coatings, fillings, chewing gum, and nutrition bars engineered for thermal stability.",
        app4_title: "Nutritional & Blends",
        app4_desc: "Sports nutrition powders, meal replacements, concentrated syrups, savory sauces, and foodservice tabletop systems.",
        app_btn: "Explore Application & Formulation Guide",
        qa_eyebrow: "Quality Assurance & Regulatory Trust",
        qa_h2: "Batch-to-Batch Reliability Built for Global Supply Chains",
        qa_p: "Food manufacturers cannot afford variability in sweetness potency, dissolution clarity, or compliance documentation. FEECORE applies stringent analytical release criteria to every lot shipped to North America and international markets.",
        qa_box1_title: "Full Specification Dossiers",
        qa_box1_desc: "Batch-specific Certificate of Analysis (COA), Technical Data Sheet (TDS), SDS, and allergen statements ready for QA review.",
        qa_box2_title: "Target-Market Compliance",
        qa_box2_desc: "Documented support for US FDA GRAS, Health Canada permitted sweetener listings, EU E960, FCC, and JECFA monographs.",
        qa_box3_title: "Consistent Sensory Curves",
        qa_box3_desc: "Controlled glycoside composition and particle size uniformity for predictable sweetness release across production runs.",
        qa_box4_title: "Commercial Logistics",
        qa_box4_desc: "Reliable packaging (1 kg R&D foil packs to 25 kg fiber drums) and responsive coordination for US, Canada, and global shipments.",
        cta_eyebrow: "Partner With FEECORE",
        cta_h2: "Evaluating Steviol Glycosides for Your Next Formulation?",
        cta_p: "Connect with our B2B commercial and food-science team to request product specifications, regulatory documentation, R&D bench samples, or volume pricing for the United States, Canada, and worldwide.",
        cta_btn1: "Request R&D Samples",
        cta_btn2: "Request Technical Data Sheets",
        sus_eyebrow: "Sustainability & Responsibility",
        sus_title: "Innovating Together for a Sustainable Future",
        sus_s1_title: "Nature Refined by Science",
        sus_s1_desc: "FEECORE brings together nature's finest botanicals and cutting-edge food science, transforming high-purity stevia extracts into next-generation sweetening solutions that help brands rethink nutrition and wellness.",
        sus_s1_nav: "Innovation & Science",
        sus_s2_title: "A Vertically Integrated Supply Chain",
        sus_s2_desc: "From controlled Stevia rebaudiana farms to finished ingredient lots, we oversee every stage in-house—safeguarding quality, sustainability, and full traceability at the highest standards.",
        sus_s2_nav: "Integrated Supply",
        sus_s3_title: "Verified Quality in Every Lot",
        sus_s3_desc: "Every batch ships only after HPLC profiling and comprehensive contaminant screening, backed by complete COA, TDS, and SDS documentation—consistency you can build a global brand on.",
        sus_s3_nav: "Verified Quality",
        sus_s4_title: "Built for People and Planet",
        sus_s4_desc: "Our commitment reaches beyond ingredients: advancing natural sweetening solutions that support global health initiatives while shrinking the environmental footprint of every formulation.",
        sus_s4_nav: "People & Planet",
        certs_label: "Certified & Audited",
        video_eyebrow: "Science & Production",
        video_title: "How Steviol Glycosides Are Produced",
        video_desc: "Watch the full journey from stevia leaf to high-purity crystalline extract.",
        cardcalc_label: "Sugar Replacement",
        cardcalc_cap: "max 100 g",
        cardcalc_sugar_word: "sugar",
        cardcalc_stevia_word: "stevia"
      },
      about: {
        crumb: "About Us",
        eyebrow: "Company Profile",
        h1: "Advancing Ingredients. Nourishing Life.",
        lead: "FEECORE is an international B2B food ingredients supplier dedicated to the science, purification, and reliable global supply of high-purity steviol glycosides.",
        who_eyebrow: "FEECORE 소개",
        who_h2: "우리가 늘 지켜온 약속: Advancing Ingredients, Nourishing Life",
        who_p1: "FEECORE는 글로벌 식품·음료 산업을 위한 고품질 천연 감미 원료의 개발, 생산, 공급에 주력하는 스테비올 배당체 전문 기업입니다.",
        who_p2: "스테비아 기술과 제조에 중점을 두고 Reb A, Reb M, SG, GSG 및 특수 등급을 포함한 포괄적인 스테비올 배당체 라인업으로 다양한 배합 수요를 지원합니다.",
        who_p3: "당사의 사업은 확립된 제조 역량, 엄격한 품질 관리, 신뢰할 수 있는 공급 시스템을 기반으로 합니다. 원료 선별부터 생산, 최종 품질 검사까지 일관된 제품 품질과 공급 신뢰성을 모든 것의 중심에 둡니다.",
        who_p4: "Driven by continuous improvement and a practical understanding of customer needs, we work to provide more than just sweetening ingredients. We aim to help food and beverage manufacturers develop better-tasting products, optimize formulations, and respond to the growing demand for reduced-sugar and sugar-free solutions.",
        who_p5: "At FEECORE, we believe that reliable ingredients, technical expertise, and long-term partnerships are the foundation of sustainable growth.",
        who_sign: "FEECORE — Advancing Ingredients, Nourishing Life",
        m1_num: "6 Series",
        m1_unit: "Series",
        m1_lbl: "RA, RM, SG, GSG, STV & RD Portfolio",
        m2_num: "40%–99%",
        m2_lbl: "HPLC-Verified Glycoside Assay",
        m3_num: "US & Global",
        m3_lbl: "North America & Worldwide Supply",
        m4_num: "100% B2B",
        m4_lbl: "Dedicated Manufacturer & R&D Focus",
        chain_eyebrow: "Integrated Value Chain",
        chain_h2: "From <em>Stevia rebaudiana</em> Leaf to Precision Food Ingredient",
        chain_desc: "Every stage of our production workflow is governed by food-safety engineering, purity control, and sensory consistency.",
        st1_step: "Stage 01",
        st1_title: "Agronomic Sourcing",
        st1_desc: "Controlled cultivation of selected Stevia rebaudiana cultivars harvested at optimal glycoside concentration with full farm-to-lot traceability.",
        st2_step: "Stage 02",
        st2_title: "Aqueous Extraction",
        st2_desc: "Food-grade water extraction and primary filtration isolate natural sweet glycosides while removing chlorophyll, fibers, and botanical impurities.",
        st3_step: "Stage 03",
        st3_title: "Purification & Modification",
        st3_desc: "Advanced resin chromatography, recrystallization, and controlled enzymatic α-glucosylation produce standardized RA, RM, SG, GSG, STV, and RD powders.",
        st4_step: "Stage 04",
        st4_title: "Analytical QC Release",
        st4_desc: "Every production lot undergoes HPLC assay verification, sensory benchmarking, heavy metal screening, and microbiological testing prior to release.",
        qc_eyebrow: "Quality Control & Analytical Excellence",
        qc_h2: "Rigorous Lot Release Standards for Industrial Consistency",
        qc_p: "In commercial food and beverage manufacturing, even minor fluctuations in sweetener purity, particle distribution, or residual moisture can alter finished-product flavor and clarity. FEECORE maintains multi-tier analytical controls across raw leaf intake, in-process purification, and finished ingredient release.",
        qc_f1_title: "HPLC Glycoside Profiling",
        qc_f1_desc: "Precise quantification of individual steviol glycosides (Reb A, Reb M, Reb D, Stevioside, and glycosylated derivatives) ensuring verified potency.",
        qc_f2_title: "Contaminant & Microbiological Safety",
        qc_f2_desc: "Strict testing for heavy metals (Pb, As, Cd, Hg), residual solvents, pesticide residues, total plate count, yeast/mold, and foodborne pathogens.",
        qc_f3_title: "Full Traceability & Batch Documentation",
        qc_f3_desc: "Each shipment is accompanied by a lot-numbered Certificate of Analysis (COA) aligned with food-safety management systems (ISO 9001, FSSC 22000 / ISO 22000, HACCP, GMP; Kosher & Halal certification documentation available).",
        reg_eyebrow: "Global Regulatory Affairs",
        reg_h2: "Compliance Support for the United States, Canada & Worldwide",
        reg_desc: "Ingredient buyers and regulatory teams require clear documentation across jurisdictions. FEECORE supplies technical and regulatory dossiers tailored to your destination market.",
        reg1_region: "United States Market",
        reg1_title: "US FDA GRAS & Food Standards",
        reg1_p: "High-purity steviol glycosides (≥95% total steviol glycosides) are widely used across US food and beverage manufacturing.",
        reg1_l1: "US FDA GRAS documentation for high-purity steviol glycoside series",
        reg1_l2: "Conformance with Food Chemicals Codex (FCC) / USP monographs",
        reg1_l3: "Full nutritional, allergen, GMO, and non-irradiated statements",
        reg1_l4: "Commercial & R&D fulfillment supporting US manufacturers & co-packers",
        reg2_region: "Canadian Market",
        reg2_title: "Health Canada Compliance",
        reg2_p: "Engineered for Canadian food, beverage, and tabletop sweetener manufacturers navigating strict national ingredient standards.",
        reg2_l1: "Aligned with Health Canada List of Permitted Sweeteners (High-Purity Steviol Glycosides)",
        reg2_l2: "Technical documentation supporting Canadian Food and Drug Regulations",
        reg2_l3: "Complete bilingual/English specification packs, COA, and SDS available",
        reg2_l4: "Responsive commercial support for buyers across Canada",
        reg3_region: "Worldwide Markets",
        reg3_title: "EU E960 & International Specs",
        reg3_p: "Structured for multinational food brands and regional importers supplying Europe, Latin America, and Asia-Pacific.",
        reg3_l1: "Compliance with European Union E960 (Steviol Glycosides, ≥95% assay)",
        reg3_l2: "JECFA and Codex Alimentarius specification alignment",
        reg3_l3: "Kosher, Halal, FSSC/ISO/HACCP quality documentation available",
        reg3_l4: "Export-ready commercial packaging and global logistics coordination",
        reg_btn1: "Request Regulatory & QA Documentation",
        reg_btn2: "Inspect Product Specifications"
      },
      products: {
        crumb: "Products",
        eyebrow: "Steviol Glycoside Portfolio",
        h1: "Six Specialized Steviol Glycoside Series",
        lead: "Explore FEECORE's complete B2B product lineup—<strong>RA, RM, SG, GSG, STV, and RD</strong>—standardized for industrial sweetness performance, clean dissolution, and international regulatory compliance.",
        cat_eyebrow: "Product Catalog",
        cat_h2: "High-Purity Steviol Glycoside Ingredients",
        cat_desc: "Select a category filter below or inspect each product series in detail. Full Technical Data Sheets (TDS), Safety Data Sheets (SDS), and batch Certificates of Analysis (COA) are available for every series.",
        filter_aria: "Filter product series",
        f_all: "All Six Series",
        f_clean: "Next-Gen Clean Taste (RM, RD)",
        f_bench: "High-Purity & Industrial (RA, SG, STV)",
        f_sol: "High-Solubility (GSG)",
        lbl_hplc: "HPLC Assay",
        lbl_potency: "Sweetness Potency",
        lbl_sol25: "Solubility (25°C)",
        lbl_apps: "Primary Applications",
        lbl_reg: "Regulatory Status",
        lbl_sensory: "Sensory Profile",
        lbl_custom: "Customization",
        lbl_water_sol: "Water Solubility",
        lbl_stability: "Stability",
        lbl_blend: "Blend Utility",
        btn_tds: "View Technical Spec (TDS)",
        req_sample_prefix: "Request {code} Sample",
        ra_tag: "Wide Application Range",
        ra_title: "Rebaudioside A Series",
        ra_grades: "Grades: RA40 – RA99 (Reb A 40%–99%)",
        ra_desc: "Reb A (RA40–RA99) is our most versatile series—widely used across food and beverage, pharmaceutical, nutraceutical, and pet food applications. It delivers clean, dependable sweetness (~150×–200× sucrose) and reliable cost-in-use.",
        ra_sol: "0.8% – 1.0% w/w (good in warm systems)",
        ra_apps: "Food & beverage, pharmaceutical, nutraceutical & supplements, pet food, and general manufacturing",
        rm_tag: "Higher Sweetness, Premium",
        rm_title: "Rebaudioside M Series",
        rm_grades: "Grades: RM80 – RM99 (Reb M 80%–99%)",
        rm_desc: "Reb M (RM80–RM99) delivers higher sweetness (300×–350× sucrose) with a clean, sugar-like profile—designed for premium food and beverage, pharmaceutical, nutraceutical, and pet food applications.",
        rm_sensory: "Clean sucrose-like onset; minimal lingering",
        rm_apps: "Premium food & beverage, pharmaceutical, nutraceutical & supplements, pet food",
        sg_tag: "Wide Use, Cost-Effective",
        sg_title: "Steviol Glycosides Series",
        sg_grades: "Grades: SG90 / SG95 (E960 Standard & Custom)",
        sg_desc: "Standardized total steviol glycosides (SG90 / SG95) with custom Reb A content options (RA40SG90, RA60SG90, RA40SG95, RA60SG95). Widely used across food and beverage and general manufacturing—valued for its broad application range and relatively low price.",
        sg_custom: "Custom Reb A content available: RA40SG90 / RA60SG90 / RA40SG95 / RA60SG95 (other ratios on request)",
        sg_apps: "Broad food & beverage applications — syrups, dairy, bakery, condiments, and cost-optimized blends",
        gsg_tag: "JECFA Standard, Superior Taste",
        gsg_title: "Glucosyl Steviol Glycosides",
        gsg_grades: "Grades: GSG95 – GSG99 (Enzymatically α-Glucosylated SG)",
        gsg_desc: "GSG95–GSG99 is produced in strict accordance with JECFA production standards. It offers better water solubility (20%–25% w/w) and a superior taste profile that closely resembles sucrose—suited to full-range premium food and beverage, pharmaceutical, nutraceutical, and pet food applications.",
        gsg_sol: "20% – 25% w/w",
        gsg_potency: "180× – 220× sucrose (smooth, sucrose-like taste)",
        gsg_stab: "Excellent in acidic, high-heat & high-Brix matrices",
        gsg_apps: "Full-range premium food & beverage, pharmaceutical, nutraceutical & supplements, pet food",
        gsg_reg: "Produced in strict accordance with JECFA production standards",
        stv_tag: "Pharmaceutical Excipient",
        stv_title: "Stevioside & Primary Extract Series",
        stv_grades: "Grades: STV40 – STV90 (Stevioside 40%–90%)",
        stv_desc: "Purified Stevioside (STV40–STV90) is supplied primarily as a pharmaceutical excipient for the pharmaceutical sector, valued for consistent potency and reliable performance in drug formulations.",
        stv_blend: "Consistent potency for pharmaceutical excipient use & synergistic masking",
        stv_apps: "Pharmaceutical excipient applications (primary), compound sweetener blends",
        rd_tag: "Premium Clean Taste",
        rd_title: "Rebaudioside D Series",
        rd_grades: "Grades: Reb D 95% / 97%",
        rd_desc: "High-purity Reb D (95%–97%) prized for its clean, rounded, cane-sugar-like taste. Used in premium food and beverage, pharmaceutical, nutraceutical, and pet food applications—priced slightly higher than SG and RA.",
        rd_sensory: "Rounded sugar-like sweetness; low lingering finish",
        rd_apps: "Premium food & beverage, pharmaceutical, nutraceutical & supplements, pet food",
        cmp_eyebrow: "Technical Comparison",
        cmp_h2: "Steviol Glycoside Selection Matrix",
        cmp_desc: "Compare key physicochemical, sensory, and regulatory characteristics across all six FEECORE product series to match your target food or beverage formulation.",
        th_series: "Series",
        th_assay: "Assay (HPLC)",
        th_sweet: "Sweetness vs. Sucrose",
        th_taste: "Taste & Sensory Profile",
        th_sol: "Water Solubility (25°C)",
        th_apps: "Primary B2B Applications",
        th_reg: "Regulatory Alignment",
        cmp_ra_taste: "Clean benchmark onset; balanced finish",
        cmp_ra_sol: "Moderate–Good (~0.8–1.0% w/w)",
        cmp_ra_apps: "Food & beverage, pharma, supplements, pet food — wide range",
        cmp_rm_taste: "Superior sucrose-like curve; zero bitterness",
        cmp_rm_sol: "Clean cold-water dispersion",
        cmp_rm_apps: "Premium food & beverage, pharma, supplements, pet food",
        cmp_sg_taste: "Rounded full-spectrum; custom Reb A content ratios available",
        cmp_sg_sol: "Good in cold & warm processing",
        cmp_sg_apps: "Broad food & beverage applications; cost-effective",
        cmp_gsg_assay: "95% – 99% Glucosyl SG",
        cmp_gsg_taste: "Smooth, sucrose-like taste; JECFA-produced",
        cmp_gsg_apps: "Full-range premium F&B, pharma, supplements, pet food",
        cmp_gsg_reg: "JECFA production standards",
        cmp_stv_assay: "40% – 90% Stevioside",
        cmp_stv_taste: "Pharmaceutical excipient; consistent potency for drug formulations",
        cmp_stv_sol: "Moderate (best in blends/warm systems)",
        cmp_stv_apps: "Pharmaceutical sector — excipient use (primary)",
        cmp_rd_taste: "Rounded cane-sugar mimic; low bitterness",
        cmp_rd_sol: "Low–Moderate (ideal in dairy/confectionery)",
        cmp_rd_apps: "Premium F&B, pharma, supplements, pet food; priced above SG/RA",
        calc_eyebrow: "R&D Formulation Tool",
        calc_h2: "Interactive Sweetness Equivalency & Dosage Estimator",
        calc_desc: "Food scientists and R&D teams can estimate target dosage (mg/L or ppm) for sucrose replacement across our six steviol glycoside series. Final sensory optimization is supported by FEECORE bench sample trials.",
        calc_lbl_series: "Select FEECORE Product Series",
        calc_lbl_matrix: "Target Food or Beverage Matrix",
        calc_lbl_brix: "Target Sucrose Equivalency (% w/v or % sugar replacement)",
        calc_opt_bev: "RTD Beverage / Sparkling Water / Iced Tea",
        calc_opt_dairy: "Dairy & Plant-Based Milk / Yogurt",
        calc_opt_bakery: "Bakery, Cereals & Confectionery",
        calc_opt_syrup: "Concentrated Syrups & Sauces",
        calc_opt_gsg: "GSG — Glucosyl Steviol Glycosides (JECFA Standard)",
        calc_opt_stv: "STV — Stevioside Series (STV40–STV90)",
        calc_note: "*Estimates based on standard relative sweetness factors in neutral aqueous systems. Actual optimal dosage varies with pH, acids, flavors, and co-sweeteners.",
        calc_out_dosage: "Estimated Dosage",
        calc_out_ppm: "Concentration",
        calc_btn: "Request Bench Sample for This Series",
        tds_print: "Print Specification",
        tds_req: "Request Sample & Full TDS",
        tds_heading_suffix: "(Technical Specification)",
        tds_grades: "Commercial Grades",
        tds_appearance: "Appearance",
        tds_ph_stab: "Thermal & pH Stability",
        tds_moisture: "Moisture (LOD)",
        tds_ash: "Sulphated Ash",
        tds_heavy: "Heavy Metals Limit",
        tds_micro: "Microbiological Spec",
        tds_sensory: "Sensory Profile",
        tds_apps: "Target Applications",
        tds_reg: "Regulatory Status",
        tds_pkg: "B2B Packaging",
        tds_storage: "Storage & Shelf Life",
        tds_disclaimer: "Note: Typical commercial specification summary. Formal batch COA, full TDS, SDS, allergen statement, and regulatory dossier are issued by FEECORE Technical & QA upon commercial or R&D inquiry."
      },
      applications: {
        crumb: "Applications",
        eyebrow: "Food & Beverage Applications",
        h1: "Clean Sugar Reduction Across Commercial Food Matrices",
        lead: "From acidic carbonated beverages to UHT dairy, baked goods, and concentrated syrups, FEECORE steviol glycosides help manufacturers deliver taste-first reduced-sugar products at commercial scale.",
        sec_eyebrow: "Industrial Sectors",
        sec_h2: "Engineered for Real-World Food & Beverage Processing",
        sec_desc: "Every food matrix presents distinct challenges in solubility, pH, thermal exposure, and sweetness onset. Our six steviol glycoside series allow R&D teams to match the exact glycoside profile to the application.",
        s1_eyebrow: "01 · Liquid Systems",
        s1_title: "Beverages & Ready-to-Drink (RTD)",
        s1_desc: "Beverages remain the largest global application for steviol glycosides. Clear sparkling waters, low-pH carbonated soft drinks, RTD teas, and functional hydration drinks require clean dissolution, zero haze, and crisp sweetness without bitter linger.",
        s1_lbl_ser: "Recommended Series",
        s1_lbl_ph: "Typical pH Range",
        s1_ph_val: "2.5 – 4.5 (Acid Stable)",
        s1_p1: "Flavored Sparkling Water",
        s1_p2: "Carbonated Soft Drinks",
        s1_p3: "RTD Iced Teas",
        s1_p4: "Powdered Drink Mixes",
        s1_link: "Request Beverage Formulation Samples",
        s2_eyebrow: "02 · Emulsions & Cultured Dairy",
        s2_title: "Dairy & Plant-Based Products",
        s2_desc: "Dairy and plant-based matrices (oat, almond, soy, coconut) require steviol glycosides that remain stable through UHT/HTST pasteurization while harmonizing with creamy fats, proteins, and natural vanilla or fruit notes.",
        s2_lbl_stab: "Processing Stability",
        s2_stab_val: "UHT (145°C) & Fermentation Stable",
        s2_p1: "Flavored & Chocolate Milks",
        s2_p2: "Oat & Almond Beverages",
        s2_p3: "Greek & Stirred Yogurts",
        s2_p4: "Frozen Dairy Novelties",
        s2_link: "Request Dairy Application Samples",
        s3_eyebrow: "03 · Thermal & High-Solids Systems",
        s3_title: "Bakery & Confectionery",
        s3_desc: "Sugar replacement in baked goods, compound coatings, and confectionery requires both thermal endurance during baking/conching and seamless synergy with polyols or soluble fibers such as allulose and erythritol.",
        s3_stab_val: "High-Heat Baking & Conching Stable",
        s3_p1: "Reduced-Sugar Baked Goods",
        s3_p2: "Chocolate & Compound Coatings",
        s3_p3: "Bakery Glazes & Fillings",
        s3_p4: "Chewing Gum & Mints",
        s3_link: "Request Bakery & Confectionery Samples",
        s4_eyebrow: "04 · Specialty & Nutritional Formulations",
        s4_title: "Nutritional, Syrups & Foodservice Blends",
        s4_desc: "Protein powders, clinical nutrition, concentrated beverage syrups, savory sauces, and tabletop foodservice systems benefit from tailored glycoside ratios that mask protein bitterness and resist crystallization at high concentration.",
        s4_lbl_adv: "Key Advantage",
        s4_adv_val: "Bitterness Masking & High Solubility",
        s4_p1: "Protein & Sports Powders",
        s4_p2: "Concentrated Syrups",
        s4_p3: "Sauces & Condiments",
        s4_p4: "Tabletop & Bulk Blends",
        s4_link: "Request Nutritional & Blend Samples",
        mat_eyebrow: "R&D Technical Selector",
        mat_h2: "Food Matrix Formulation Guide for Product Developers",
        mat_desc: "Select a target product matrix below to inspect recommended FEECORE series pairings, typical starting dosage ranges, thermal/pH stability, and technical formulation guidance.",
        tab_sparkling: "Sparkling & RTD Beverages",
        tab_plantmilk: "Dairy & Plant-Based Milks",
        tab_yogurt: "Cultured Yogurts",
        tab_bakery: "Bakery & Confectionery",
        tab_nutrition: "Protein & Nutrition Powders",
        tab_syrup: "Syrups & Tabletop Blends",
        mat_note_title: "Technical Formulation Note",
        mat_btn_sample: "Request R&D Sample for This Matrix",
        mat_btn_calc: "Open Sweetness Dosage Estimator",
        mat_lbl_series: "Recommended FEECORE Series",
        mat_lbl_dosage: "Typical Starting Dosage",
        mat_lbl_stab: "Process & pH Stability",
        mat_lbl_docs: "Documentation Provided",
        mat_docs_val: "TDS, SDS, Batch COA & Regulatory Statements",
        cta_eyebrow: "Technical Collaboration",
        cta_h2: "Need Help Optimizing Sweetness Curves or Stability?",
        cta_p: "FEECORE works directly with food scientists, flavor houses, and procurement teams across the United States, Canada, and worldwide to supply pilot samples and technical data for seamless scale-up.",
        cta_btn1: "Discuss Your Formulation",
        cta_btn2: "Compare All Six Series"
      },
      contact: {
        crumb: "Contact Us",
        eyebrow: "B2B Commercial & Technical Inquiries",
        h1: "Connect With FEECORE",
        lead: "Partner with our commercial, R&D, and regulatory specialists for steviol glycoside pricing, bench samples, specification sheets, and global supply coordination.",
        d1_title: "United States & Canada Commercial Desk",
        d1_p: "Dedicated account support for North American food and beverage manufacturers, co-packers, and ingredient distributors seeking responsive sample dispatch, FDA GRAS / Health Canada documentation, and volume quotes.",
        d1_m1: "Commercial Inquiries: sales@feecore.com",
        d1_m2: "R&D Sample Desk: samples@feecore.com",
        d2_title: "International Export & Regulatory Affairs",
        d2_p: "Global B2B supply coordination for Europe, Latin America, Asia-Pacific, and worldwide markets, including export documentation, EU E960 / JECFA dossiers, SDS, and Certificates of Analysis.",
        d2_m1: "Global Supply: export@feecore.com",
        d2_m2: "QA & Regulatory: qa@feecore.com",
        note_h4: "What to Include for Faster Quotation & Sampling",
        note_p: "Sharing your target application (e.g., sparkling beverage, plant-based milk, bakery glaze), preferred product series (<strong>RA, RM, SG, GSG, STV, or RD</strong>), estimated annual requirement, and destination country enables our commercial and technical teams to return tailored specifications within 1–2 business days.",
        form_h2: "B2B Inquiry, Sample & Documentation Request",
        form_p: "Complete the form below to request product samples, Technical Data Sheets (TDS/SDS/COA), regulatory documentation, or commercial pricing. Fields marked with * are required.",
        lbl_name: "Full Name *",
        ph_name: "e.g., Sarah Mitchell",
        err_name: "Please enter your full name.",
        lbl_title: "Job Title / Department",
        ph_title: "e.g., R&D Scientist / Buyer",
        lbl_email: "Work Email *",
        ph_email: "name@company.com",
        err_email: "Please enter a valid business email address.",
        lbl_company: "Company / Organization *",
        ph_company: "e.g., Pacific Beverage Co.",
        err_company: "Please enter your company or organization name.",
        lbl_region: "Country / Target Market *",
        opt_region_0: "Select market region",
        opt_region_us: "United States",
        opt_region_ca: "Canada",
        opt_region_eu: "European Union / United Kingdom",
        opt_region_ap: "Asia-Pacific",
        opt_region_la: "Latin America",
        opt_region_me: "Middle East & Africa",
        opt_region_ot: "Other International Market",
        err_region: "Please select your target market.",
        lbl_purpose: "Inquiry Purpose *",
        opt_purp_0: "Select inquiry type",
        opt_purp_sample: "Request R&D Product Sample",
        opt_purp_tds: "Request TDS / SDS / COA Documentation",
        opt_purp_price: "Commercial Pricing & Bulk Supply",
        opt_purp_reg: "Regulatory & Compliance Inquiry",
        opt_purp_tech: "Technical Formulation Support",
        err_purpose: "Please select an inquiry purpose.",
        lbl_series: "Steviol Glycoside Series of Interest (Select all that apply)",
        lbl_vol: "Estimated Requirement / Project Scale",
        opt_vol_1: "R&D Bench / Pilot Trial (1 – 25 kg)",
        opt_vol_2: "Commercial Launch (25 – 250 kg)",
        opt_vol_3: "Industrial Supply (250 kg – 5 MT)",
        opt_vol_4: "Enterprise Volume (>5 Metric Tons)",
        opt_vol_5: "Exploring / Specification Stage",
        lbl_msg: "Application Details & Project Requirements *",
        ph_msg: "Tell us about your food or beverage application, target sugar reduction, sample quantity, or specifications needed...",
        err_msg: "Please describe your inquiry or application requirements.",
        consent: "I confirm this is a legitimate business inquiry on behalf of a commercial organization and agree to be contacted by FEECORE regarding this request.",
        resp_note: "Typical B2B response time: within 1–2 business days.",
        btn_submit: "Submit B2B Inquiry",
        conf_badge: "Inquiry Recorded",
        conf_h3: "Thank You for Contacting FEECORE",
        conf_p: "Your B2B request has been logged and routed to the appropriate regional commercial and technical team. Please retain your reference summary below.",
        conf_ref: "Reference ID",
        conf_name: "Contact & Company",
        conf_email: "Work Email",
        conf_region: "Target Market",
        conf_purpose: "Inquiry Purpose",
        conf_series: "Selected Series",
        conf_series_general: "General Portfolio Inquiry",
        conf_vol: "Project Scale",
        btn_print: "Print Inquiry Copy",
        btn_another: "Submit Another Inquiry"
      },
      dynamic: {
        calc_guidance: {
          beverage: "For clear RTD beverages, pre-dissolve steviol glycosides in warm deionized water (60°C) before acid addition to guarantee crystal-clear shelf stability. Pair with Reb M or a 10%–20% fruit/polyol body modifier for crisp sucrose mouthfeel.",
          dairy: "For dairy and plant-based milks, add steviol glycosides prior to pasteurization/UHT for uniform dispersion. Blending Reb M or GSG with 1%–2% inulin or erythritol restores dairy solids body and rounds sweetness onset.",
          bakery: "For bakery and confectionery systems, pair high-intensity steviol glycosides with bulking agents such as allulose, erythritol, or resistant dextrin. GSG and RD perform reliably through baking temperatures and provide superior glaze solubility.",
          syrup: "For concentrated syrups and sauces, GSG offers 20%–25% w/w solubility to prevent crystallization during storage. Combine RA or SG90/SG95 with natural flavor modulators to achieve clean, cost-effective sweetness curves."
        },
        products: {
          RA: { name: "Rebaudioside A Series", grades: "RA40 – RA99 (Reb A 40%–99%)", assay: "40% – 99% Rebaudioside A (HPLC, anhydrous basis)", sweetness: "150× – 200× sucrose", sensory: "Clean sweetness onset; benchmark balance with mild finish at high load", solubility: "Moderate–Good (0.8%–1.0% w/w at 25°C; rapid dissolution in warm water)", phStability: "Highly stable across pH 2.5 – 8.0; heat-stable up to 120°C / 4 hrs", applications: "Food & beverage, pharmaceutical & nutraceutical formulations, pet food, tabletop blends, cereals, sauces", regulatory: "US FDA GRAS · Health Canada Permitted Sweetener · EU E960 · JECFA / FCC", appearance: "Fine white to off-white crystalline powder", moisture: "≤5.0% (Loss on Drying)", ash: "≤1.0% (Sulphated Ash)", heavyMetals: "Lead (Pb) ≤1.0 ppm · Arsenic (As) ≤1.0 ppm · Cadmium (Cd) ≤1.0 ppm · Mercury (Hg) ≤0.1 ppm", microbiology: "Total Plate Count ≤1,000 CFU/g · Yeast & Mold ≤100 CFU/g · E. coli & Salmonella: Negative", packaging: "1 kg aluminum foil R&D sample packs; 20 kg / 25 kg fiber drums with dual PE liner", storage: "Store in cool, dry, sealed conditions away from direct sunlight (24-month shelf life)" },
          RM: { name: "Rebaudioside M Series", grades: "RM80 – RM99 (Reb M 80%–99%)", assay: "80% – 99% Rebaudioside M (HPLC, anhydrous basis)", sweetness: "300× – 350× sucrose", sensory: "Closest temporal profile to sucrose; virtually zero bitterness or licorice aftertaste", solubility: "Clean cold-water dispersion in clear beverage systems without haze", phStability: "Excellent stability across acidic RTD beverages (pH 2.5 – 7.5) & pasteurization", applications: "Premium food & beverage, pharmaceutical & nutraceutical formulations, pet food, dairy, plant milks", regulatory: "US FDA GRAS · Health Canada Permitted Sweetener · EU E960 · JECFA", appearance: "Pure white fine crystalline powder", moisture: "≤5.0% (Loss on Drying)", ash: "≤1.0% (Sulphated Ash)", heavyMetals: "Lead (Pb) ≤1.0 ppm · Arsenic (As) ≤1.0 ppm · Cadmium (Cd) ≤1.0 ppm · Mercury (Hg) ≤0.1 ppm", microbiology: "Total Plate Count ≤1,000 CFU/g · Yeast & Mold ≤100 CFU/g · E. coli & Salmonella: Negative", packaging: "1 kg aluminum foil R&D sample packs; 20 kg / 25 kg fiber drums with dual PE liner", storage: "Store in cool, dry, sealed conditions away from direct sunlight (24-month shelf life)" },
          SG: { name: "Steviol Glycosides Series", grades: "SG90 / SG95 (custom RA ratios: RA40SG90, RA60SG90, RA40SG95, RA60SG95)", assay: "90% – 95% Total Steviol Glycosides (HPLC, dry basis)", sweetness: "150× – 180× sucrose", sensory: "Balanced full-spectrum sweetness; customizable glycoside ratio for optimal taste curve", solubility: "Good aqueous solubility across standard cold and warm food processing matrices", phStability: "High thermal & pH stability (pH 3.0 – 8.0) across UHT, baking, and retort processes", applications: "Broad applications: beverage syrups, dairy, bakery, condiments, general food manufacturing", regulatory: "US FDA GRAS · Health Canada Permitted Sweetener · EU E960 · FCC / JECFA", appearance: "Fine white crystalline powder", moisture: "≤5.0% (Loss on Drying)", ash: "≤1.0% (Sulphated Ash)", heavyMetals: "Lead (Pb) ≤1.0 ppm · Arsenic (As) ≤1.0 ppm · Cadmium (Cd) ≤1.0 ppm · Mercury (Hg) ≤0.1 ppm", microbiology: "Total Plate Count ≤1,000 CFU/g · Yeast & Mold ≤100 CFU/g · E. coli & Salmonella: Negative", packaging: "1 kg aluminum foil R&D sample packs; 25 kg fiber drums with dual PE liner", storage: "Store in cool, dry, sealed conditions away from direct sunlight (24-month shelf life)" },
          GSG: { name: "Glucosyl Steviol Glycosides Series", grades: "GSG95 – GSG99 Enzymatically α-Glucosylated SG (Custom DE & Assay)", assay: "95% – 99% Total Glucosyl Steviol Glycosides (HPLC / Enzymatic Spec)", sweetness: "180× – 220× sucrose", sensory: "Rapid onset, rounded full body, de-bittered with no cloying or lingering aftertaste", solubility: "Good (20%–25% w/w in water at 25°C)", phStability: "Superior stability in high-solids syrups, acidic beverages, and elevated baking temperatures", applications: "Premium food & beverage, pharmaceutical & nutraceutical formulations, pet food, syrups, glazes, confectionery", regulatory: "Produced in strict accordance with JECFA production standards; full technical & regulatory dossier provided per market", appearance: "Fine white free-flowing powder", moisture: "≤6.0% (Loss on Drying)", ash: "≤1.0% (Sulphated Ash)", heavyMetals: "Lead (Pb) ≤1.0 ppm · Arsenic (As) ≤1.0 ppm · Cadmium (Cd) ≤1.0 ppm · Mercury (Hg) ≤0.1 ppm", microbiology: "Total Plate Count ≤1,000 CFU/g · Yeast & Mold ≤100 CFU/g · E. coli & Salmonella: Negative", packaging: "1 kg aluminum foil R&D sample packs; 25 kg fiber drums with dual PE liner", storage: "Store in cool, dry, sealed conditions away from direct sunlight (24-month shelf life)" },
          STV: { name: "Stevioside & Primary Extract Series", grades: "STV40 – STV90 (Stevioside 40%–90%)", assay: "40% – 90% Stevioside (HPLC, anhydrous basis)", sweetness: "~180× sucrose", sensory: "Consistent ~180× sweetness; ideal for pharmaceutical formulations, synergistic masking and multi-sweetener systems", solubility: "Moderate aqueous solubility; optimized in dry blends, hydrocolloids, and warm processing", phStability: "Stable across standard food manufacturing pH 3.5 – 8.0 and thermal processing", applications: "Pharmaceutical excipient formulations (primary), compound sweetener blends, foodservice systems", regulatory: "US FDA GRAS (component of high-purity steviol glycosides) · Health Canada Permitted Sweetener · JECFA / E960", appearance: "Fine white to pale cream crystalline powder", moisture: "≤5.0% (Loss on Drying)", ash: "≤1.0% (Sulphated Ash)", heavyMetals: "Lead (Pb) ≤1.0 ppm · Arsenic (As) ≤1.0 ppm · Cadmium (Cd) ≤1.0 ppm · Mercury (Hg) ≤0.1 ppm", microbiology: "Total Plate Count ≤1,000 CFU/g · Yeast & Mold ≤100 CFU/g · E. coli & Salmonella: Negative", packaging: "1 kg aluminum foil R&D sample packs; 25 kg fiber drums with dual PE liner", storage: "Store in cool, dry, sealed conditions away from direct sunlight (24-month shelf life)" },
          RD: { name: "Rebaudioside D Series", grades: "Reb D 95% / 97%", assay: "≥95.0% – 97.0% Rebaudioside D (HPLC, anhydrous basis)", sweetness: "200× – 250× sucrose", sensory: "Clean, rounded sucrose-like sweetness with markedly reduced bitterness and lingering finish", solubility: "Low–Moderate in cold water; optimal in UHT dairy, confectionery, and Reb M/D systems", phStability: "High stability in pasteurized/UHT dairy, chocolate conching, and baked fillings", applications: "Premium food & beverage, pharmaceutical & nutraceutical formulations, pet food, confectionery, dairy", regulatory: "US FDA GRAS · Health Canada Permitted Sweetener · EU E960 · JECFA", appearance: "Pure white crystalline powder", moisture: "≤5.0% (Loss on Drying)", ash: "≤1.0% (Sulphated Ash)", heavyMetals: "Lead (Pb) ≤1.0 ppm · Arsenic (As) ≤1.0 ppm · Cadmium (Cd) ≤1.0 ppm · Mercury (Hg) ≤0.1 ppm", microbiology: "Total Plate Count ≤1,000 CFU/g · Yeast & Mold ≤100 CFU/g · E. coli & Salmonella: Negative", packaging: "1 kg aluminum foil R&D sample packs; 20 kg / 25 kg fiber drums with dual PE liner", storage: "Store in cool, dry, sealed conditions away from direct sunlight (24-month shelf life)" }
        },
        matrix: {
          sparkling: { title: "Sparkling Waters & Acidic RTD Beverages", desc: "Low-pH beverages (pH 2.5–3.8) demand crystal clarity, fast clean sweetness onset, and zero lingering bitterness under cold carbonation. Reb M, with its higher sweetness and clean sucrose-like profile, is the premium choice for flavor clarity.", series: "RM (Primary) · RA / GSG (Synergistic)", dosage: "25 – 90 mg/L (0.0025% – 0.009%)", stability: "Acid-stable pH 2.5 – 4.5 · Pasteurization & Hot-Fill stable", tip: "Pre-solubilize RM at 50–60°C or combine RM + minimal Reb D to eliminate bitterness while cutting formulation cost." },
          plantmilk: { title: "Dairy & Plant-Based Milk Systems", desc: "Oat, almond, soy, and dairy matrices mask off-notes differently depending on fat and protein content. Steviol glycosides must harmonize with cereal/vanilla notes without introducing metallic linger after UHT processing.", series: "RM & RD (Primary) · GSG (Body & Solubility)", dosage: "60 – 180 mg/L", stability: "UHT (135–145°C / 3–5s) & HTST pasteurization stable", tip: "Pair RM/RD with soluble vegetable fibers or 1%–1.5% erythritol to recreate full dairy mouthfeel and clean finish." },
          yogurt: { title: "Cultured Yogurts & Fermented Dairy", desc: "Fermentation lowers pH and sharpens tartness, requiring sweeteners with a smooth peak that balances lactic acidity. Enzymatically modified GSG and Reb D excel in stirred yogurts and fruit-on-the-bottom preparations.", series: "GSG & RM (Primary) · RD (Tartness Balance)", dosage: "80 – 220 mg/kg", stability: "Stable through fermentation, homogenization, and cold storage", tip: "Adding GSG into fruit preparations prevents grittiness and delivers clean sweetness across low-fat Greek and plant-based yogurts." },
          bakery: { title: "Bakery, Cereals & Confectionery", desc: "Baked goods and coatings experience high dry heat and require functional bulk replacement alongside high-intensity sweetness. Reb D and GSG offer clean sweetness release and thermal endurance.", series: "RD & GSG (Primary) · RA / SG (Cost-Optimized Blends)", dosage: "120 – 450 mg/kg (paired with bulking agents)", stability: "Oven baking (>180°C surface) & conching stable", tip: "Combine RD or GSG with allulose or erythritol to maintain browning, crisp texture, and sugar-like melt in coatings and fillings." },
          nutrition: { title: "Functional Nutrition & Protein Powders", desc: "Plant and whey protein powders contain inherent bitter notes. Precision ratios of SG and RM effectively suppress protein bitterness while delivering clean flavor in ready-to-mix powders and RTD shakes.", series: "SG & RM (Primary) · GSG (Body & Solubility)", dosage: "150 – 400 mg / serving", stability: "Excellent dry-blend stability & shelf life (24+ months)", tip: "A tailored SG/RM ratio steers the sweetness curve ahead of pea or whey protein bitterness, improving overall palatability." },
          syrup: { title: "Concentrated Syrups & Tabletop Systems", desc: "Industrial beverage bases, dessert syrups, and foodservice tabletop blends require high aqueous solubility and freeze-thaw / ambient stability without crystallization or sedimentation.", series: "GSG (JECFA Standard) · RA / SG90/SG95 (Tabletop Blends)", dosage: "200 – 800 mg/L in concentrates", stability: "High solubility (20%–25% w/w for GSG) · Ambient shelf stable", tip: "GSG enables high-concentration liquid syrups with clean viscosity and zero precipitation over extended storage." }
        }
      }
    },

    ja: {
      meta: {
        title_home: "FEECORE | ステビオール配糖体・甘味料の国際B2B原料サプライヤー",
        title_about: "会社概要 | FEECORE — Advancing Ingredients. Nourishing Life.",
        title_products: "製品情報 | 6つのステビオール配糖体シリーズ（RA・RM・SG・GSG・STV・RD）— FEECORE",
        title_applications: "用途・食品への応用 | FEECORE ステビオール配糖体",
        title_contact: "お問い合わせ | B2B商材・R&Dサンプル・技術資料のご請求 — FEECORE"
      },
      common: {
        utility_region: "グローバルB2B原料供給 · 米国 · カナダ · 世界市場",
        utility_reg: "規制・品質基準情報",
        utility_tds: "TDS / SDS / COA 請求",
        utility_sample: "R&Dサンプル請求",
        lang_label: "言語",
        nav_home: "ホーム",
        nav_about: "会社概要",
        nav_products: "製品情報",
        nav_applications: "用途・応用",
        nav_contact: "お問い合わせ",
        cta_header: "サンプル・見積依頼",
        mobile_menu: "メニューを開閉",
        footer_desc: "世界の食品・飲料メーカー様向けに高純度ステビオール配糖体を供給する国際B2B食品原料サプライヤーです。",
        footer_company: "企業情報",
        footer_products: "製品シリーズ",
        footer_desks: "B2B営業・技術窓口",
        footer_desk_na_title: "米国・カナダ営業デスク",
        footer_desk_na_sub: "食品・飲料メーカー、受託加工・卸売企業様向け",
        footer_desk_intl_title: "国際輸出・品質保証（QA）",
        footer_desk_intl_sub: "全世界供給、規制対応資料・技術サンプル対応",
        footer_req_sample: "R&Dサンプルを請求",
        footer_req_tds: "TDS / SDS / COA を請求",
        footer_copyright: "© 2026 FEECORE Ingredients. All rights reserved. ステビオール配糖体 国際B2B原料サプライヤー。",
        footer_slogan: "Advancing Ingredients. Nourishing Life.",
        view_specs: "仕様詳細を見る"
      },
      home: {
        badge: "国際B2B食品原料サプライヤー",
        h1: "素材の進化で、<br><span>豊かな食の未来を。</span>",
        lead: "ステビア技術と製造に重点を置き、Reb A、Reb M、SG、GSGをはじめとする特殊グレードまで、多様な処方ニーズに応える幅広いステビオール配糖体を取り揃えています。",
        cta_explore: "6つの製品シリーズを見る",
        cta_samples: "サンプル・TDSを請求",
        comp_fda: "米国 FDA GRAS 準拠",
        comp_hc: "カナダ保健省（Health Canada）認可",
        comp_eu: "EU E960・JECFA 規格準拠",
        comp_hplc: "HPLC純度 40%–99%",
        spec_label: "標準化純度",
        spec_value: "40% – 99% HPLC",
        spec_sub: "ゼロカロリー · ロット別COA保証",
        leaf_hint: "インタラクティブ成分図 · 葉のポイントをクリック",
        leaf_badge: "40%–99% HPLC",
        leaf_sweet_suffix: "蔗糖比",
        leaf_solubility: "水溶性",
        leaf_step_prefix: "シリーズ",
        leaf_prev: "前の成分",
        leaf_next: "次の成分",
        photo_leaf_alt: "ステビオール配糖体抽出のために栽培された新鮮なステビア・レバウディアナの葉",
        photo_powder_alt: "食品・飲料製造用の精製純白ステビア抽出粉末",
        inset_title: "精製ステビア抽出粉末",
        inset_sub: "RA・RM・SG・GSG・STV・RD シリーズ",
        trust1_title: "グローバル規制対応",
        trust1_desc: "米国FDA GRAS、カナダ保健省、EU E960、FCC、JECFA基準に準拠。",
        trust2_title: "分析QC管理体制",
        trust2_desc: "HPLC配糖体組成分析、重金属、残留溶媒、微生物検査を徹底検証。",
        trust3_title: "R&Dから大量生産まで",
        trust3_desc: "1kgアルミ袋のラボ評価サンプルから数トン規模の商業供給まで対応。",
        trust4_title: "北米およびグローバル供給",
        trust4_desc: "米国・カナダおよび世界各国のバイヤー様へ専任B2B営業・技術サポートを提供。",
        prod_eyebrow: "ステビオール配糖体ポートフォリオ",
        prod_h2: "工業向け処方設計のために開発された6つの専門製品シリーズ",
        prod_desc: "業界標準のレバウジオシドAから次世代レバウジオシドM、高溶解グルコシルステビオール配糖体まで、安定した甘味プロファイルと透明性の高い規格を備えた砂糖代替システムを提供します。",
        tag_ra: "幅広い用途に対応",
        name_ra: "レバウジオシドA（Rebaudioside A）",
        desc_ra: "Reb A（RA40〜RA99）。食品・飲料、医薬品、サプリメント、ペットフードなど幅広い用途で使用され、クリーンで安定した甘味（約150〜200倍）を実現します。",
        tag_rm: "より高い甘度・プレミアム",
        name_rm: "レバウジオシドM（Rebaudioside M）",
        desc_rm: "より高い甘度のReb M（RM80〜RM99、300〜350倍）。砂糖に近いクリーンな甘味で、プレミアム食品・飲料、医薬品、サプリメント、ペットフードに適しています。",
        tag_sg: "幅広い用途・高コスト効率",
        name_sg: "ステビオール配糖体（Steviol Glycosides）",
        desc_sg: "標準化総配糖体（SG90 / SG95、Reb A比率カスタム可）。幅広い用途に対応し、価格が比較的低いことが特長です。",
        tag_gsg: "JECFA基準・優れた味質",
        name_gsg: "グルコシルステビオール配糖体（GSG）",
        desc_gsg: "JECFA基準準拠製造のGSG95〜GSG99。より優れた水溶性（20%〜25% w/w）と蔗糖に近い味質で、全領域のプレミアム用途に適しています。",
        tag_stv: "医薬品添加物",
        name_stv: "ステビオシドシリーズ（Stevioside）",
        desc_stv: "精製ステビオシド（STV40〜STV90）。主に医薬品分野の医薬品添加物として使用されます。",
        tag_rd: "プレミアム・クリーン甘味",
        name_rd: "レバウジオシドD（Rebaudioside D）",
        desc_rd: "高純度Reb D（95%〜97%）。クリーンで丸みのある甘味で、プレミアム食品・飲料、医薬品、サプリメント、ペットフードに使用。価格はSGやRAよりやや高めです。",
        lbl_purity: "純度（HPLC）",
        lbl_sweetness: "甘度倍率",
        lbl_solubility: "水溶性",
        btn_compare: "6製品シリーズを比較する",
        btn_custom_specs: "カスタム規格・R&Dサンプルのご相談",
        about_eyebrow: "FEECOREについて",
        about_h2: "植物原料の統合調達と精密分析技術の融合",
        about_p: "FEECOREは、信頼できる原料、技術的専門知識、長期的なパートナーシップこそが持続的成長の基盤であると信じています。",
        topcta_eyebrow: "FEECOREへようこそ",
        topcta_h2: "ステビオール配糖体の専門企業、 天然甘味へのコミットメント",
        topcta_p: "FEECOREは、世界の食品・飲料業界向けに高品質な天然甘味原料の開発・生産・供給を行うステビオール配糖体の専門企業です。",
        topcta_btn1: "FEECOREについて",
        topcta_btn2: "製品を見る",
        rotary_hint: "自動回転ショーケース · 写真またはダイヤルをクリックして切替",
        rotary_auto_on: "自動回転を一時停止",
        rotary_auto_off: "自動回転を開始",
        rotary_prev: "前の写真",
        rotary_next: "次の写真",
        rotary_pause_badge: "停止中",
        rotary_auto_badge: "自動",
        about_btn: "FEECOREの詳細を見る",
        slides: {
          s1: {
            tag: "01 · 原料栽培・調達",
            short: "原料栽培",
            title: "管理されたステビア・レバウディアナ栽培",
            desc: "FEECOREは厳格な農業管理基準のもと、優良なステビア・レバウディアナ品種を栽培する契約農園と連携しています。配糖体含量が最大とな最適期に収穫することで、原料段階から安定した甘味品質とトレーサビリティを確保します。",
            h1: "農園から製品ロットまで追跡可能な調達網",
            h2: "高いReb A・Reb M含有量を実現する最適収穫管理",
            h3: "低い農薬残留と持続可能な農業栽培基準",
            cta: "6つの製品シリーズを見る",
            href: "products.html"
          },
          s2: {
            tag: "02 · 抽出・前処理",
            short: "水抽出工程",
            title: "天然甜葉菊葉の収穫と食品グレード水抽出",
            desc: "収穫・乾燥されたステビア葉を食品グレードの温水で丁寧に抽出・ろ過します。葉緑素、植物繊維、雑味成分を効果的に除去し、工業用食品処方に必要な天然ステビオール配糖体プロファイルを的確に分離します。",
            h1: "食品グレードの温和な水抽出プロセス",
            h2: "葉緑素や植物性不純物の効果的な除去",
            h3: "精密精製に適した安定した一次抽出液品質",
            cta: "サプライチェーン概要を見る",
            href: "about.html#regulatory"
          },
          s3: {
            tag: "03 · 高純度精製",
            short: "精製粉末",
            title: "多段階クロマトグラフィー精製",
            desc: "高度な樹脂クロマトグラフィーと制御された再結晶技術により、植物抽出液を純白で高純度な結晶性ステビオール配糖体粉末へと精製します。RA・RM・SG・GSG・STV・RDの全シリーズで優れた溶解性と純度を実現します。",
            h1: "HPLC純度40%〜99%の標準化品質",
            h2: "クリアに溶ける純白の結晶性微細粉末",
            h3: "酵素α-グルコシル化（GSGシリーズ）にも対応",
            cta: "製品規格を比較する",
            href: "products.html#comparison"
          },
          s4: {
            tag: "04 · HPLC分析検証",
            short: "HPLC分析",
            title: "高速液体クロマトグラフィー（HPLC）精密分析",
            desc: "すべての生産ロットに対しHPLC分析を実施し、個々のステビオール配糖体組成を正確に定量します。FCC、JECFA、EU E960の各規格に照らして純度と甘度を検証し、安定したロット間再現性を保証します。",
            h1: "RA・RM・SG・GSG・STV・RDの個別組成分析",
            h2: "ロット間の甘度ばらつきを抑える厳格な管理",
            h3: "FCC・JECFA・EU E960規格への適合検証",
            cta: "TDS / SDS / COA を請求",
            href: "contact.html?type=tds"
          },
          s5: {
            tag: "05 · 品質保証・規制対応",
            short: "品質管理",
            title: "厳格な品質保証とグローバル規制サポート",
            desc: "出荷前に専任QCチームが重金属、残留溶媒、微生物検査を網羅的に実施します。米国、カナダ、および世界市場のメーカー様へ、監査や購買審査にそのまま提出できる完全なロット書類をご提供します。",
            h1: "重金属・残留溶媒・微生物安全性の全数確認",
            h2: "ロット番号付きCOA・TDS・SDS・アレルゲン書類",
            h3: "米国FDA GRAS・カナダ保健省基準に準拠",
            cta: "グローバル規制基準を見る",
            href: "about.html#regulatory"
          },
          s6: {
            tag: "06 · R&D処方支援",
            short: "R&D支援",
            title: "食品・飲料の処方設計と安定性テスト支援",
            desc: "原料供給にとどまらず、FEECOREは食品・飲料R&Dチームに対し、評価サンプル提供、甘味曲線調整、溶解性・加熱安定性に関する技術アドバイスを行い、パイロットから商業化まで伴走します。",
            h1: "用途に合わせた甘味曲線・香味バランスの提案",
            h2: "酸性飲料・UHT殺菌・高温焼成の安定性ガイダンス",
            h3: "パイロット試験用1kgアルミ袋サンプル対応",
            cta: "R&D評価サンプルを請求",
            href: "contact.html?type=sample"
          }
        },
        app_eyebrow: "産業用途",
        app_h2: "現代の食品・飲料製造のための処方設計",
        app_desc: "6つのステビオール配糖体シリーズは、風味の透明感、保存安定性、生産コストを損なうことなく、クリーンラベルな砂糖削減を支援します。",
        app1_title: "飲料・RTDシステム",
        app1_desc: "高い透明性と酸性安定性が求められる炭酸水、炭酸飲料、アイスティー、機能性飲料に最適です。",
        app2_title: "乳製品・植物性ミルク",
        app2_desc: "UHT殺菌後もまろやかな口当たりを保つフレーバーミルク、ヨーグルト、オーツ・アーモンド飲料、冷凍デザート。",
        app3_title: "製菓・ベーカリー",
        app3_desc: "加熱安定性に優れた低糖質焼き菓子、チョコレートコーティング、フィリング、ガム、栄養バーに対応します。",
        app4_title: "ニュートリション・複配ブレンド",
        app4_desc: "スポーツ栄養パウダー、プロテイン、濃厚シロップ、調味ソース、テーブルトップ甘味料ブレンドに適しています。",
        app_btn: "用途・処方ガイドを見る",
        qa_eyebrow: "品質保証と規制信頼性",
        qa_h2: "グローバルサプライチェーンに応えるロット間安定性",
        qa_p: "食品メーカーにとって甘度の変動、溶解時の白濁、規制書類の不備は許されません。FEECOREは北米および世界各国へ出荷する全ロットに厳格な分析規格を適用しています。",
        qa_box1_title: "完全な規格書類一式",
        qa_box1_desc: "QA審査にすぐ対応できるロット別分析証明書（COA）、仕様書（TDS）、SDS、アレルゲン声明書を完備。",
        qa_box2_title: "対象市場の規制適合",
        qa_box2_desc: "米国FDA GRAS、カナダ保健省許可甘味料リスト、EU E960、FCC、JECFA各規格への適合資料を提供。",
        qa_box3_title: "一貫した官能的甘味曲線",
        qa_box3_desc: "配糖体組成と粒度分布を厳密に管理し、量産ロット間でも予測可能な甘味立ち上がりを保証します。",
        qa_box4_title: "商業ロジスティクス",
        qa_box4_desc: "1kgアルミ袋サンプルから25kgファイバードラムまで、米国・カナダ・世界市場へ確実な梱包と物流を提供。",
        cta_eyebrow: "FEECOREとのパートナーシップ",
        cta_h2: "次期製品へのステビオール配糖体導入をご検討中ですか？",
        cta_p: "米国、カナダ、および世界各国向けの製品規格書、規制書類、R&D評価サンプル、ボリューム見積について、当社のB2B営業・食品科学チームへお気軽にお問い合わせください。",
        cta_btn1: "R&Dサンプルを請求",
        cta_btn2: "技術仕様書（TDS）を請求",
        sus_eyebrow: "サステナビリティと責任",
        sus_title: "イノベーションで共創する持続可能な未来",
        sus_s1_title: "科学で磨く自然の恵み",
        sus_s1_desc: "FEECOREは厳選された植物素材と最先端の食品科学を融合させ、高純度ステビアエキスを次世代の甘味ソリューションへと昇華。ブランドの栄養と健康の再定義を支えます。",
        sus_s1_nav: "イノベーションと科学",
        sus_s2_title: "垂直統合型サプライチェーン",
        sus_s2_desc: "管理されたステビア農園から最終製品ロットまで、全工程を一貫して管理。品質・持続可能性・トレーサビリティを最高水準で守り抜きます。",
        sus_s2_nav: "一貫供給体制",
        sus_s3_title: "すべてのロットで実証される品質",
        sus_s3_desc: "HPLC分析と網羅的な汚染物質検査を経たロットだけを出荷。COA・TDS・SDSの完全な書類が、グローバルブランドの信頼を支えます。",
        sus_s3_nav: "実証された品質",
        sus_s4_title: "人と地球のために",
        sus_s4_desc: "私たちの使命は原料供給にとどまりません。環境負荷を抑えた天然甘味ソリューションを通じて、世界の健康増進と環境保護に貢献します。",
        sus_s4_nav: "人と地球へ",
        certs_label: "認証・監査済み",
        video_eyebrow: "科学と生産",
        video_title: "ステビオール配糖体ができるまで",
        video_desc: "ステビアの葉から高純度結晶エキスまでの全工程をご覧ください。",
        cardcalc_label: "白糖置き換え",
        cardcalc_cap: "上限100g",
        cardcalc_sugar_word: "砂糖",
        cardcalc_stevia_word: "ステビオール配糖体"
      },
      about: {
        crumb: "会社概要",
        eyebrow: "企業プロフィール",
        h1: "Advancing Ingredients. Nourishing Life.",
        lead: "FEECOREは、高純度ステビオール配糖体の科学技術、精密精製、および安定したグローバル供給に取り組む国際B2B食品原料サプライヤーです。",
        who_eyebrow: "私たちについて",
        who_h2: "世界の食品・飲料メーカーに信頼される原料パートナー",
        who_p1: "FEECOREは、食品・飲料メーカー、受託加工会社、原料流通企業、R&Dチームが砂糖の代替・削減をクリーンかつ確実、そして経済的に実現するためのパートナーです。一般消費者向け小売ではなく、B2B原料供給、分析品質の徹底、技術協力に特化しています。",
        who_p2: "「<strong>Advancing Ingredients. Nourishing Life.</strong>」という理念のもと、管理された<em>Stevia rebaudiana</em>の植物原料調達に、高度な抽出・クロマト精製・酵素修飾技術を融合させています。<strong>RA、RM、SG、GSG、STV、RD</strong>の6シリーズは、実際の商業製品で安定した性能を発揮するよう設計されています。",
        who_p3: "<strong>米国、カナダ、および世界市場</strong>に焦点を当て、農業段階の品質管理から国際食品メーカーが求める規格書類、ロット均一性、物流基準までを一貫してつなぎます。",
        who_p4: "継続的な改善と顧客ニーズへの実践的な理解を原動力に、甘味原料の供給にとどまらない価値を提供します。食品・飲料メーカーのより優れた味わいの製品開発、処方の最適化、低糖・砂糖ゼロへの高まるニーズへの対応を支援します。",
        who_p5: "FEECOREは、信頼できる原料、技術的専門知識、長期的なパートナーシップこそが持続的成長の基盤であると信じています。",
        who_sign: "FEECORE — Advancing Ingredients, Nourishing Life",
        m1_num: "6シリーズ",
        m1_unit: "シリーズ",
        m1_lbl: "RA・RM・SG・GSG・STV・RD 展開",
        m2_num: "40%–99%",
        m2_lbl: "HPLC検証済み配糖体純度",
        m3_num: "米国・世界",
        m3_lbl: "北米およびグローバル供給体制",
        m4_num: "100% B2B",
        m4_lbl: "食品メーカー・R&D専業",
        chain_eyebrow: "一貫したバリューチェーン",
        chain_h2: "<em>ステビア・レバウディアナ</em>の葉から精密食品原料へ",
        chain_desc: "製造プロセスのすべての工程は、食品安全工学、純度管理、官的一貫性の原則のもとで運用されています。",
        st1_step: "ステージ 01",
        st1_title: "農業原料調達",
        st1_desc: "優良なステビア・レバウディアナ品種を管理栽培し、配糖体含量が最適な時期に収穫。農園から製品ロットまで完全な追跡性を確保します。",
        st2_step: "ステージ 02",
        st2_title: "水抽出工程",
        st2_desc: "食品グレードの温水抽出と一次ろ過により、葉緑素や繊維などの植物不純物を除去し、天然甘味配糖体を効率よく分離します。",
        st3_step: "ステージ 03",
        st3_title: "精密精製・酵素修飾",
        st3_desc: "高度な樹脂クロマトグラフィー、再結晶、制御された酵素α-グルコシル化により、RA・RM・SG・GSG・STV・RDの標準化白色粉末を製造します。",
        st4_step: "ステージ 04",
        st4_title: "分析QC・ロット出荷判定",
        st4_desc: "すべての生産ロットに対し、HPLC含量確認、官能的ベンチマーク、重金属検査、微生物検査を実施してから出荷を承認します。",
        qc_eyebrow: "品質管理と分析精度",
        qc_h2: "工業生産の安定性を支える厳格なロット出荷基準",
        qc_p: "食品・飲料の量産現場では、甘味純度、粒度分布、残留水分のわずかな変動が最終製品の香味や透明度に影響します。FEECOREは原料葉の受け入れから精製中間体、最終製品の出荷まで多段階の分析管理を徹底しています。",
        qc_f1_title: "HPLC配糖体プロファイル分析",
        qc_f1_desc: "個別ステビオール配糖体（Reb A、Reb M、Reb D、ステビオシド、グルコシル化物）を精密定量し、確かな甘度を保証します。",
        qc_f2_title: "汚染物質・微生物安全性",
        qc_f2_desc: "重金属（Pb、As、Cd、Hg）、残留溶媒、残留農薬、一般生菌数、カビ・酵母、食中毒病原菌を厳格に検査します。",
        qc_f3_title: "完全なトレーサビリティとロット書類",
        qc_f3_desc: "ISO 9001、FSSC 22000 / ISO 22000、HACCP、GMPに準拠し（コーシャ・ハラール認証書類も対応可能）、ロット番号付きCOAを全出荷に添付します。",
        reg_eyebrow: "グローバル規制対応",
        reg_h2: "米国・カナダおよび世界市場のコンプライアンス支援",
        reg_desc: "原料購買および法規担当者様が法域ごとに明確な資料を確認できるよう、対象市場に合わせた技術・規制ドシエを提供します。",
        reg1_region: "米国市場向け",
        reg1_title: "米国 FDA GRAS・食品規格対応",
        reg1_p: "高純度ステビオール配糖体（総配糖体95%以上）は、米国の食品・飲料製造で広く使用されています。",
        reg1_l1: "高純度ステビオール配糖体シリーズの米国 FDA GRAS 関連資料",
        reg1_l2: "Food Chemicals Codex（FCC）／USP 各 monograph への適合",
        reg1_l3: "栄養成分、アレルゲン、非GMO、非照射に関する各種声明書",
        reg1_l4: "米国メーカーおよび受託加工企業様への商業・R&D供給体制",
        reg2_region: "カナダ市場向け",
        reg2_title: "カナダ保健省（Health Canada）対応",
        reg2_p: "厳格な国内食品原料基準が適用されるカナダの食品・飲料・テーブルトップ甘味料メーカー様向けに設計されています。",
        reg2_l1: "カナダ保健省 許可甘味料リスト（高純度ステビオール配糖体）に準拠",
        reg2_l2: "カナダ食品医薬品規則を支援する技術書類",
        reg2_l3: "仕様書パック、COA、SDS（英語／二言語対応資料の提供可能）",
        reg2_l4: "カナダ全土のバイヤー様への迅速な商業対応",
        reg3_region: "世界市場向け",
        reg3_title: "EU E960・国際規格対応",
        reg3_p: "欧州、中南米、アジア太平洋に供給する多国籍食品ブランドおよび地域インポーター様向けに構築されています。",
        reg3_l1: "EU E960（ステビオール配糖体、純度95%以上）規則への適合",
        reg3_l2: "JECFAおよびCodex Alimentarius規格への整合",
        reg3_l3: "コーシャ、ハラール、FSSC/ISO/HACCP品質資料の提供",
        reg3_l4: "輸出対応商業梱包とグローバル物流コーディネート",
        reg_btn1: "規制・QA関連資料を請求",
        reg_btn2: "製品規格を確認する"
      },
      products: {
        crumb: "製品情報",
        eyebrow: "ステビオール配糖体ポートフォリオ",
        h1: "6つの専門ステビオール配糖体シリーズ",
        lead: "FEECOREのB2B製品ラインナップ——<strong>RA、RM、SG、GSG、STV、RD</strong>——をご覧ください。工業的甘味性能、クリアな溶解性、国際規制適合を満たすよう標準化されています。",
        cat_eyebrow: "製品カタログ",
        cat_h2: "高純度ステビオール配糖体原料",
        cat_desc: "以下のカテゴリーフィルターを選択するか、各製品シリーズの詳細仕様をご確認ください。全シリーズについてTDS、SDS、ロット別COAをご用意しています。",
        filter_aria: "製品シリーズで絞り込み",
        f_all: "全6シリーズ",
        f_clean: "次世代クリーン甘味（RM・RD）",
        f_bench: "高純度・工業標準（RA・SG・STV）",
        f_sol: "高水溶性（GSG）",
        lbl_hplc: "HPLC含量",
        lbl_potency: "甘度倍率",
        lbl_sol25: "水溶性（25°C）",
        lbl_apps: "主な用途",
        lbl_reg: "規制対応状況",
        lbl_sensory: "官能的特徴",
        lbl_custom: "カスタマイズ",
        lbl_water_sol: "水への溶解性",
        lbl_stability: "安定性",
        lbl_blend: "ブレンド適性",
        btn_tds: "技術仕様書（TDS）を見る",
        req_sample_prefix: "{code} サンプルを請求",
        ra_tag: "幅広い用途に対応",
        ra_title: "レバウジオシドA シリーズ",
        ra_grades: "グレード：RA40 – RA99 (Reb A 40%–99%)",
        ra_desc: "Reb A（RA40〜RA99）は最も汎用性の高いシリーズ。食品・飲料、医薬品、サプリメント、ペットフードなど幅広い用途で使用され、クリーンで安定した甘味（蔗糖の約150〜200倍）と優れたコスト効率を実現します。",
        ra_sol: "0.8% – 1.0% w/w（加温溶解で良好）",
        ra_apps: "食品・飲料、医薬品、ニュートラシューティカル・サプリメント、ペットフード、一般食品製造",
        rm_tag: "より高い甘度・プレミアム",
        rm_title: "レバウジオシドM シリーズ",
        rm_grades: "グレード：RM80 – RM99 (Reb M 80%–99%)",
        rm_desc: "Reb M（RM80〜RM99）は、砂糖に近いクリーンな甘味プロファイルとより高い甘度（蔗糖の300〜350倍）を実現。プレミアム食品・飲料、医薬品、サプリメント、ペットフードなどの用途に最適です。",
        rm_sensory: "砂糖に近いクリアな立ち上がり、少ない後引き",
        rm_apps: "プレミアム食品・飲料、医薬品、ニュートラシューティカル・サプリメント、ペットフード",
        sg_tag: "幅広い用途・高コスト効率",
        sg_title: "ステビオール配糖体（SG）シリーズ",
        sg_grades: "グレード：SG90 / SG95（E960標準・カスタム）",
        sg_desc: "標準化総配糖体（SG90 / SG95）。Reb A含有量を指定したRA40SG90・RA60SG90・RA40SG95・RA60SG95等のカスタム比率にも対応。食品・飲料から一般製造まで幅広い用途で使用され、用途の広さと比較的低い価格が特長です。",
        sg_custom: "Reb A含有量の指定可能：RA40SG90 / RA60SG90 / RA40SG95 / RA60SG95（その他比率もご相談可）",
        sg_apps: "幅広い食品・飲料用途——シロップ、乳製品、製パン、調味料、コスト最適化ブレンド",
        gsg_tag: "JECFA基準・優れた味質",
        gsg_title: "グルコシルステビオール配糖体（GSG）",
        gsg_grades: "酵素処理α-グルコシル化ステビオール配糖体",
        gsg_desc: "GSG95〜GSG99はJECFAの生産基準に厳格準拠して製造。より優れた水溶性（20%〜25% w/w）と蔗糖に近い優れた味質を実現し、全領域のプレミアム食品・飲料、医薬品、サプリメント、ペットフードに適しています。",
        gsg_sol: "20% – 25% w/w",
        gsg_potency: "蔗糖の180〜220倍（まろやかで蔗糖に近い味質）",
        gsg_stab: "酸性・高加熱・高Brixマトリクスで優れた安定性",
        gsg_apps: "全領域のプレミアム食品・飲料、医薬品、ニュートラシューティカル・サプリメント、ペットフード",
        gsg_reg: "JECFAの生産基準に厳格準拠して製造",
        stv_tag: "医薬品添加物",
        stv_title: "ステビオシド・一次抽出物シリーズ",
        stv_grades: "グレード：STV40 – STV90 (Stevioside 40%–90%)",
        stv_desc: "精製ステビオシド（STV40〜STV90）は、主に医薬品分野の医薬品添加物として供給され、安定した甘度と製剤における信頼性の高い性能が評価されています。",
        stv_blend: "医薬品添加物用途に適した安定甘度と相乗的マスキング",
        stv_apps: "医薬品添加物用途（主用途）、複配甘味料ブレンド",
        rd_tag: "プレミアム・クリーン甘味",
        rd_title: "レバウジオシドD シリーズ",
        rd_grades: "グレード：Reb D 95% / 97%",
        rd_desc: "高純度Reb D（95%〜97%）は、砂糖に近い丸みのあるクリーンな甘味が特長。プレミアム食品・飲料、医薬品、サプリメント、ペットフードに使用され、価格はSGやRAよりやや高めです。",
        rd_sensory: "砂糖のように丸い甘味、後味の残りが少ない",
        rd_apps: "プレミアム食品・飲料、医薬品、ニュートラシューティカル・サプリメント、ペットフード",
        cmp_eyebrow: "技術比較",
        cmp_h2: "ステビオール配糖体 選定マトリクス",
        cmp_desc: "FEECORE全6シリーズの物理化学的性質、官能的特徴、規制対応を一覧比較し、対象となる食品・飲料処方に最適なグレードを選定いただけます。",
        th_series: "シリーズ",
        th_assay: "純度（HPLC）",
        th_sweet: "蔗糖に対する甘度",
        th_taste: "味質・官能的プロファイル",
        th_sol: "水溶性（25°C）",
        th_apps: "主なB2B用途",
        th_reg: "規制対応",
        cmp_ra_taste: "クリーンな標準的立ち上がり、バランスの良い後味",
        cmp_ra_sol: "中〜良（約0.8〜1.0% w/w）",
        cmp_ra_apps: "食品・飲料・医薬品・サプリメント・ペットフードと幅広い",
        cmp_rm_taste: "蔗糖に近い優れた甘味曲線、苦味ほぼゼロ",
        cmp_rm_sol: "冷水でクリアに分散・溶解",
        cmp_rm_apps: "プレミアム食品・飲料、医薬品、サプリメント、ペットフード",
        cmp_sg_taste: "丸みのあるフルスペクトラム、Reb A含有量のカスタム可",
        cmp_sg_sol: "冷温両方の加工工程で良好",
        cmp_sg_apps: "幅広い食品・飲料用途、高コスト効率",
        cmp_gsg_assay: "95% – 99% グルコシルSG",
        cmp_gsg_taste: "まろやかで蔗糖に近い味質、JECFA基準製造",
        cmp_gsg_apps: "全領域プレミアム食品・飲料、医薬品、サプリメント、ペットフード",
        cmp_gsg_reg: "JECFA生産基準準拠",
        cmp_stv_assay: "40% – 90% ステビオシド",
        cmp_stv_taste: "医薬品添加物、製剤に安定した甘度",
        cmp_stv_sol: "中程度（ブレンド・加温系で最適）",
        cmp_stv_apps: "医薬品分野——添加物用途（主用途）",
        cmp_rd_taste: "砂糖に近い丸み、低苦味",
        cmp_rd_sol: "低〜中（乳製品・製菓に最適）",
        cmp_rd_apps: "プレミアム食品・飲料、医薬品、サプリメント、ペットフード、価格はSG・RAより高め",
        calc_eyebrow: "R&D処方支援ツール",
        calc_h2: "甘度換算・推定添加量シミュレーター",
        calc_desc: "食品科学・R&D担当者様向けに、6つのステビオール配糖体シリーズにおける砂糖代替時の推定添加量（mg/L・ppm）を算出します。最終的な官能調整はFEECOREのラボ評価サンプルでご支援いたします。",
        calc_lbl_series: "FEECORE製品シリーズを選択",
        calc_lbl_matrix: "対象となる食品・飲料マトリクス",
        calc_lbl_brix: "目標蔗糖甘度（%（w/v）または砂糖代替率）",
        calc_opt_bev: "RTD飲料・炭酸水・アイスティー",
        calc_opt_dairy: "乳製品・植物性ミルク・ヨーグルト",
        calc_opt_bakery: "ベーカリー・シリアル・製菓",
        calc_opt_syrup: "濃厚シロップ・調味ソース",
        calc_opt_gsg: "GSG — グルコシルステビオール配糖体（JECFA基準）",
        calc_opt_stv: "STV — ステビオシドシリーズ（STV40〜STV90）",
        calc_note: "※中性水系における標準的な相対甘度係数に基づく概算値です。実際の最適添加量はpH、酸味料、香料、併用甘味料等により異なります。",
        calc_out_dosage: "推定添加量",
        calc_out_ppm: "推定濃度",
        calc_btn: "このシリーズの評価サンプルを請求",
        tds_print: "仕様書を印刷",
        tds_req: "サンプルおよび正式TDSを請求",
        tds_heading_suffix: "（技術規格書プレビュー）",
        tds_grades: "商業グレード",
        tds_appearance: "外観",
        tds_ph_stab: "加熱・pH安定性",
        tds_moisture: "水分（乾燥減量）",
        tds_ash: "強熱残分",
        tds_heavy: "重金属規格値",
        tds_micro: "微生物規格値",
        tds_sensory: "官能的プロファイル",
        tds_apps: "推奨用途",
        tds_reg: "規制対応状況",
        tds_pkg: "B2B梱包仕様",
        tds_storage: "保管条件・賞味期限",
        tds_disclaimer: "※本資料は代表的な商業規格の概要です。正式なロット別COA、詳細TDS、SDS、アレルゲン声明書、規制ドシエは、商業またはR&Dお問い合わせ後にFEECORE技術・QA部門より発行いたします。"
      },
      applications: {
        crumb: "用途・応用",
        eyebrow: "食品・飲料への応用",
        h1: "商業食品マトリクスにおけるクリーンな砂糖削減",
        lead: "酸性炭酸飲料からUHT乳製品、焼き菓子、濃厚シロップまで、FEECOREのステビオール配糖体は味わいを最優先した商業スケールの低糖製品開発を支援します。",
        sec_eyebrow: "産業分野",
        sec_h2: "実際の食品・飲料製造工程に合わせて設計",
        sec_desc: "食品マトリクスごとに溶解性、pH、加熱条件、甘味立ち上がりの課題は異なります。6つの製品シリーズにより、用途に最適な配糖体プロファイルを的確に選定できます。",
        s1_eyebrow: "01 · 液体・飲料システム",
        s1_title: "飲料・RTD（Ready-to-Drink）",
        s1_desc: "飲料は世界最大のステビオール配糖体用途です。透明なスパークリングウォーター、低pH炭酸飲料、RTDお茶、機能性飲料には、クリアな溶解性と雑味のない後味が求められます。",
        s1_lbl_ser: "推奨シリーズ",
        s1_lbl_ph: "標準pH範囲",
        s1_ph_val: "2.5 – 4.5（酸性安定）",
        s1_p1: "フレーバー炭酸水",
        s1_p2: "炭酸清涼飲料",
        s1_p3: "RTDアイスティー",
        s1_p4: "粉末ドリンクミックス",
        s1_link: "飲料向け処方サンプルを請求",
        s2_eyebrow: "02 · エマルジョン・発酵乳製品",
        s2_title: "乳製品・植物性代替食品",
        s2_desc: "乳製品およびオーツ・アーモンド・大豆・ココナッツなどの植物性マトリクスには、UHT/HTST殺菌後も安定し、脂肪・たんぱく質・バニラや果実の風味と調和する配糖体が必要です。",
        s2_lbl_stab: "加工安定性",
        s2_stab_val: "UHT（145°C）・発酵工程でも安定",
        s2_p1: "フレーバーミルク・チョコレートミルク",
        s2_p2: "オーツ・アーモンド飲料",
        s2_p3: "ギリシャヨーグルト・攪拌ヨーグルト",
        s2_p4: "冷凍乳製品・アイスクリーム",
        s2_link: "乳製品向け評価サンプルを請求",
        s3_eyebrow: "03 · 加熱・高固形分システム",
        s3_title: "ベーカリー・製菓",
        s3_desc: "焼き菓子、コンパウンドコーティング、製菓における砂糖代替には、焼成・コンチング時の耐熱性に加え、アルロースやエリスリトール等の糖アルコール・食物繊維との優れた相乗効果が不可欠です。",
        s3_stab_val: "高温焼成・コンチング安定",
        s3_p1: "低糖質ベーカリー・焼き菓子",
        s3_p2: "チョコレート・コーティング",
        s3_p3: "ベーカリーグレーズ・フィリング",
        s3_p4: "チューインガム・ミント菓子",
        s3_link: "製菓・ベーカリー向けサンプルを請求",
        s4_eyebrow: "04 · 特殊栄養・業務用処方",
        s4_title: "ニュートリション・シロップ・業務用ブレンド",
        s4_desc: "プロテインパウダー、臨床栄養、濃厚飲料シロップ、調味ソース、卓上甘味料システムでは、たんぱく質の苦味マスキングと高濃度での結晶析出防止が大きな強みとなります。",
        s4_lbl_adv: "主な利点",
        s4_adv_val: "苦味マスキングと高い溶解性",
        s4_p1: "プロテイン・スポーツ栄養パウダー",
        s4_p2: "濃厚シロップ",
        s4_p3: "ソース・調味料",
        s4_p4: "卓上・バルクブレンド",
        s4_link: "栄養・ブレンド向けサンプルを請求",
        mat_eyebrow: "R&D技術セレクター",
        mat_h2: "製品開発者向け食品マトリクス処方ガイド",
        mat_desc: "対象の食品カテゴリーを選択すると、推奨FEECOREシリーズの組み合わせ、標準的な開始添加量、加熱・pH安定性、技術処方のポイントを確認できます。",
        tab_sparkling: "炭酸・RTD飲料",
        tab_plantmilk: "乳製品・植物性ミルク",
        tab_yogurt: "発酵ヨーグルト",
        tab_bakery: "ベーカリー・製菓",
        tab_nutrition: "プロテイン・栄養パウダー",
        tab_syrup: "シロップ・卓上ブレンド",
        mat_note_title: "技術処方ノート",
        mat_btn_sample: "この用途のR&Dサンプルを請求",
        mat_btn_calc: "甘度・添加量シミュレーターを開く",
        mat_lbl_series: "推奨FEECOREシリーズ",
        mat_lbl_dosage: "標準的な開始添加量",
        mat_lbl_stab: "加工・pH安定性",
        mat_lbl_docs: "提供書類",
        mat_docs_val: "TDS、SDS、ロット別COA、規制適合声明書",
        cta_eyebrow: "技術コラボレーション",
        cta_h2: "甘味曲線や安定性の最適化にお困りですか？",
        cta_p: "FEECOREは、米国、カナダ、および世界市場の食品科学者、フレーバーハウス、購買チームと直接連携し、パイロットサンプルと技術データによるスムーズな商業化を支援します。",
        cta_btn1: "処方について相談する",
        cta_btn2: "全6シリーズを比較"
      },
      contact: {
        crumb: "お問い合わせ",
        eyebrow: "B2B商業・技術お問い合わせ",
        h1: "FEECOREへのお問い合わせ",
        lead: "ステビオール配糖体のお見積り、ラボ評価サンプル、規格書、グローバル供給体制について、当社の営業・R&D・規制専門チームまでお気軽にご相談ください。",
        d1_title: "米国・カナダ 商業営業デスク",
        d1_p: "北米の食品・飲料メーカー、受託加工会社、原料流通企業様向けに、迅速なサンプル発送、FDA GRAS／カナダ保健省対応資料、ボリューム見積りを専任サポートいたします。",
        d1_m1: "商業お問い合わせ：sales@feecore.com",
        d1_m2: "R&Dサンプル窓口：samples@feecore.com",
        d2_title: "国際輸出・規制業務デスク",
        d2_p: "欧州、中南米、アジア太平洋を含む世界市場へのB2B供給、輸出書類、EU E960／JECFAドシエ、SDS、分析証明書（COA）の発行を一括サポートします。",
        d2_m1: "グローバル供給：export@feecore.com",
        d2_m2: "品質保証・規制：qa@feecore.com",
        note_h4: "迅速なお見積り・サンプル提供のために",
        note_p: "対象用途（炭酸飲料、植物性ミルク、ベーカリーグレーズ等）、ご希望の製品シリーズ（<strong>RA、RM、SG、GSG、STV、RD</strong>）、想定必要量、仕向国をお知らせいただくことで、通常1〜2営業日以内に最適な仕様と回答をご案内いたします。",
        form_h2: "B2Bお問い合わせ・サンプル・資料請求フォーム",
        form_p: "製品サンプル、技術仕様書（TDS/SDS/COA）、規制資料、または商業価格をご希望の場合は以下にご入力ください。（* は必須項目です）",
        lbl_name: "お名前 *",
        ph_name: "例：田中 健司",
        err_name: "お名前をご入力ください。",
        lbl_title: "役職・部署名",
        ph_title: "例：R&D研究員 / 購買担当",
        lbl_email: "ビジネスメールアドレス *",
        ph_email: "name@company.co.jp",
        err_email: "有効なメールアドレスをご入力ください。",
        lbl_company: "会社名・組織名 *",
        ph_company: "例：太平洋飲料株式会社",
        err_company: "会社名・組織名をご入力ください。",
        lbl_region: "国・対象市場 *",
        opt_region_0: "対象市場を選択してください",
        opt_region_us: "米国",
        opt_region_ca: "カナダ",
        opt_region_eu: "EU / 英国",
        opt_region_ap: "アジア太平洋（日本・韓国含む）",
        opt_region_la: "中南米",
        opt_region_me: "中東・アフリカ",
        opt_region_ot: "その他の国際市場",
        err_region: "対象市場を選択してください。",
        lbl_purpose: "お問い合わせ種別 *",
        opt_purp_0: "ご希望の種別を選択してください",
        opt_purp_sample: "R&D評価サンプルの請求",
        opt_purp_tds: "TDS / SDS / COA 技術資料の請求",
        opt_purp_price: "商業価格・バルク供給のお見積り",
        opt_purp_reg: "規制・コンプライアンスに関する相談",
        opt_purp_tech: "技術処方サポートの依頼",
        err_purpose: "お問い合わせ種別を選択してください。",
        lbl_series: "ご関心のあるステビオール配糖体シリーズ（複数選択可）",
        lbl_vol: "想定必要量・プロジェクト規模",
        opt_vol_1: "R&D・パイロット評価（1〜25 kg）",
        opt_vol_2: "商業化初期（25〜250 kg）",
        opt_vol_3: "工業供給（250 kg〜5トン）",
        opt_vol_4: "大規模取引（5トン超）",
        opt_vol_5: "情報収集・規格検討段階",
        lbl_msg: "用途詳細・プロジェクト要件 *",
        ph_msg: "対象となる食品・飲料の種類、目標とする砂糖削減率、必要サンプル量、ご希望規格などをお聞かせください...",
        err_msg: "お問い合わせ内容または用途要件をご入力ください。",
        consent: "本依頼が企業・組織による正式なビジネス問い合わせであり、FEECOREからの連絡を受けることに同意します。",
        resp_note: "標準B2B回答目安：1〜2営業日以内",
        btn_submit: "B2Bお問い合わせを送信",
        conf_badge: "お問い合わせ受付完了",
        conf_h3: "FEECOREへのお問い合わせありがとうございます",
        conf_p: "B2Bご依頼を受け付け、担当の地域営業・技術チームへ転送いたしました。下記の受付内容をご控えください。",
        conf_ref: "受付番号",
        conf_name: "ご担当者・会社名",
        conf_email: "メールアドレス",
        conf_region: "対象市場",
        conf_purpose: "お問い合わせ種別",
        conf_series: "ご選択シリーズ",
        conf_series_general: "製品全般に関するお問い合わせ",
        conf_vol: "プロジェクト規模",
        btn_print: "受付内容を印刷",
        btn_another: "別のお問い合わせを送信"
      },
      dynamic: {
        calc_guidance: {
          beverage: "透明なRTD飲料では、酸味料を添加する前に60°C程度の温水でステビオール配糖体を事前溶解させることで、保存中の白濁を防ぎ透明感を確保できます。Reb Mや果汁・ポリオール（10〜20%）と併用すると砂糖に近いキレのあるコクが得られます。",
          dairy: "乳製品や植物性ミルクでは、殺菌・UHT工程の前に添加することで均一に分散します。Reb MやGSGに1〜2%のイヌリンやエリスリトールを組み合わせると、乳脂肪らしいコクと自然な甘味の立ち上がりが再現できます。",
          bakery: "製パン・製菓では、高甘度ステビオール配糖体にアルロース、エリスリトール、難消化性デキストリン等の増量剤を併用します。GSGおよびRDは焼成温度でも安定し、グレーズ溶解性にも優れています。",
          syrup: "濃厚シロップやソースでは、20%〜25% w/wの溶解性を持つGSGが保存中の結晶析出を防ぎます。RAやSG90/SG95と天然フレーバーモジュレーターを組み合わせることで、クリーンで経済的な甘味曲線を実現できます。"
        },
        products: {
          RA: { name: "レバウジオシドA シリーズ", grades: "RA40 – RA99 (Reb A 40%–99%)", assay: "40% – 99% レバウジオシドA（HPLC・無水換算）", sweetness: "蔗糖の150〜200倍", sensory: "クリーンな甘味立ち上がり、高添加時もバランス良好な標準品", solubility: "中〜良（25°Cで0.8〜1.0% w/w、温水で速やかに溶解）", phStability: "pH 2.5〜8.0で非常に安定、120°C / 4時間の加熱に耐性", applications: "食品・飲料、医薬品・ニュートラシューティカル処方、ペットフード、卓上ブレンド、シリアル、ソース", regulatory: "米国FDA GRAS · カナダ保健省認可 · EU E960 · JECFA / FCC 準拠", appearance: "白色〜類白色の微細結晶性粉末", moisture: "≤5.0%（乾燥減量）", ash: "≤1.0%（強熱残分）", heavyMetals: "鉛（Pb）≤1.0 ppm · ヒ素（As）≤1.0 ppm · カドミウム（Cd）≤1.0 ppm · 水銀（Hg）≤0.1 ppm", microbiology: "一般生菌数 ≤1,000 CFU/g · 酵母・カビ ≤100 CFU/g · 大腸菌・サルモネラ陰性", packaging: "1 kgアルミラミネート袋（R&Dサンプル）／ 20 kg・25 kgファイバードラム（二重PE内袋）", storage: "直射日光を避け冷暗所・乾燥密閉保管（賞味期限24ヶ月）" },
          RM: { name: "レバウジオシドM シリーズ", grades: "RM80 – RM99 (Reb M 80%–99%)", assay: "80% – 99% レバウジオシドM（HPLC・無水換算）", sweetness: "蔗糖の300〜350倍", sensory: "蔗糖に最も近い甘味時間曲線、苦味や甘草様後味がほぼゼロ", solubility: "透明飲料系で白濁なく冷水にクリーン分散", phStability: "酸性RTD飲料（pH 2.5〜7.5）および低温殺菌で優れた安定性", applications: "プレミアム食品・飲料、医薬品・ニュートラシューティカル処方、ペットフード、乳製品、植物性ミルク", regulatory: "米国FDA GRAS · カナダ保健省認可 · EU E960 · JECFA 準拠", appearance: "純白色の微細結晶性粉末", moisture: "≤5.0%（乾燥減量）", ash: "≤1.0%（強熱残分）", heavyMetals: "鉛（Pb）≤1.0 ppm · ヒ素（As）≤1.0 ppm · カドミウム（Cd）≤1.0 ppm · 水銀（Hg）≤0.1 ppm", microbiology: "一般生菌数 ≤1,000 CFU/g · 酵母・カビ ≤100 CFU/g · 大腸菌・サルモネラ陰性", packaging: "1 kgアルミラミネート袋（R&Dサンプル）／ 20 kg・25 kgファイバードラム（二重PE内袋）", storage: "直射日光を避け冷暗所・乾燥密閉保管（賞味期限24ヶ月）" },
          SG: { name: "ステビオール配糖体（SG）シリーズ", grades: "SG90 / SG95（RA含有指定：RA40SG90・RA60SG90・RA40SG95・RA60SG95）", assay: "90% – 95% 総ステビオール配糖体（HPLC・乾燥換算）", sweetness: "蔗糖の150〜180倍", sensory: "バランスの取れたフルスペクトラム甘味、最適曲線への比率調整可能", solubility: "標準的な冷温食品加工工程で良好な水溶性", phStability: "UHT、焼成、レトルト工程における高い耐熱・pH安定性（pH 3.0〜8.0）", applications: "幅広い用途：飲料シロップ、乳製品、製パン、調味料、一般食品製造", regulatory: "米国FDA GRAS · カナダ保健省認可 · EU E960 · FCC / JECFA 準拠", appearance: "白色の微細結晶性粉末", moisture: "≤5.0%（乾燥減量）", ash: "≤1.0%（強熱残分）", heavyMetals: "鉛（Pb）≤1.0 ppm · ヒ素（As）≤1.0 ppm · カドミウム（Cd）≤1.0 ppm · 水銀（Hg）≤0.1 ppm", microbiology: "一般生菌数 ≤1,000 CFU/g · 酵母・カビ ≤100 CFU/g · 大腸菌・サルモネラ陰性", packaging: "1 kgアルミラミネート袋（R&Dサンプル）／ 25 kgファイバードラム（二重PE内袋）", storage: "直射日光を避け冷暗所・乾燥密閉保管（賞味期限24ヶ月）" },
          GSG: { name: "グルコシルステビオール配糖体（GSG）シリーズ", grades: "GSG95〜GSG99 酵素α-グルコシル化SG（カスタムDE・純度対応）", assay: "95% – 99% 総グルコシルステビオール配糖体（HPLC／酵素規格）", sweetness: "蔗糖の180〜220倍", sensory: "速い甘味立ち上がり、丸いコク、脱苦処理によるベタつかないクリーンな後味", solubility: "良好（25°Cの水に20%〜25% w/w）", phStability: "高固形分シロップ、酸性飲料、高温焼成で卓越した安定性", applications: "プレミアム食品・飲料、医薬品・ニュートラシューティカル処方、ペットフード、シロップ、グレーズ、製菓", regulatory: "JECFAの生産基準に厳格準拠。市場別の技術・規制ドシエを提供", appearance: "白色の流動性微細粉末", moisture: "≤6.0%（乾燥減量）", ash: "≤1.0%（強熱残分）", heavyMetals: "鉛（Pb）≤1.0 ppm · ヒ素（As）≤1.0 ppm · カドミウム（Cd）≤1.0 ppm · 水銀（Hg）≤0.1 ppm", microbiology: "一般生菌数 ≤1,000 CFU/g · 酵母・カビ ≤100 CFU/g · 大腸菌・サルモネラ陰性", packaging: "1 kgアルミラミネート袋（R&Dサンプル）／ 25 kgファイバードラム（二重PE内袋）", storage: "直射日光を避け冷暗所・乾燥密閉保管（賞味期限24ヶ月）" },
          STV: { name: "ステビオシド・一次抽出物シリーズ", grades: "STV40 – STV90 (Stevioside 40%–90%)", assay: "40% – 90% ステビオシド（HPLC・無水換算）", sweetness: "蔗糖の約180倍", sensory: "安定した約180倍の甘度。医薬品処方、相乗的マスキング、複配甘味料に最適", solubility: "中程度の水溶性、ドライブレンド・増粘系・加温工程で最適化", phStability: "一般食品加工のpH 3.5〜8.0および加熱工程で安定", applications: "医薬品添加物処方（主用途）、複配甘味料ブレンド、業務用システム", regulatory: "米国FDA GRAS（高純度ステビオール配糖体成分）· カナダ保健省認可 · JECFA / E960", appearance: "白色〜淡クリーム色の微細結晶性粉末", moisture: "≤5.0%（乾燥減量）", ash: "≤1.0%（強熱残分）", heavyMetals: "鉛（Pb）≤1.0 ppm · ヒ素（As）≤1.0 ppm · カドミウム（Cd）≤1.0 ppm · 水銀（Hg）≤0.1 ppm", microbiology: "一般生菌数 ≤1,000 CFU/g · 酵母・カビ ≤100 CFU/g · 大腸菌・サルモネラ陰性", packaging: "1 kgアルミラミネート袋（R&Dサンプル）／ 25 kgファイバードラム（二重PE内袋）", storage: "直射日光を避け冷暗所・乾燥密閉保管（賞味期限24ヶ月）" },
          RD: { name: "レバウジオシドD シリーズ", grades: "Reb D 95% / 97%", assay: "≥95.0% – 97.0% レバウジオシドD（HPLC・無水換算）", sweetness: "蔗糖の200〜250倍", sensory: "砂糖に近いクリーンで丸みのある甘味、苦味や後味の残りが顕著に少ない", solubility: "冷水では低〜中程度、UHT乳製品・製菓・Reb M/D併用系で最適", phStability: "低温殺菌／UHT乳製品、チョコレートコンチング、ベーカリーフィリングで高安定", applications: "プレミアム食品・飲料、医薬品・ニュートラシューティカル処方、ペットフード、製菓、乳製品", regulatory: "米国FDA GRAS · カナダ保健省認可 · EU E960 · JECFA 準拠", appearance: "純白色の結晶性粉末", moisture: "≤5.0%（乾燥減量）", ash: "≤1.0%（強熱残分）", heavyMetals: "鉛（Pb）≤1.0 ppm · ヒ素（As）≤1.0 ppm · カドミウム（Cd）≤1.0 ppm · 水銀（Hg）≤0.1 ppm", microbiology: "一般生菌数 ≤1,000 CFU/g · 酵母・カビ ≤100 CFU/g · 大腸菌・サルモネラ陰性", packaging: "1 kgアルミラミネート袋（R&Dサンプル）／ 20 kg・25 kgファイバードラム（二重PE内袋）", storage: "直射日光を避け冷暗所・乾燥密閉保管（賞味期限24ヶ月）" }
        },
        matrix: {
          sparkling: { title: "スパークリングウォーター・酸性RTD飲料", desc: "低pH飲料（pH 2.5〜3.8）には、高い透明感、素早いクリーンな甘味立ち上がり、炭酸冷温下での苦味ゼロが求められます。より高い甘度と砂糖に近いクリーンなプロファイルを持つReb Mが、風味の透明感に最適なプレミアム選択です。", series: "RM（主剤）· RA / GSG（併用・相乗）", dosage: "25 – 90 mg/L（0.0025% – 0.009%）", stability: "酸性安定 pH 2.5 – 4.5 · 低温殺菌・ホットフィル対応", tip: "RMを50〜60°Cで事前溶解するか、少量のReb Dと併用することで苦味を完全に抑えつつ処方コストを最適化できます。" },
          plantmilk: { title: "乳製品・植物性ミルクシステム", desc: "オーツ、アーモンド、大豆、牛乳の各マトリクスは脂質・たんぱく質含量によって異臭の隠蔽挙動が異なります。UHT殺菌後も金属的な後味を出さずに穀物やバニラの香りと調和する必要があります。", series: "RM & RD（主剤）· GSG（コク・溶解性）", dosage: "60 – 180 mg/L", stability: "UHT（135–145°C / 3–5秒）およびHTST殺菌で安定", tip: "RM/RDに水溶性食物繊維または1〜1.5%のエリスリトールを併用すると、乳製品らしい豊かなコクとすっきりした後味が得られます。" },
          yogurt: { title: "発酵ヨーグルト・発酵乳製品", desc: "発酵によりpHが下がり酸味が際立つため、乳酸の酸味と調和する滑らかなピークを持つ甘味料が必要です。酵素修飾GSGおよびReb Dは攪拌ヨーグルトや果肉ソース入り製品で優れた性能を発揮します。", series: "GSG & RM（主剤）· RD（酸味バランス）", dosage: "80 – 220 mg/kg", stability: "発酵、ホモジナイズ、冷蔵保存を通じて安定", tip: "果肉プレパレーションにGSGを配合するとざらつきを防ぎ、低脂肪ギリシャヨーグルトや植物性ヨーグルトにクリーンな甘味を付与できます。" },
          bakery: { title: "ベーカリー・シリアル・製菓", desc: "焼き菓子やコーティングは強い乾熱を受け、高甘度に加えて砂糖の体積・質感を補う増量剤との併用が不可欠です。Reb DとGSGはクリアな甘味と耐熱性を両立します。", series: "RD & GSG（主剤）· RA / SG（コスト最適化）", dosage: "120 – 450 mg/kg（増量剤と併用）", stability: "オーブン焼成（表面180°C超）およびコンチング工程で安定", tip: "RDまたはGSGをアルロースやエリスリトールと組み合わせることで、焼き色、サクッとした食感、口溶けの良いコーティングを維持できます。" },
          nutrition: { title: "機能性ニュートリション・プロテインパウダー", desc: "植物性およびホエイプロテイン粉末は固有の苦味を持ちます。SGとRMを精密に配合することで、粉末ドリンクやRTDシェイクにおけるプロテイン苦味を効果的にマスキングします。", series: "SG & RM（主剤）· GSG（コク・溶解性）", dosage: "150 – 400 mg / 食", stability: "ドライブレンド安定性・長期保存性に優れる（24ヶ月以上）", tip: "豆類やホエイプロテインの苦味ピークより前に甘味曲線が立つようSG/RM比率を設計することで、全体の飲みやすさが大幅に向上します。" },
          syrup: { title: "濃厚シロップ・卓上甘味料システム", desc: "工業用飲料ベース、デザートシロップ、業務用卓上ブレンドには、高い水溶性と結晶析出や沈殿を起こさない冷凍耐性・常温保存安定性が求められます。", series: "GSG（JECFA基準）· RA / SG90/SG95（卓上ブレンド）", dosage: "濃厚ベース中 200 – 800 mg/L", stability: "高溶解性（GSGは20%〜25% w/w）· 常温長期保存安定", tip: "GSGを使用することで、長期保存でも析出ゼロの高濃度液体シロップをクリアな粘度のまま調製できます。" }
        }
      }
    },

    ko: {
      meta: {
        title_home: "FEECORE | 스테비올 배당체 국제 B2B 식품원료 공급업체",
        title_about: "회사 소개 | FEECORE — Advancing Ingredients. Nourishing Life.",
        title_products: "제품 안내 | 6대 스테비올 배당체 시리즈 (RA, RM, SG, GSG, STV, RD) — FEECORE",
        title_applications: "식품·음료 응용 분야 | FEECORE 스테비올 배당체",
        title_contact: "문의하기 | B2B 견적·R&D 샘플·기술자료 요청 — FEECORE"
      },
      common: {
        utility_region: "글로벌 B2B 원료 공급 · 미국 · 캐나다 · 전 세계",
        utility_reg: "규제 및 품질 기준",
        utility_tds: "TDS / SDS / COA 요청",
        utility_sample: "R&D 샘플 요청",
        lang_label: "언어",
        nav_home: "홈",
        nav_about: "회사 소개",
        nav_products: "제품 안내",
        nav_applications: "적용 분야",
        nav_contact: "문의하기",
        cta_header: "샘플 및 견적 요청",
        mobile_menu: "메뉴 열기/닫기",
        footer_desc: "전 세계 식품 및 음료 제조사에 고순도 스테비올 배당체 원료를 공급하는 국제 B2B 식품원료 전문 기업입니다.",
        footer_company: "회사 정보",
        footer_products: "제품 시리즈",
        footer_desks: "B2B 사업·기술 데스크",
        footer_desk_na_title: "미국·캐나다 사업 데스크",
        footer_desk_na_sub: "식품·음료 제조사, 위탁생산 및 원료 유통업체 대상",
        footer_desk_intl_title: "국제 수출 및 품질보증(QA)",
        footer_desk_intl_sub: "전 세계 공급, 규제 대응 자료 및 기술 샘플 지원",
        footer_req_sample: "R&D 샘플 요청",
        footer_req_tds: "TDS / SDS / COA 요청",
        footer_copyright: "© 2026 FEECORE Ingredients. All rights reserved. 글로벌 B2B 스테비올 배당체 공급업체.",
        footer_slogan: "Advancing Ingredients. Nourishing Life.",
        view_specs: "규격 상세 보기"
      },
      home: {
        badge: "국제 B2B 식품원료 공급업체",
        h1: "진보된 원료로,<br><span>더 건강한 삶을.</span>",
        lead: "스테비아 기술과 제조에 중점을 두고 Reb A, Reb M, SG, GSG 및 특수 등급을 포함한 포괄적인 스테비올 배당체 라인업으로 다양한 배합 수요를 지원합니다.",
        cta_explore: "6대 제품 시리즈 살펴보기",
        cta_samples: "샘플 및 TDS 요청",
        comp_fda: "미국 FDA GRAS 준수",
        comp_hc: "캐나다 보건부(Health Canada) 허용",
        comp_eu: "EU E960·JECFA 규격 준수",
        comp_hplc: "HPLC 순도 40%~99%",
        spec_label: "표준화 순도",
        spec_value: "40% – 99% HPLC",
        spec_sub: "제로칼로리 · 로트별 COA 검증",
        leaf_hint: "인터랙티브 성분 탐색 · 잎의 포인트를 클릭하세요",
        leaf_badge: "40%–99% HPLC",
        leaf_sweet_suffix: "자당 대비",
        leaf_solubility: "용해도",
        leaf_step_prefix: "시리즈",
        leaf_prev: "이전 성분",
        leaf_next: "다음 성분",
        photo_leaf_alt: "스테비올 배당체 추출을 위해 재배된 신선한 스테비아 레바우디아나 잎",
        photo_powder_alt: "식품 및 음료 제조용 고순도 백색 스테비아 추출 분말",
        inset_title: "정제 스테비아 추출 분말",
        inset_sub: "RA, RM, SG, GSG, STV 및 RD 시리즈",
        trust1_title: "글로벌 규제 대응",
        trust1_desc: "미국 FDA GRAS, 캐나다 보건부, EU E960, FCC, JECFA 기준에 부합합니다.",
        trust2_title: "분석 QC 관리",
        trust2_desc: "HPLC 배당체 조성 분석, 중금속, 잔류용매 및 미생물 검사를 철저히 수행합니다.",
        trust3_title: "R&D부터 대량 생산까지",
        trust3_desc: "1kg 알루미늄 호일 R&D 시료 팩부터 수톤 규모의 상업 공급까지 대응합니다.",
        trust4_title: "북미 및 글로벌 공급",
        trust4_desc: "미국, 캐나다 및 전 세계 바이어를 위한 전담 B2B 영업 및 기술 지원을 제공합니다.",
        prod_eyebrow: "스테비올 배당체 포트폴리오",
        prod_h2: "산업용 배합을 위해 설계된 6대 전문 제품 시리즈",
        prod_desc: "업계 표준 레바우디오사이드 A부터 차세대 레바우디오사이드 M, 고용해성 글루코실 스테비올 배당체까지 일관된 감미 곡선과 투명한 규격의 당류 저감 솔루션을 제공합니다.",
        tag_ra: "폭넓은 적용 분야",
        name_ra: "레바우디오사이드 A (Rebaudioside A)",
        desc_ra: "Reb A(RA40–RA99). 식품·음료, 제약, 건강기능식품, 반려동물 사료 등 폭넓은 분야에서 사용되며 깔끔하고 안정적인 단맛(약 150~200배)을 제공합니다.",
        tag_rm: "더 높은 감미·프리미엄",
        name_rm: "레바우디오사이드 M (Rebaudioside M)",
        desc_rm: "더 높은 감미의 Reb M(RM80–RM99, 300~350배). 설탕에 가까운 깔끔한 단맛으로 프리미엄 식품·음료, 제약, 건강기능식품, 반려동물 사료에 적합합니다.",
        tag_sg: "폭넓은 용도·원가 효율",
        name_sg: "스테비올 배당체 (Steviol Glycosides)",
        desc_sg: "표준화 총 배당체(SG90 / SG95, Reb A 비율 맞춤 가능). 적용 범위가 넓고 가격이 비교적 낮습니다.",
        tag_gsg: "JECFA 기준·뛰어난 맛",
        name_gsg: "글루코실 스테비올 배당체 (GSG)",
        desc_gsg: "JECFA 기준 준수 생산 GSG95–GSG99. 더 나은 수용해도(20%~25% w/w)와 설탕에 가까운 맛으로 전 영역의 프리미엄 용도에 적합합니다.",
        tag_stv: "의약품 부형제",
        name_stv: "스테비오사이드 시리즈 (Stevioside)",
        desc_stv: "정제 스테비오사이드(STV40–STV90). 주로 제약 분야의 의약품 부형제로 사용됩니다.",
        tag_rd: "프리미엄·깔끔한 단맛",
        name_rd: "레바우디오사이드 D (Rebaudioside D)",
        desc_rd: "고순도 Reb D(95%~97%). 깔끔하고 둥근 단맛으로 프리미엄 식품·음료, 제약, 건강기능식품, 반려동물 사료에 사용되며 가격은 SG나 RA보다 다소 높습니다.",
        lbl_purity: "순도 (HPLC)",
        lbl_sweetness: "감미도",
        lbl_solubility: "용해도",
        btn_compare: "6대 제품 시리즈 비교하기",
        btn_custom_specs: "맞춤 규격 및 R&D 샘플 요청",
        about_eyebrow: "FEECORE 소개",
        about_h2: "식물 원료 통합 소싱과 정밀 분석 기술의 결합",
        about_p: "FEECORE는 신뢰할 수 있는 원료, 기술 전문성, 장기적 파트너십이 지속 가능한 성장의 기반이라고 믿습니다.",
        topcta_eyebrow: "FEECORE에 오신 것을 환영합니다",
        topcta_h2: "스테비올 배당체 전문 기업, 천연 감미를 향한 약속",
        topcta_p: "FEECORE는 글로벌 식품·음료 산업을 위한 고품질 천연 감미 원료의 개발, 생산, 공급에 주력하는 스테비올 배당체 전문 기업입니다.",
        topcta_btn1: "FEECORE 소개",
        topcta_btn2: "제품 살펴보기",
        rotary_hint: "자동 회전 쇼케이스 · 사진 또는 다이얼을 클릭해 탐색",
        rotary_auto_on: "자동 회전 일시정지",
        rotary_auto_off: "자동 회전 시작",
        rotary_prev: "이전 사진",
        rotary_next: "다음 사진",
        rotary_pause_badge: "일시정지",
        rotary_auto_badge: "자동",
        about_btn: "FEECORE 자세히 알아보기",
        slides: {
          s1: {
            tag: "01 · 농업 원료 소싱",
            short: "재배 관리",
            title: "체계적인 스테비아 레바우디아나 재배",
            desc: "FEECORE는 엄격한 농업 관리 기준을 준수하는 협력 농가와 함께 엄선된 스테비아 레바우디아나 품종을 재배합니다. 잎의 배당체 함량이 최고조에 달하는 최적 시기에 수확하여 첫 단계부터 일관된 감미 품질과 추적성을 확보합니다.",
            h1: "농장부터 제품 로트까지 완전한 추적성 확보",
            h2: "높은 Reb A 및 Reb M 수율을 위한 수확 시기 관리",
            h3: "낮은 농약 잔류 및 지속 가능한 농업 기준 준수",
            cta: "6대 제품 시리즈 살펴보기",
            href: "products.html"
          },
          s2: {
            tag: "02 · 식물 추출 공정",
            short: "수용 추출",
            title: "천연 스테비아 잎 수확 및 식품 등급 추출",
            desc: "수확·건조된 스테비아 잎을 식품 등급의 물로 온화하게 추출하고 여과합니다. 엽록소, 식물 섬유, 이취 성분을 효과적으로 제거하여 산업용 식품 배합에 적합한 깨끗한 천연 스테비올 배당체 프로파일을 분리합니다.",
            h1: "식품 등급 온화한 수용 추출 공정",
            h2: "엽록소 및 식물성 불순물의 효과적인 제거",
            h3: "정밀 정제에 적합한 균일한 1차 추출물 품질",
            cta: "공급망 개요 보기",
            href: "about.html#regulatory"
          },
          s3: {
            tag: "03 · 고순도 정제",
            short: "정제 분말",
            title: "다단계 크로마토그래피 정제",
            desc: "첨단 수지 크로마토그래피와 제어된 재결정 공정을 통해 식물 추출물을 순백의 고순도 결정성 스테비올 배당체 분말로 정제합니다. RA, RM, SG, GSG, STV, RD 전 시리즈에서 우수한 용해도와 순도를 실현합니다.",
            h1: "HPLC 순도 40%~99% 표준화 품질",
            h2: "깔끔하게 용해되는 순백 결정성 미세 분말",
            h3: "효소 α-글루코실화(GSG 시리즈) 대응 가능",
            cta: "제품 규격 비교하기",
            href: "products.html#comparison"
          },
          s4: {
            tag: "04 · HPLC 분석 검증",
            short: "HPLC 분석",
            title: "고성능 액체 크로마토그래피(HPLC) 정밀 분석",
            desc: "모든 생산 로트에 HPLC 분석을 실시하여 개별 스테비올 배당체 조성을 정밀하게 정량합니다. FCC, JECFA, EU E960 규격에 따라 순도와 감미도를 검증하여 로트 간 일관성을 보장합니다.",
            h1: "RA, RM, SG, GSG, STV, RD 개별 조성 분석",
            h2: "로트 간 감미도 편차를 최소화한 품질 관리",
            h3: "FCC, JECFA 및 EU E960 규격 부합 검증",
            cta: "TDS / SDS / COA 요청",
            href: "contact.html?type=tds"
          },
          s5: {
            tag: "05 · 품질보증·규제 준수",
            short: "품질 관리",
            title: "엄격한 품질보증 및 글로벌 규제 지원",
            desc: "출하 전 QC 전문 인력이 중금속, 잔류용매, 미생물 안전성 검사를 종합적으로 수행합니다. 미국, 캐나다 및 전 세계 제조사에 감사와 구매 심사에 즉시 활용할 수 있는 완벽한 로트 문서를 제공합니다.",
            h1: "중금속, 잔류용매 및 미생물 안전성 검증",
            h2: "로트 번호가 명시된 COA, TDS, SDS, 알레르겐 문서",
            h3: "미국 FDA GRAS 및 캐나다 보건부 기준 부합",
            cta: "글로벌 규제 기준 보기",
            href: "about.html#regulatory"
          },
          s6: {
            tag: "06 · R&D 배합 지원",
            short: "R&D 지원",
            title: "식품·음료 배합 처방 및 안정성 기술 협력",
            desc: "원료 공급을 넘어 FEECORE는 식품·음료 R&D 팀에 평가 샘플, 감미 곡선 조율, 용해도 및 열·pH 안정성 가이드를 제공하여 파일럿 시험부터 상업 생산까지 안정적인 확장을 지원합니다.",
            h1: "용도별 감미 곡선 및 풍미 조화 기술 자문",
            h2: "산성 음료, UHT 살균, 고온 베이킹 안정성 가이드",
            h3: "파일럿 평가용 1kg 알루미늄 호일 샘플 팩 지원",
            cta: "R&D 평가 샘플 요청",
            href: "contact.html?type=sample"
          }
        },
        app_eyebrow: "산업별 적용 분야",
        app_h2: "현대 식품 및 음료 제조를 위한 맞춤 배합 솔루션",
        app_desc: "6대 스테비올 배당체 시리즈는 풍미의 투명성, 저장 안정성, 생산 경제성을 저해하지 않으면서 클린라벨 당류 저감을 실현하도록 지원합니다.",
        app1_title: "음료 및 RTD 시스템",
        app1_desc: "높은 투명도와 산 안정성이 요구되는 탄산수, 탄산음료, 아이스티, 기능성 음료에 적합합니다.",
        app2_title: "유제품 및 식물성 대체유",
        app2_desc: "UHT 처리 후에도 부드러운 목넘김을 유지하는 가향 우유, 요거트, 귀리·아몬드 음료, 냉동 디저트.",
        app3_title: "베이커리 및 제과",
        app3_desc: "열안정성이 뛰어난 저당 베이커리, 초콜릿 코팅, 필링, 츄잉껌 및 영양바에 최적화되어 있습니다.",
        app4_title: "영양식 및 복합 배합",
        app4_desc: "스포츠 영양 파우더, 단백질 보충제, 농축 시럽, 소스 및 테이블톱 감미료 시스템에 적합합니다.",
        app_btn: "적용 및 배합 가이드 보기",
        qa_eyebrow: "품질보증 및 규제 신뢰성",
        qa_h2: "글로벌 공급망을 위한 로트 간 일관된 품질",
        qa_p: "식품 제조사는 감미도 편차, 용해 시 탁도, 규제 문서 누락을 용납할 수 없습니다. FEECORE는 북미 및 국제 시장으로 출하되는 모든 로트에 엄격한 분석 출하 기준을 적용합니다.",
        qa_box1_title: "완벽한 규제·기술 문서 구비",
        qa_box1_desc: "QA 심사에 즉시 대응할 수 있는 로트별 성적서(COA), 기술규격서(TDS), SDS, 알레르겐 진술서를 완비합니다.",
        qa_box2_title: "대상 시장별 규제 준수",
        qa_box2_desc: "미국 FDA GRAS, 캐나다 보건부 허용 감미료 목록, EU E960, FCC, JECFA 규격 준수 문서를 지원합니다.",
        qa_box3_title: "일관된 관능 감미 곡선",
        qa_box3_desc: "배당체 조성과 입도 분포를 균일하게 제어하여 생산 로트마다 예측 가능한 단맛을 구현합니다.",
        qa_box4_title: "상업 물류 대응",
        qa_box4_desc: "1kg R&D 호일 팩부터 25kg 파이버 드럼까지 미국, 캐나다 및 글로벌 시장에 안정적인 포장과 물류를 지원합니다.",
        cta_eyebrow: "FEECORE와 함께하세요",
        cta_h2: "차기 제품 배합을 위한 스테비올 배당체를 검토 중이신가요?",
        cta_p: "미국, 캐나다 및 전 세계를 대상으로 제품 규격서, 규제 자료, R&D 평가 샘플, 대량 구매 견적을 원하시면 당사 B2B 영업·식품과학 팀에 문의해 주십시오.",
        cta_btn1: "R&D 샘플 요청",
        cta_btn2: "기술규격서(TDS) 요청",
        sus_eyebrow: "지속가능성과 책임",
        sus_title: "혁신으로 함께 만드는 지속 가능한 미래",
        sus_s1_title: "과학으로 완성한 자연의 정수",
        sus_s1_desc: "FEECORE는 엄선된 식물 원료와 첨단 식품과학을 결합하여 고순도 스테비아 추출물을 차세대 감미 솔루션으로 완성하고, 브랜드의 영양과 건강을 새롭게 정의합니다.",
        sus_s1_nav: "혁신과 과학",
        sus_s2_title: "수직 통합 공급망",
        sus_s2_desc: "관리된 스테비아 농장부터 완제품 로트까지 전 공정을 직접 관리하여 품질, 지속가능성, 완전한 추적성을 최고 수준으로 보장합니다.",
        sus_s2_nav: "통합 공급망",
        sus_s3_title: "모든 로트에서 검증된 품질",
        sus_s3_desc: "HPLC 분석과 종합 오염물질 검사를 통과한 로트만 출고합니다. COA·TDS·SDS 완비 문서로 글로벌 브랜드의 신뢰를 뒷받침합니다.",
        sus_s3_nav: "검증된 품질",
        sus_s4_title: "사람과 지구를 위한 약속",
        sus_s4_desc: "우리의 사명은 원료 공급을 넘어섭니다. 환경 부담을 줄인 천연 감미 솔루션으로 글로벌 건강 증진과 환경 보호에 기여합니다.",
        sus_s4_nav: "사람과 지구",
        certs_label: "인증 및 심사 완료",
        video_eyebrow: "과학과 생산",
        video_title: "스테비올 배당체는 어떻게 만들어지는가",
        video_desc: "스테비아 잎에서 고순도 결정 추출물까지의 전 공정을 확인하세요.",
        cardcalc_label: "설탕 대체",
        cardcalc_cap: "최대 100g",
        cardcalc_sugar_word: "설탕",
        cardcalc_stevia_word: "스테비올 배당체"
      },
      about: {
        crumb: "회사 소개",
        eyebrow: "기업 프로필",
        h1: "Advancing Ingredients. Nourishing Life.",
        lead: "FEECORE는 고순도 스테비올 배당체의 과학, 정제 및 안정적인 글로벌 공급에 전념하는 국제 B2B 식품원료 공급업체입니다.",
        who_eyebrow: "우리는 누구인가",
        who_h2: "글로벌 식품·음료 제조사가 신뢰하는 원료 파트너",
        who_p1: "FEECORE는 식품·음료 제조사, 위탁생산 업체, 원료 유통업체, R&D 팀이 설탕을 보다 깨끗하고 안정적이며 경제적으로 대체하거나 저감할 수 있도록 지원합니다. 일반 소비자 시장이 아닌 철저히 B2B 원료 공급, 분석의 엄격성, 기술 파트너십에 집중합니다.",
        who_p2: "<strong>Advancing Ingredients. Nourishing Life.</strong>라는 브랜드 약속을 바탕으로, 체계적으로 관리된 <em>Stevia rebaudiana</em> 식물 소싱에 첨단 추출, 크로마토그래피 정제, 효소 개질 기술을 결합했습니다. 그 결과 실제 상업 제품에서 예측 가능하게 작동하는 6대 전문 스테비올 배당체 시리즈(<strong>RA, RM, SG, GSG, STV, RD</strong>)를 구축했습니다.",
        who_p3: "<strong>미국, 캐나다 및 전 세계 시장</strong>에 집중하여 농업 단계의 품질 관리와 국제 식품 제조사가 요구하는 규제 문서, 로트 일관성, 물류 표준을 긴밀하게 연결합니다.",
        who_p4: "지속적인 개선과 고객 니즈에 대한 실질적 이해를 바탕으로 감미 원료 그 이상의 가치를 제공하고자 합니다. 식품·음료 제조사가 더 나은 맛의 제품을 개발하고, 배합을 최적화하며, 저당·무설탕 수요 증가에 대응할 수 있도록 지원합니다.",
        who_p5: "FEECORE는 신뢰할 수 있는 원료, 기술 전문성, 장기적 파트너십이 지속 가능한 성장의 기반이라고 믿습니다.",
        who_sign: "FEECORE — Advancing Ingredients, Nourishing Life",
        m1_num: "6대 시리즈",
        m1_unit: "시리즈",
        m1_lbl: "RA, RM, SG, GSG, STV 및 RD 라인업",
        m2_num: "40%–99%",
        m2_lbl: "HPLC 검증 배당체 순도",
        m3_num: "미국·글로벌",
        m3_lbl: "북미 및 전 세계 공급망",
        m4_num: "100% B2B",
        m4_lbl: "식품 제조사 및 R&D 전문",
        chain_eyebrow: "통합 밸류체인",
        chain_h2: "<em>스테비아 레바우디아나</em> 잎에서 정밀 식품원료까지",
        chain_desc: "모든 생산 공정은 식품안전 공학, 순도 관리, 관능적 일관성 원칙에 따라 운영됩니다.",
        st1_step: "단계 01",
        st1_title: "농업 원료 소싱",
        st1_desc: "엄선된 스테비아 레바우디아나 품종을 통제된 환경에서 재배하여 배당체 함량이 가장 높은 시기에 수확하며, 농장부터 로트까지 완전한 추적성을 확보합니다.",
        st2_step: "단계 02",
        st2_title: "수용 추출 공정",
        st2_desc: "식품 등급 수용 추출과 1차 여과를 통해 엽록소, 섬유질 등 식물성 불순물을 제거하고 천연 감미 배당체를 분리합니다.",
        st3_step: "단계 03",
        st3_title: "정제 및 효소 개질",
        st3_desc: "첨단 수지 크로마토그래피, 재결정, 제어된 효소 α-글루코실화를 거쳐 표준화된 RA, RM, SG, GSG, STV, RD 분말을 생산합니다.",
        st4_step: "단계 04",
        st4_title: "분석 QC 출하 승인",
        st4_desc: "모든 생산 로트는 출하 전 HPLC 함량 검증, 관능 벤치마크, 중금속 스크리닝, 미생물 검사를 거쳐 최종 승인됩니다.",
        qc_eyebrow: "품질관리 및 분석 정확도",
        qc_h2: "산업 생산의 일관성을 위한 엄격한 로트 출하 기준",
        qc_p: "상업용 식음료 제조에서는 감미료 순도, 입도 분포, 잔류 수분의 작은 변동도 완제품의 풍미와 투명도에 영향을 줄 수 있습니다. FEECORE는 원료 잎 입고, 공정 정제, 완제품 출하까지 다단계 분석 관리를 유지합니다.",
        qc_f1_title: "HPLC 배당체 프로파일 분석",
        qc_f1_desc: "개별 스테비올 배당체(Reb A, Reb M, Reb D, 스테비오사이드, 글루코실화 유도체)를 정밀 정량하여 검증된 감미 역가를 보장합니다.",
        qc_f2_title: "오염물질 및 미생물 안전성",
        qc_f2_desc: "중금속(Pb, As, Cd, Hg), 잔류용매, 농약 잔류물, 총균수, 효모·곰팡이, 식중독균을 엄격히 검사합니다.",
        qc_f3_title: "완전한 추적성 및 로트 문서",
        qc_f3_desc: "ISO 9001, FSSC 22000 / ISO 22000, HACCP, GMP 체계에 부합하며(코셔·할랄 인증 문서 제공 가능), 로트 번호가 기재된 COA를 모든 출하에 동봉합니다.",
        reg_eyebrow: "글로벌 규제 대응",
        reg_h2: "미국, 캐나다 및 전 세계 시장 규제 준수 지원",
        reg_desc: "원료 구매 및 규제 담당자를 위해 각 국가와 시장의 요구에 맞춘 기술 및 규제 도시에를 제공합니다.",
        reg1_region: "미국 시장",
        reg1_title: "미국 FDA GRAS 및 식품 규격",
        reg1_p: "고순도 스테비올 배당체(총 배당체 95% 이상)는 미국 식품 및 음료 제조 전반에 널리 사용됩니다.",
        reg1_l1: "고순도 스테비올 배당체 시리즈 미국 FDA GRAS 관련 문서",
        reg1_l2: "Food Chemicals Codex(FCC) / USP 모노그래프 준수",
        reg1_l3: "영양성분, 알레르겐, 비유전자변형(Non-GMO), 비조사 진술서 일체",
        reg1_l4: "미국 제조사 및 위탁생산 업체를 위한 상업 및 R&D 공급 지원",
        reg2_region: "캐나다 시장",
        reg2_title: "캐나다 보건부(Health Canada) 준수",
        reg2_p: "엄격한 국가 식품원료 기준을 적용받는 캐나다 식품·음료 및 테이블톱 감미료 제조사를 위해 설계되었습니다.",
        reg2_l1: "캐나다 보건부 허용 감미료 목록(고순도 스테비올 배당체) 부합",
        reg2_l2: "캐나다 식품의약규정 대응 기술 문서 지원",
        reg2_l3: "규격서 패키지, COA, SDS 구비(영문/이중 언어 대응 가능)",
        reg2_l4: "캐나다 전역 바이어를 위한 신속한 상업 지원",
        reg3_region: "전 세계 시장",
        reg3_title: "EU E960 및 국제 규격",
        reg3_p: "유럽, 중남미, 아시아·태평양 시장에 공급하는 다국적 식품 브랜드 및 지역 수입업체에 최적화되어 있습니다.",
        reg3_l1: "EU E960(스테비올 배당체, 순도 95% 이상) 규정 준수",
        reg3_l2: "JECFA 및 Codex Alimentarius 규격 부합",
        reg3_l3: "코셔, 할랄, FSSC/ISO/HACCP 품질 문서 제공",
        reg3_l4: "수출용 상업 포장 및 글로벌 물류 조율",
        reg_btn1: "규제 및 QA 문서 요청",
        reg_btn2: "제품 규격 확인하기"
      },
      products: {
        crumb: "제품 안내",
        eyebrow: "스테비올 배당체 포트폴리오",
        h1: "6대 전문 스테비올 배당체 시리즈",
        lead: "FEECORE의 전체 B2B 제품 라인업—<strong>RA, RM, SG, GSG, STV, RD</strong>—을 확인하십시오. 산업용 감미 성능, 깨끗한 용해성, 국제 규제 준수에 맞추어 표준화되었습니다.",
        cat_eyebrow: "제품 카탈로그",
        cat_h2: "고순도 스테비올 배당체 원료",
        cat_desc: "아래 카테고리 필터를 선택하거나 각 제품 시리즈의 상세 규격을 확인해 보십시오. 모든 시리즈에 대해 TDS, SDS, 로트별 COA가 제공됩니다.",
        filter_aria: "제품 시리즈 필터",
        f_all: "전체 6대 시리즈",
        f_clean: "차세대 클린 감미 (RM, RD)",
        f_bench: "고순도·산업 표준 (RA, SG, STV)",
        f_sol: "고용해성 (GSG)",
        lbl_hplc: "HPLC 함량",
        lbl_potency: "감미도 (자당 대비)",
        lbl_sol25: "용해도 (25°C)",
        lbl_apps: "주요 적용 분야",
        lbl_reg: "규제 대응 현황",
        lbl_sensory: "관능 프로파일",
        lbl_custom: "맞춤 사양",
        lbl_water_sol: "수용해도",
        lbl_stability: "안정성",
        lbl_blend: "배합 활용도",
        btn_tds: "기술규격서(TDS) 보기",
        req_sample_prefix: "{code} 샘플 요청",
        ra_tag: "폭넓은 적용 분야",
        ra_title: "레바우디오사이드 A 시리즈",
        ra_grades: "등급: RA40 – RA99 (Reb A 40%–99%)",
        ra_desc: "Reb A(RA40–RA99)는 가장 범용성 높은 시리즈로 식품·음료, 제약, 건강기능식품, 반려동물 사료 등 폭넓은 분야에 사용됩니다. 깔끔하고 안정적인 단맛(자당의 약 150~200배)과 뛰어난 원가 효율을 제공합니다.",
        ra_sol: "0.8% – 1.0% w/w (온수 시스템에서 양호)",
        ra_apps: "식품·음료, 제약, 건강기능식품·보충제, 반려동물 사료, 일반 식품 제조",
        rm_tag: "더 높은 감미·프리미엄",
        rm_title: "레바우디오사이드 M 시리즈",
        rm_grades: "등급: RM80 – RM99 (Reb M 80%–99%)",
        rm_desc: "Reb M(RM80–RM99)은 설탕에 가까운 깔끔한 감미 프로파일과 더 높은 감미도(자당의 300~350배)를 구현하여 프리미엄 식품·음료, 제약, 건강기능식품, 반려동물 사료에 적합합니다.",
        rm_sensory: "설탕처럼 깔끔한 발현, 최소한의 잔여미",
        rm_apps: "프리미엄 식품·음료, 제약, 건강기능식품·보충제, 반려동물 사료",
        sg_tag: "폭넓은 용도·원가 효율",
        sg_title: "스테비올 배당체(SG) 시리즈",
        sg_grades: "등급: SG90 / SG95 (E960 표준 및 맞춤형)",
        sg_desc: "표준화 총 배당체(SG90 / SG95). Reb A 함량 지정 등급(RA40SG90, RA60SG90, RA40SG95, RA60SG95 등) 맞춤 생산이 가능합니다. 식품·음료부터 일반 제조까지 폭넓게 사용되며, 적용 범위가 넓고 가격이 비교적 낮은 것이 장점입니다.",
        sg_custom: "Reb A 함량 지정 가능: RA40SG90 / RA60SG90 / RA40SG95 / RA60SG95 (기타 비율 문의 가능)",
        sg_apps: "폭넓은 식품·음료 용도—시럽, 유제품, 제빵, 조미료, 원가 최적화 블렌드",
        gsg_tag: "JECFA 기준·뛰어난 맛",
        gsg_title: "글루코실 스테비올 배당체(GSG)",
        gsg_grades: "효소 처리 α-글루코실화 스테비올 배당체",
        gsg_desc: "GSG95–GSG99는 JECFA 생산 기준을 엄격히 준수하여 제조됩니다. 더 나은 수용해도(20%~25% w/w)와 설탕에 가까운 뛰어난 맛을 구현하여 전 영역의 프리미엄 식품·음료, 제약, 건강기능식품, 반려동물 사료에 적합합니다.",
        gsg_sol: "20% – 25% w/w",
        gsg_potency: "자당의 180~220배 (부드럽고 설탕에 가까운 맛)",
        gsg_stab: "산성, 고열, 고Brix 매트릭스에서 탁월한 안정성",
        gsg_apps: "전 영역 프리미엄 식품·음료, 제약, 건강기능식품·보충제, 반려동물 사료",
        gsg_reg: "JECFA 생산 기준 엄격 준수 제조",
        stv_tag: "의약품 부형제",
        stv_title: "스테비오사이드 및 1차 추출물 시리즈",
        stv_grades: "등급: STV40 – STV90 (Stevioside 40%–90%)",
        stv_desc: "정제 스테비오사이드(STV40–STV90)는 주로 제약 분야의 의약품 부형제로 공급되며, 일관된 역가와 신뢰할 수 있는 제제 성능으로 평가받습니다.",
        stv_blend: "의약품 부형제에 적합한 일관된 역가와 시너지 마스킹",
        stv_apps: "의약품 부형제 용도(주 용도), 복합 감미료 블렌드",
        rd_tag: "프리미엄·깔끔한 단맛",
        rd_title: "레바우디오사이드 D 시리즈",
        rd_grades: "등급: Reb D 95% / 97%",
        rd_desc: "고순도 Reb D(95%~97%)는 설탕처럼 둥글고 깔끔한 단맛이 특징입니다. 프리미엄 식품·음료, 제약, 건강기능식품, 반려동물 사료에 사용되며, 가격은 SG나 RA보다 다소 높습니다.",
        rd_sensory: "설탕처럼 둥근 단맛, 낮은 잔여미",
        rd_apps: "프리미엄 식품·음료, 제약, 건강기능식품·보충제, 반려동물 사료",
        cmp_eyebrow: "기술 비교",
        cmp_h2: "스테비올 배당체 선택 매트릭스",
        cmp_desc: "FEECORE 6대 제품 시리즈의 물리화학적 특성, 관능 프로파일, 규제 대응을 한눈에 비교하여 목표 식품·음료 배합에 가장 적합한 제품을 선정하십시오.",
        th_series: "시리즈",
        th_assay: "순도 (HPLC)",
        th_sweet: "자당 대비 감미도",
        th_taste: "맛 및 관능 프로파일",
        th_sol: "수용해도 (25°C)",
        th_apps: "주요 B2B 적용 분야",
        th_reg: "규제 대응",
        cmp_ra_taste: "깔끔한 표준 발현, 균형 잡힌 마무리",
        cmp_ra_sol: "양호~우수 (약 0.8~1.0% w/w)",
        cmp_ra_apps: "식품·음료, 제약, 건강기능식품, 반려동물 사료—폭넓은 용도",
        cmp_rm_taste: "설탕에 가까운 우수한 감미 곡선, 쓴맛 제로",
        cmp_rm_sol: "냉수 시스템에서 탁 없이 깔끔하게 분산",
        cmp_rm_apps: "프리미엄 식품·음료, 제약, 건강기능식품, 반려동물 사료",
        cmp_sg_taste: "둥근 풀 스펙트럼, Reb A 함량 맞춤 가능",
        cmp_sg_sol: "냉온 가공 공정 모두 양호",
        cmp_sg_apps: "폭넓은 식품·음료 용도, 원가 효율 우수",
        cmp_gsg_assay: "95% – 99% 글루코실 SG",
        cmp_gsg_taste: "부드럽고 설탕에 가까운 맛, JECFA 기준 생산",
        cmp_gsg_apps: "전 영역 프리미엄 식음료, 제약, 건강기능식품, 반려동물 사료",
        cmp_gsg_reg: "JECFA 생산 기준 준수",
        cmp_stv_assay: "40% – 90% 스테비오사이드",
        cmp_stv_taste: "의약품 부형제, 안정적인 제제 역가",
        cmp_stv_sol: "보통 (블렌드/가온 시스템에서 최적)",
        cmp_stv_apps: "제약 분야—부형제 용도(주 용도)",
        cmp_rd_taste: "사탕수수 유사 둥근 단맛, 낮은 쓴맛",
        cmp_rd_sol: "낮음~보통 (유제품/제과에 이상적)",
        cmp_rd_apps: "프리미엄 식음료, 제약, 건강기능식품, 반려동물 사료, SG·RA보다 높은 가격",
        calc_eyebrow: "R&D 배합 도구",
        calc_h2: "감미도 환산 및 예상 사용량 계산기",
        calc_desc: "식품과학자와 R&D 연구진을 위해 6대 스테비올 배당체 시리즈의 자당 대체 목표 사용량(mg/L 또는 ppm)을 산출합니다. 최종 관능 최적화는 FEECORE R&D 평가 샘플로 지원해 드립니다.",
        calc_lbl_series: "FEECORE 제품 시리즈 선택",
        calc_lbl_matrix: "대상 식품 또는 음료 매트릭스",
        calc_lbl_brix: "목표 자당 당도 (% w/v 또는 당류 대체율)",
        calc_opt_bev: "RTD 음료 / 탄산수 / 아이스티",
        calc_opt_dairy: "유제품 및 식물성 대체유 / 요거트",
        calc_opt_bakery: "베이커리, 시리얼 및 제과",
        calc_opt_syrup: "농축 시럽 및 소스",
        calc_opt_gsg: "GSG — 글루코실 스테비올 배당체 (JECFA 기준)",
        calc_opt_stv: "STV — 스테비오사이드 시리즈 (STV40–STV90)",
        calc_note: "*중성 수계의 표준 상대 감미도 계수를 기준으로 한 추정치입니다. 실제 최적 사용량은 pH, 산미료, 향료, 병용 감미료에 따라 달라질 수 있습니다.",
        calc_out_dosage: "예상 사용량",
        calc_out_ppm: "예상 농도",
        calc_btn: "해당 시리즈 R&D 샘플 요청",
        tds_print: "규격서 인쇄",
        tds_req: "샘플 및 정식 TDS 요청",
        tds_heading_suffix: "(기술규격서 미리보기)",
        tds_grades: "상업용 등급",
        tds_appearance: "성상",
        tds_ph_stab: "열 및 pH 안정성",
        tds_moisture: "수분 (건조감량)",
        tds_ash: "강열잔분",
        tds_heavy: "중금속 규격 한도",
        tds_micro: "미생물 규격",
        tds_sensory: "관능 프로파일",
        tds_apps: "권장 적용 분야",
        tds_reg: "규제 대응 현황",
        tds_pkg: "B2B 포장 사양",
        tds_storage: "보관 조건 및 유통기한",
        tds_disclaimer: "※본 자료는 대표적인 상업 규격 요약입니다. 정식 로트별 COA, 전체 TDS, SDS, 알레르겐 진술서 및 규제 도시에는 상업 또는 R&D 문의 시 FEECORE 기술·QA 부서를 통해 발행됩니다."
      },
      applications: {
        crumb: "적용 분야",
        eyebrow: "식품 및 음료 적용",
        h1: "상업용 식품 매트릭스를 위한 깨끗한 당류 저감",
        lead: "산성 탄산음료부터 UHT 유제품, 베이커리, 농축 시럽까지 FEECORE 스테비올 배당체는 풍미를 우선시하는 상업 규모의 저당 제품 개발을 지원합니다.",
        sec_eyebrow: "산업 분야",
        sec_h2: "실제 식품·음료 가공 공정에 맞춘 설계",
        sec_desc: "모든 식품 매트릭스는 용해도, pH, 열처리, 단맛 발현 측면에서 서로 다른 과제를 가집니다. 6대 스테비올 배당체 시리즈로 용도에 정확히 부합하는 배당체 프로파일을 선택할 수 있습니다.",
        s1_eyebrow: "01 · 액상 음료 시스템",
        s1_title: "음료 및 RTD (Ready-to-Drink)",
        s1_desc: "음료는 전 세계 스테비올 배당체의 최대 적용 분야입니다. 맑은 탄산수, 저pH 탄산음료, RTD 차, 기능성 음료는 탁 없는 깨끗한 용해와 쓴맛 없는 깔끔한 단맛을 요구합니다.",
        s1_lbl_ser: "권장 시리즈",
        s1_lbl_ph: "일반 pH 범위",
        s1_ph_val: "2.5 – 4.5 (산 안정)",
        s1_p1: "가향 탄산수",
        s1_p2: "탄산 청량음료",
        s1_p3: "RTD 아이스티",
        s1_p4: "분말 음료 믹스",
        s1_link: "음료 배합 샘플 요청",
        s2_eyebrow: "02 · 유화 및 발효 유제품",
        s2_title: "유제품 및 식물성 대체 식품",
        s2_desc: "유제품 및 귀리·아몬드·대두·코코넛 기반 식물성 매트릭스는 UHT/HTST 살균 후에도 안정적이며 유지방, 단백질, 바닐라·과일 풍미와 조화를 이루어야 합니다.",
        s2_lbl_stab: "가공 안정성",
        s2_stab_val: "UHT(145°C) 및 발효 공정 안정",
        s2_p1: "가향 및 초콜릿 우유",
        s2_p2: "귀리 및 아몬드 음료",
        s2_p3: "그릭 및 스티어드 요거트",
        s2_p4: "냉동 유제품 및 아이스크림",
        s2_link: "유제품 적용 샘플 요청",
        s3_eyebrow: "03 · 고열 및 고고형분 시스템",
        s3_title: "베이커리 및 제과",
        s3_desc: "제빵, 컴파운드 코팅, 제과에서의 당류 대체는 베이킹·콘칭 중의 내열성은 물론 알룰로스, 에리스리톨 등 폴리올·수용성 식이섬유와의 매끄러운 시너지가 필수적입니다.",
        s3_stab_val: "고온 베이킹 및 콘칭 안정",
        s3_p1: "저당 베이커리 제품",
        s3_p2: "초콜릿 및 컴파운드 코팅",
        s3_p3: "베이커리 글레이즈 및 필링",
        s3_p4: "츄잉껌 및 민트",
        s3_link: "베이커리·제과 샘플 요청",
        s4_eyebrow: "04 · 기능성 영양 및 산업용 배합",
        s4_title: "영양식, 시럽 및 외식용 블렌드",
        s4_desc: "단백질 파우더, 임상 영양식, 농축 음료 시럽, 소스, 테이블톱 시스템은 단백질 쓴맛 마스킹과 고농도에서의 결정화 방지 효과를 통해 큰 이점을 얻습니다.",
        s4_lbl_adv: "핵심 장점",
        s4_adv_val: "쓴맛 마스킹 및 높은 용해도",
        s4_p1: "단백질 및 스포츠 영양 파우더",
        s4_p2: "농축 시럽",
        s4_p3: "소스 및 조미료",
        s4_p4: "테이블톱 및 벌크 블렌드",
        s4_link: "영양·블렌드 샘플 요청",
        mat_eyebrow: "R&D 기술 셀렉터",
        mat_h2: "제품 개발자를 위한 식품 매트릭스 배합 가이드",
        mat_desc: "아래에서 목표 제품 매트릭스를 선택하면 권장 FEECORE 시리즈 조합, 일반적인 시작 사용량, 열·pH 안정성 및 기술 배합 가이드를 확인할 수 있습니다.",
        tab_sparkling: "탄산 및 RTD 음료",
        tab_plantmilk: "유제품 및 식물성 대체유",
        tab_yogurt: "발효 요거트",
        tab_bakery: "베이커리 및 제과",
        tab_nutrition: "단백질 및 영양 파우더",
        tab_syrup: "시럽 및 테이블톱 블렌드",
        mat_note_title: "기술 배합 노트",
        mat_btn_sample: "해당 매트릭스 R&D 샘플 요청",
        mat_btn_calc: "감미도 사용량 계산기 열기",
        mat_lbl_series: "권장 FEECORE 시리즈",
        mat_lbl_dosage: "일반 시작 사용량",
        mat_lbl_stab: "공정 및 pH 안정성",
        mat_lbl_docs: "제공 문서",
        mat_docs_val: "TDS, SDS, 로트별 COA 및 규제 준수 진술서",
        cta_eyebrow: "기술 협력",
        cta_h2: "감미 곡선이나 안정성 최적화에 도움이 필요하신가요?",
        cta_p: "FEECORE는 미국, 캐나다 및 전 세계의 식품과학자, 향료 기업, 구매 팀과 직접 협력하여 시제품 샘플과 기술 데이터로 안정적인 상업 확대를 지원합니다.",
        cta_btn1: "배합 기술 상담하기",
        cta_btn2: "6대 시리즈 비교하기"
      },
      contact: {
        crumb: "문의하기",
        eyebrow: "B2B 사업 및 기술 문의",
        h1: "FEECORE 문의 안내",
        lead: "스테비올 배당체 견적, R&D 평가 샘플, 규격서 및 글로벌 공급 조율을 위해 당사 사업, R&D, 규제 전문가 팀과 함께하십시오.",
        d1_title: "미국 및 캐나다 사업 데스크",
        d1_p: "북미 식품·음료 제조사, 위탁생산 업체, 원료 유통업체를 위해 신속한 샘플 발송, FDA GRAS / 캐나다 보건부 문서, 대량 견적을 전담 지원합니다.",
        d1_m1: "사업 문의: sales@feecore.com",
        d1_m2: "R&D 샘플 데스크: samples@feecore.com",
        d2_title: "국제 수출 및 규제 업무",
        d2_p: "유럽, 중남미, 아시아·태평양을 포함한 전 세계 B2B 공급, 수출 통관 문서, EU E960 / JECFA 도시에도, SDS 및 분석성적서(COA) 발행을 지원합니다.",
        d2_m1: "글로벌 공급: export@feecore.com",
        d2_m2: "QA 및 규제: qa@feecore.com",
        note_h4: "더 빠른 견적 및 샘플 수령을 위한 안내",
        note_p: "대상 적용 분야(예: 탄산음료, 식물성 대체유, 베이커리 글레이즈), 선호 제품 시리즈(<strong>RA, RM, SG, GSG, STV, RD</strong>), 예상 연간 소요량, 수령 국가를 알려주시면 영업일 기준 1~2일 내에 맞춤 규격과 답변을 드립니다.",
        form_h2: "B2B 문의, 샘플 및 기술자료 요청",
        form_p: "제품 샘플, 기술규격서(TDS/SDS/COA), 규제 문서 또는 상업 견적을 원하시면 아래 양식을 작성해 주십시오. (* 표시는 필수 항목입니다.)",
        lbl_name: "성함 *",
        ph_name: "예: 김민수",
        err_name: "성함을 입력해 주십시오.",
        lbl_title: "직책 / 부서명",
        ph_title: "예: R&D 연구원 / 구매 담당",
        lbl_email: "업무용 이메일 *",
        ph_email: "name@company.co.kr",
        err_email: "올바른 업무용 이메일 주소를 입력해 주십시오.",
        lbl_company: "회사 / 기관명 *",
        ph_company: "예: 한국음료식품(주)",
        err_company: "회사 또는 기관명을 입력해 주십시오.",
        lbl_region: "국가 / 대상 시장 *",
        opt_region_0: "대상 시장 선택",
        opt_region_us: "미국",
        opt_region_ca: "캐나다",
        opt_region_eu: "유럽연합(EU) / 영국",
        opt_region_ap: "아시아·태평양 (한국·일본 포함)",
        opt_region_la: "중남미",
        opt_region_me: "중동 및 아프리카",
        opt_region_ot: "기타 국제 시장",
        err_region: "대상 시장을 선택해 주십시오.",
        lbl_purpose: "문의 목적 *",
        opt_purp_0: "문의 유형 선택",
        opt_purp_sample: "R&D 평가 샘플 요청",
        opt_purp_tds: "TDS / SDS / COA 기술 문서 요청",
        opt_purp_price: "상업 가격 및 대량 공급 견적",
        opt_purp_reg: "규제 및 컴플라이언스 문의",
        opt_purp_tech: "기술 배합 지원 요청",
        err_purpose: "문의 목적을 선택해 주십시오.",
        lbl_series: "관심 있는 스테비올 배당체 시리즈 (복수 선택 가능)",
        lbl_vol: "예상 소요량 / 프로젝트 규모",
        opt_vol_1: "R&D 벤치 / 파일럿 시험 (1 – 25 kg)",
        opt_vol_2: "상업 출시 초기 (25 – 250 kg)",
        opt_vol_3: "산업 공급 (250 kg – 5톤)",
        opt_vol_4: "대규모 물량 (5톤 이상)",
        opt_vol_5: "검토 / 규격 확인 단계",
        lbl_msg: "적용 분야 상세 및 프로젝트 요구사항 *",
        ph_msg: "식품 또는 음료 적용 분야, 목표 당류 저감률, 필요 샘플 수량, 요구 규격 등을 알려주십시오...",
        err_msg: "문의 내용 또는 적용 요구사항을 입력해 주십시오.",
        consent: "본 요청이 기업·기관을 위한 정식 B2B 문의임을 확인하며, 건과 관련하여 FEECORE의 연락을 받는 데 동의합니다.",
        resp_note: "일반적인 B2B 답변 소요 시간: 영업일 기준 1~2일 이내",
        btn_submit: "B2B 문의 제출",
        conf_badge: "문의 접수 완료",
        conf_h3: "FEECORE에 문의해 주셔서 감사합니다",
        conf_p: "B2B 요청이 정상 접수되어 담당 지역 사업 및 기술 팀으로 전달되었습니다. 아래 접수 요약 내용을 확인해 주십시오.",
        conf_ref: "접수 번호",
        conf_name: "담당자 및 회사명",
        conf_email: "업무용 이메일",
        conf_region: "대상 시장",
        conf_purpose: "문의 목적",
        conf_series: "선택 시리즈",
        conf_series_general: "전체 포트폴리오 문의",
        conf_vol: "프로젝트 규모",
        btn_print: "문의 내역 인쇄",
        btn_another: "추가 문의 작성"
      },
      dynamic: {
        calc_guidance: {
          beverage: "맑은 RTD 음료의 경우 산미료를 넣기 전 60°C의 탈이온수에 스테비올 배당체를 미리 용해하면 저장 중 탁 발생 없이 투명한 품질을 유지할 수 있습니다. Reb M 또는 10~20%의 과일·폴리올 바디 모디파이어와 병용하면 설탕처럼 깔끔한 질감을 구현합니다.",
          dairy: "유제품 및 식물성 대체유에서는 살균/UHT 처리 전에 첨가해야 균일하게 분산됩니다. Reb M 또는 GSG를 1~2%의 이눌린·에리스리톨과 혼합하면 유고형분 특유의 풍부한 질감과 부드러운 단맛 발현을 살릴 수 있습니다.",
          bakery: "베이커리 및 제과 시스템에서는 고감미도 스테비올 배당체를 알룰로스, 에리스리톨, 난소화성 덱스트린 등 벌킹제와 함께 배합합니다. GSG와 RD는 베이킹 온도에서도 안정적이며 글레이즈 용해성이 우수합니다.",
          syrup: "농축 시럽과 소스에서는 20%~25% w/w 용해도의 GSG가 저장 중 결정화를 방지합니다. RA 또는 SG90/SG95을 천연 풍미 조절제와 조합해 깔끔하고 경제적인 감미 곡선을 완성할 수 있습니다."
        },
        products: {
          RA: { name: "레바우디오사이드 A 시리즈", grades: "RA40 – RA99 (Reb A 40%–99%)", assay: "40% – 99% 레바우디오사이드 A (HPLC, 무수물 기준)", sweetness: "자당 대비 150~200배", sensory: "깔끔한 단맛 발현, 고사용량에서도 균형 잡힌 표준 품질", solubility: "양호~우수 (25°C 0.8~1.0% w/w, 온수에서 신속 용해)", phStability: "pH 2.5 – 8.0에서 매우 안정, 120°C / 4시간 내열", applications: "식품·음료, 제약·건강기능식품 배합, 반려동물 사료, 테이블톱 블렌드, 시리얼, 소스", regulatory: "미국 FDA GRAS · 캐나다 보건부 허용 · EU E960 · JECFA / FCC 준수", appearance: "백색~미백색 미세 결정성 분말", moisture: "≤5.0% (건조감량)", ash: "≤1.0% (강열잔분)", heavyMetals: "납(Pb) ≤1.0 ppm · 비소(As) ≤1.0 ppm · 카드뮴(Cd) ≤1.0 ppm · 수은(Hg) ≤0.1 ppm", microbiology: "총균수 ≤1,000 CFU/g · 효모/곰팡이 ≤100 CFU/g · 대장균 및 살모넬라 음성", packaging: "1 kg 알루미늄 호일 R&D 샘플 팩 / 20 kg·25 kg 파이버 드럼(이중 PE 라이너)", storage: "직사광선을 피해 서늘하고 건조한 밀봉 보관 (유통기한 24개월)" },
          RM: { name: "레바우디오사이드 M 시리즈", grades: "RM80 – RM99 (Reb M 80%–99%)", assay: "80% – 99% 레바우디오사이드 M (HPLC, 무수물 기준)", sweetness: "자당 대비 300~350배", sensory: "자당과 가장 유사한 감미 시간 곡선, 쓴맛·감초 뒷맛 거의 없음", solubility: "투명 음료 시스템에서 탁 없이 냉수 분산", phStability: "산성 RTD 음료(pH 2.5 – 7.5) 및 살균 공정에서 탁월한 안정성", applications: "프리미엄 식품·음료, 제약·건강기능식품 배합, 반려동물 사료, 유제품, 식물성 대체유", regulatory: "미국 FDA GRAS · 캐나다 보건부 허용 · EU E960 · JECFA 준수", appearance: "순백색 미세 결정성 분말", moisture: "≤5.0% (건조감량)", ash: "≤1.0% (강열잔분)", heavyMetals: "납(Pb) ≤1.0 ppm · 비소(As) ≤1.0 ppm · 카드뮴(Cd) ≤1.0 ppm · 수은(Hg) ≤0.1 ppm", microbiology: "총균수 ≤1,000 CFU/g · 효모/곰팡이 ≤100 CFU/g · 대장균 및 살모넬라 음성", packaging: "1 kg 알루미늄 호일 R&D 샘플 팩 / 20 kg·25 kg 파이버 드럼(이중 PE 라이너)", storage: "직사광선을 피해 서늘하고 건조한 밀봉 보관 (유통기한 24개월)" },
          SG: { name: "스테비올 배당체(SG) 시리즈", grades: "SG90 / SG95 (RA 함량 지정: RA40SG90, RA60SG90, RA40SG95, RA60SG95)", assay: "90% – 95% 총 스테비올 배당체 (HPLC, 건조 기준)", sweetness: "자당 대비 150~180배", sensory: "균형 잡힌 풀 스펙트럼 단맛, 최적 맛 곡선을 위한 비율 맞춤 가능", solubility: "표준 냉온 식품 가공 매트릭스에서 양호한 수용해도", phStability: "UHT, 베이킹, 레토르트 공정 전반에서 높은 열 및 pH 안정성 (pH 3.0 – 8.0)", applications: "폭넓은 용도: 음료 시럽, 유제품, 제빵, 조미료, 일반 식품 제조", regulatory: "미국 FDA GRAS · 캐나다 보건부 허용 · EU E960 · FCC / JECFA 준수", appearance: "백색 미세 결정성 분말", moisture: "≤5.0% (건조감량)", ash: "≤1.0% (강열잔분)", heavyMetals: "납(Pb) ≤1.0 ppm · 비소(As) ≤1.0 ppm · 카드뮴(Cd) ≤1.0 ppm · 수은(Hg) ≤0.1 ppm", microbiology: "총균수 ≤1,000 CFU/g · 효모/곰팡이 ≤100 CFU/g · 대장균 및 살모넬라 음성", packaging: "1 kg 알루미늄 호일 R&D 샘플 팩 / 25 kg 파이버 드럼(이중 PE 라이너)", storage: "직사광선을 피해 서늘하고 건조한 밀봉 보관 (유통기한 24개월)" },
          GSG: { name: "글루코실 스테비올 배당체(GSG) 시리즈", grades: "GSG95 – GSG99 효소 α-글루코실화 SG (맞춤 DE 및 함량)", assay: "95% – 99% 총 글루코실 스테비올 배당체 (HPLC / 효소 규격)", sweetness: "자당 대비 180~220배", sensory: "빠른 발현, 둥근 바디감, 쓴맛 제거로 텁텁함 없는 깔끔한 뒷맛", solubility: "양호 (25°C 물에서 20%~25% w/w)", phStability: "고고형분 시럽, 산성 음료, 고온 베이킹에서 우수한 안정성", applications: "프리미엄 식품·음료, 제약·건강기능식품 배합, 반려동물 사료, 시럽, 글레이즈, 제과", regulatory: "JECFA 생산 기준 엄격 준수. 시장별 기술·규제 도시에 제공", appearance: "백색 유동성 미세 분말", moisture: "≤6.0% (건조감량)", ash: "≤1.0% (강열잔분)", heavyMetals: "납(Pb) ≤1.0 ppm · 비소(As) ≤1.0 ppm · 카드뮴(Cd) ≤1.0 ppm · 수은(Hg) ≤0.1 ppm", microbiology: "총균수 ≤1,000 CFU/g · 효모/곰팡이 ≤100 CFU/g · 대장균 및 살모넬라 음성", packaging: "1 kg 알루미늄 호일 R&D 샘플 팩 / 25 kg 파이버 드럼(이중 PE 라이너)", storage: "직사광선을 피해 서늘하고 건조한 밀봉 보관 (유통기한 24개월)" },
          STV: { name: "스테비오사이드 및 1차 추출물 시리즈", grades: "STV40 – STV90 (Stevioside 40%–90%)", assay: "40% – 90% 스테비오사이드 (HPLC, 무수물 기준)", sweetness: "자당 대비 약 180배", sensory: "일관된 약 180배 감미. 제약 배합, 시너지 마스킹 및 복합 감미료 시스템에 이상적", solubility: "보통 수준의 수용해도, 건식 블렌드·하이드로콜로이드·가온 공정에 최적화", phStability: "일반 식품 제조 pH 3.5 – 8.0 및 열처리 공정에서 안정", applications: "의약품 부형제 배합(주 용도), 복합 감미료 블렌드, 외식 시스템", regulatory: "미국 FDA GRAS(고순도 스테비올 배당체 성분) · 캐나다 보건부 허용 · JECFA / E960", appearance: "백색~연한 크림색 미세 결정성 분말", moisture: "≤5.0% (건조감량)", ash: "≤1.0% (강열잔분)", heavyMetals: "납(Pb) ≤1.0 ppm · 비소(As) ≤1.0 ppm · 카드뮴(Cd) ≤1.0 ppm · 수은(Hg) ≤0.1 ppm", microbiology: "총균수 ≤1,000 CFU/g · 효모/곰팡이 ≤100 CFU/g · 대장균 및 살모넬라 음성", packaging: "1 kg 알루미늄 호일 R&D 샘플 팩 / 25 kg 파이버 드럼(이중 PE 라이너)", storage: "직사광선을 피해 서늘하고 건조한 밀봉 보관 (유통기한 24개월)" },
          RD: { name: "레바우디오사이드 D 시리즈", grades: "Reb D 95% / 97%", assay: "≥95.0% – 97.0% 레바우디오사이드 D (HPLC, 무수물 기준)", sweetness: "자당 대비 200~250배", sensory: "설탕처럼 깔끔하고 둥근 단맛, 쓴맛과 잔여미가 현저히 적음", solubility: "냉수에서는 낮음~보통, UHT 유제품·제과·Reb M/D 시스템에서 최적", phStability: "살균/UHT 유제품, 초콜릿 콘칭, 베이커리 필링에서 높은 안정성", applications: "프리미엄 식품·음료, 제약·건강기능식품 배합, 반려동물 사료, 제과, 유제품", regulatory: "미국 FDA GRAS · 캐나다 보건부 허용 · EU E960 · JECFA 준수", appearance: "순백색 결정성 분말", moisture: "≤5.0% (건조감량)", ash: "≤1.0% (강열잔분)", heavyMetals: "납(Pb) ≤1.0 ppm · 비소(As) ≤1.0 ppm · 카드뮴(Cd) ≤1.0 ppm · 수은(Hg) ≤0.1 ppm", microbiology: "총균수 ≤1,000 CFU/g · 효모/곰팡이 ≤100 CFU/g · 대장균 및 살모넬라 음성", packaging: "1 kg 알루미늄 호일 R&D 샘플 팩 / 20 kg·25 kg 파이버 드럼(이중 PE 라이너)", storage: "직사광선을 피해 서늘하고 건조한 밀봉 보관 (유통기한 24개월)" }
        },
        matrix: {
          sparkling: { title: "탄산수 및 산성 RTD 음료", desc: "저pH 음료(pH 2.5~3.8)는 맑은 투명도, 빠르고 깨끗한 단맛 발현, 탄산 냉장 상태에서 쓴맛 제로를 요구합니다. 더 높은 감미와 설탕에 가까운 깔끔한 프로파일의 Reb M이 풍미 투명도에 가장 적합한 프리미엄 선택입니다.", series: "RM (주원료) · RA / GSG (시너지)", dosage: "25 – 90 mg/L (0.0025% – 0.009%)", stability: "산 안정 pH 2.5 – 4.5 · 살균 및 핫필 안정", tip: "RM을 50~60°C에 미리 용해하거나 소량의 Reb D와 조합하면 쓴맛을 완벽히 제거하면서 배합 원가를 절감할 수 있습니다." },
          plantmilk: { title: "유제품 및 식물성 대체유 시스템", desc: "귀리, 아몬드, 대두, 우유 매트릭스는 지방과 단백질 함량에 따라 이취 마스킹 양상이 다릅니다. UHT 처리 후에도 금속성 잔여감 없이 곡물·바닐라 풍미와 조화를 이루어야 합니다.", series: "RM & RD (주원료) · GSG (바디감·용해도)", dosage: "60 – 180 mg/L", stability: "UHT(135~145°C / 3~5초) 및 HTST 살균 안정", tip: "RM/RD를 수용성 식이섬유 또는 1~1.5% 에리스리톨과 배합하면 유제품 특유의 풍부한 질감과 깔끔한 마무리를 재현합니다." },
          yogurt: { title: "발효 요거트 및 발효 유제품", desc: "발효로 pH가 낮아지고 신맛이 강해지므로 젖산 산미와 균형을 이루는 부드러운 피크의 감미료가 필요합니다. 효소 개질 GSG와 Reb D는 스티어드 요거트와 과일 준비육에서 탁월합니다.", series: "GSG & RM (주원료) · RD (산미 밸런스)", dosage: "80 – 220 mg/kg", stability: "발효, 균질화, 냉장 보관 전 과정 안정", tip: "과일 준비육에 GSG를 첨가하면 입자가 거칠어지는 현상을 막고 저지방 그릭·식물성 요거트에 깔끔한 단맛을 부여합니다." },
          bakery: { title: "베이커리, 시리얼 및 제과", desc: "제빵 제품과 코팅재는 높은 건열을 거치므로 고감미도와 함께 부피·질감을 보완하는 기능성 벌킹제가 필요합니다. Reb D와 GSG는 깨끗한 단맛과 뛰어난 내열성을 제공합니다.", series: "RD & GSG (주원료) · RA / SG (원가 최적화)", dosage: "120 – 450 mg/kg (벌킹제와 병용)", stability: "오븐 베이킹(표면 180°C 이상) 및 콘칭 안정", tip: "RD 또는 GSG를 알룰로스나 에리스리톨과 조합하면 갈변, 바삭한 식감, 코팅의 부드러운 용해감을 그대로 유지할 수 있습니다." },
          nutrition: { title: "기능성 영양식 및 단백질 파우더", desc: "식물성 및 유청 단백질 파우더는 고유의 쓴맛을 지닙니다. SG와 RM의 정밀한 비율 배합으로 즉석 분말 음료와 RTD 셰이크의 단백질 쓴맛을 효과적으로 억제합니다.", series: "SG & RM (주원료) · GSG (바디감·용해도)", dosage: "150 – 400 mg / 1회 제공량", stability: "건식 블렌드 안정성 및 장기 보관성 우수 (24개월 이상)", tip: "완두콩이나 유청 단백질의 쓴맛보다 앞서 단맛 곡선이 형성되도록 SG/RM 비율을 설계해 기호성을 크게 높입니다." },
          syrup: { title: "농축 시럽 및 테이블톱 시스템", desc: "산업용 음료 베이스, 디저트 시럽, 외식용 테이블톱 블렌드는 높은 수용해도와 결정화·침전 없는 냉해동/상온 안정성이 필수적입니다.", series: "GSG (JECFA 기준) · RA / SG90/SG95 (테이블톱 블렌드)", dosage: "농축액 기준 200 – 800 mg/L", stability: "고용해성(GSG 20%~25% w/w) · 상온 장기 보관 안정", tip: "GSG를 적용하면 장기 보관 중에도 침전 없이 점도와 투명도가 유지되는 고농도 액상 시럽을 제조할 수 있습니다." }
        }
      }
    }
  };

  function detectPage() {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.indexOf("about") !== -1) return "about";
    if (path.indexOf("products") !== -1) return "products";
    if (path.indexOf("applications") !== -1) return "applications";
    if (path.indexOf("contact") !== -1) return "contact";
    return "home";
  }

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED.indexOf(qLang) !== -1) return qLang;
    try {
      const saved = (window.localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return "en";
  }

  let currentLang = resolveInitialLang();

  function getByPath(obj, path) {
    if (!obj || !path) return undefined;
    const parts = path.split(".");
    let cur = obj;
    for (let i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== "object") return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function t(key, lang) {
    const l = (lang && DICT[lang]) ? lang : currentLang;
    let val = getByPath(DICT[l], key);
    if (val === undefined && l !== "en") {
      val = getByPath(DICT.en, key);
    }
    return val !== undefined ? val : "";
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== "object") return target;
    Object.keys(source).forEach(function (k) {
      const sv = source[k];
      if (sv && typeof sv === "object" && !Array.isArray(sv)) {
        if (!target[k] || typeof target[k] !== "object" || Array.isArray(target[k])) {
          target[k] = {};
        }
        deepMerge(target[k], sv);
      } else if (sv !== undefined) {
        target[k] = sv;
      }
    });
    return target;
  }

  let siteContent = window.FEECORE_CONTENT_FALLBACK || null;

  function applySiteContentToDict(content) {
    if (!content || typeof content !== "object") return;
    siteContent = content;
    window.FEECORE_SITE_CONTENT = content;

    SUPPORTED.forEach(function (lang) {
      if (!DICT[lang]) return;
      if (content.site && content.site.languages && content.site.languages[lang]) {
        const sl = content.site.languages[lang];
        if (sl.meta) deepMerge(DICT[lang].meta, sl.meta);
        if (sl.common) deepMerge(DICT[lang].common, sl.common);
      }
      if (content.pages && content.pages[lang]) {
        const pg = content.pages[lang];
        ["home", "about", "products", "applications", "contact"].forEach(function (sec) {
          if (pg[sec]) deepMerge(DICT[lang][sec], pg[sec]);
        });
        if (!DICT[lang].dynamic) DICT[lang].dynamic = {};
        if (pg.calcGuidance) deepMerge(DICT[lang].dynamic.calc_guidance, pg.calcGuidance);
        if (pg.matrix) deepMerge(DICT[lang].dynamic.matrix, pg.matrix);
      }
      if (Array.isArray(content.rotarySlides)) {
        DICT[lang].home.slides = {};
        content.rotarySlides.forEach(function (slide) {
          if (!slide || slide.enabled === false) return;
          if (slide[lang] && typeof slide[lang] === "object") {
            DICT[lang].home.slides[slide.id] = Object.assign({}, slide[lang]);
          }
        });
      }
      if (Array.isArray(content.products)) {
        if (!DICT[lang].dynamic) DICT[lang].dynamic = {};
        if (!DICT[lang].dynamic.products) DICT[lang].dynamic.products = {};
        content.products.forEach(function (prod) {
          if (!prod || !prod.code || !prod[lang]) return;
          const p = prod[lang];
          const merged = Object.assign({}, p.tds || {});
          if (p.title) merged.name = p.title;
          if (p.grades) merged.grades = p.grades;
          if (p.sensory) merged.sensory = p.sensory;
          if (p.apps) merged.applications = p.apps;
          if (p.reg) merged.regulatory = p.reg;
          if (p.sol) merged.solubility = p.sol;
          if (p.stab) merged.phStability = p.stab;
          if (p.tds) Object.assign(merged, p.tds);
          DICT[lang].dynamic.products[prod.code] = merged;
        });
      }
    });
  }

  function hydrateImagesAndEmails(content) {
    if (!content) return;
    const imgs = (content.site && content.site.images) || {};
    document.querySelectorAll("[data-img-key]").forEach(function (el) {
      const key = el.getAttribute("data-img-key");
      if (key && imgs[key]) {
        if (el.tagName === "LINK") el.setAttribute("href", imgs[key]);
        else el.setAttribute("src", imgs[key]);
      }
    });
    const emails = (content.site && content.site.contactEmails) || {};
    document.querySelectorAll("[data-email-key]").forEach(function (el) {
      const key = el.getAttribute("data-email-key");
      if (key && emails[key]) {
        el.textContent = emails[key];
      }
    });
  }

  if (siteContent) {
    applySiteContentToDict(siteContent);
  }

  function applyLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    currentLang = lang;

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    document.documentElement.lang = LANG_META[lang].htmlLang;

    // Update page title
    const page = detectPage();
    const pageTitle = t("meta.title_" + page, lang);
    if (pageTitle) document.title = pageTitle;

    // Update plain text elements (supporting optional {code} token)
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      let val = t(key, lang);
      if (val !== "" && val !== undefined) {
        const codeToken = el.getAttribute("data-code");
        if (codeToken) val = String(val).replace("{code}", codeToken);
        el.textContent = val;
      }
    });

    // Update HTML elements (containing <strong>, <em>, <br>, <span>)
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key, lang);
      if (val !== "" && val !== undefined) el.innerHTML = val;
    });

    // Update placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key, lang);
      if (val !== "" && val !== undefined) el.setAttribute("placeholder", val);
    });

    // Update aria-labels
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const val = t(key, lang);
      if (val !== "" && val !== undefined) el.setAttribute("aria-label", val);
    });

    hydrateImagesAndEmails(siteContent);

    // Update language switcher UI elements
    const meta = LANG_META[lang];
    document.querySelectorAll("[data-lang-current]").forEach(function (el) {
      el.textContent = meta.short;
    });
    document.querySelectorAll(".lang-option[data-set-lang]").forEach(function (btn) {
      const isAct = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-checked", String(isAct));
    });
    document.querySelectorAll(".mobile-lang-btn[data-set-lang]").forEach(function (btn) {
      const isAct = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
    });

    // Close open dropdown
    document.querySelectorAll(".lang-switcher.open").forEach(function (sw) {
      sw.classList.remove("open");
      const trig = sw.querySelector(".lang-trigger");
      if (trig) trig.setAttribute("aria-expanded", "false");
    });

    window.dispatchEvent(new CustomEvent("feecore:langchange", { detail: { lang: lang } }));
  }

  let readyResolve;
  const readyPromise = new Promise(function (resolve) { readyResolve = resolve; });

  function initSwitcherControls() {
    document.querySelectorAll(".lang-switcher").forEach(function (sw) {
      const trigger = sw.querySelector(".lang-trigger");
      if (trigger) {
        trigger.addEventListener("click", function (e) {
          e.stopPropagation();
          const isOpen = sw.classList.toggle("open");
          trigger.setAttribute("aria-expanded", String(isOpen));
        });
      }
    });

    document.addEventListener("click", function (e) {
      document.querySelectorAll(".lang-switcher.open").forEach(function (sw) {
        if (!sw.contains(e.target)) {
          sw.classList.remove("open");
          const trig = sw.querySelector(".lang-trigger");
          if (trig) trig.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        document.querySelectorAll(".lang-switcher.open").forEach(function (sw) {
          sw.classList.remove("open");
          const trig = sw.querySelector(".lang-trigger");
          if (trig) trig.setAttribute("aria-expanded", "false");
        });
      }
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextLang = btn.getAttribute("data-set-lang");
        applyLanguage(nextLang);
      });
    });

    function finishInit() {
      applyLanguage(currentLang);
      readyResolve(siteContent);
    }

    if (typeof window.fetch === "function" && window.location.protocol !== "file:") {
      var bust = "content.json?_t=" + Date.now();
      if (typeof AbortController === "function") {
        var ctrl = new AbortController();
        var timer = window.setTimeout(function () { ctrl.abort(); }, 2500);
        window.fetch(bust, { cache: "no-store", signal: ctrl.signal })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (json) {
            window.clearTimeout(timer);
            if (json) applySiteContentToDict(json);
          })
          .catch(function () { window.clearTimeout(timer); })
          .finally(finishInit);
      } else {
        finishInit();
      }
    } else {
      finishInit();
    }
  }

  window.FEECORE_I18N = {
    supported: SUPPORTED,
    meta: LANG_META,
    dict: DICT,
    t: t,
    getLang: function () { return currentLang; },
    setLang: applyLanguage,
    getContent: function () { return siteContent; },
    ready: readyPromise
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSwitcherControls);
  } else {
    initSwitcherControls();
  }
})();
