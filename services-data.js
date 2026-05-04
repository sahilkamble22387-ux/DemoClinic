// =====================================================
// SMILECRAFT DENTAL — SERVICE DATA
// =====================================================
const SERVICES = {
  "dental-implants": {
    title: "Dental Implants",
    tagline: "Permanent tooth replacement that looks and feels natural",
    icon: "lucide:scan",
    color: "dental",
    heroImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=500&fit=crop",
    description: "Dental implants are the gold standard for replacing missing teeth. A titanium post is surgically placed into the jawbone, where it fuses naturally over a few months. Once integrated, a custom-made crown is attached, giving you a restoration that is virtually indistinguishable from your natural teeth.",
    benefits: [
      { title: "Permanent Solution", desc: "Implants are designed to last a lifetime with proper care — no need for replacements." },
      { title: "Natural Appearance", desc: "Custom-crafted crowns match the color, shape, and size of your surrounding teeth perfectly." },
      { title: "Preserve Jawbone", desc: "Unlike dentures, implants stimulate the jawbone and prevent bone loss over time." },
      { title: "Eat Without Worry", desc: "Enjoy all your favourite foods — implants function exactly like natural teeth." },
      { title: "No Adhesives Needed", desc: "Permanently anchored, so no messy creams or adhesives required." },
      { title: "Protect Adjacent Teeth", desc: "Unlike bridges, implants don't require grinding down neighbouring healthy teeth." }
    ],
    process: [
      { step: "Consultation & Planning", desc: "3D CBCT scan and digital impressions to map out your jaw structure and plan precise implant placement." },
      { step: "Implant Placement", desc: "The titanium post is placed into the jawbone under local anaesthesia. The procedure is virtually painless." },
      { step: "Healing Period", desc: "Over 3–6 months, the implant fuses with your jawbone in a process called osseointegration." },
      { step: "Crown Placement", desc: "A custom-made ceramic crown is attached to the implant, completing your new tooth." }
    ],
    faqs: [
      { q: "Is the procedure painful?", a: "No. The procedure is performed under local anaesthesia, and most patients report minimal discomfort. Post-operative pain is easily managed with over-the-counter medication." },
      { q: "How long do implants last?", a: "With proper oral hygiene and regular checkups, dental implants can last a lifetime. The crown may need replacement after 10–15 years due to normal wear." },
      { q: "Am I a candidate for implants?", a: "Most adults with good general health are candidates. Sufficient jawbone density is required, though bone grafting can help in cases of bone loss." },
      { q: "How much do implants cost?", a: "Cost varies depending on the type and number of implants. We offer transparent pricing and flexible EMI options. Book a consultation for a personalised quote." }
    ],
    relatedServices: ["smile-design", "crowns-bridges", "teeth-cleaning"]
  },

  "smile-design": {
    title: "Smile Design",
    tagline: "Transform your smile with digital precision and cosmetic artistry",
    icon: "lucide:smile",
    color: "emerald",
    heroImg: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=500&fit=crop",
    description: "Smile design is a comprehensive cosmetic approach that uses digital technology to plan and preview your ideal smile before treatment begins. Using high-resolution photographs, 3D scans, and specialised software, we design a smile that complements your facial features, skin tone, and personality.",
    benefits: [
      { title: "Preview Before Treatment", desc: "See a digital mock-up of your new smile before any work begins." },
      { title: "Customised to You", desc: "Every smile is designed based on your unique facial proportions and personal preferences." },
      { title: "Minimally Invasive", desc: "Modern techniques preserve maximum natural tooth structure." },
      { title: "Multiple Solutions", desc: "Combine veneers, whitening, contouring, and bonding for a complete transformation." },
      { title: "Boosts Confidence", desc: "A beautiful smile has been shown to improve self-esteem and social interactions." },
      { title: "Long-Lasting Results", desc: "Quality materials and expert craftsmanship ensure your smile lasts for years." }
    ],
    process: [
      { step: "Smile Analysis", desc: "We photograph and scan your teeth, then analyse facial proportions and aesthetics." },
      { step: "Digital Design", desc: "Using advanced software, we create a 3D preview of your ideal smile for your approval." },
      { step: "Mock-Up & Trial", desc: "A temporary mock-up is placed on your teeth so you can test-drive your new smile." },
      { step: "Final Restoration", desc: "Once approved, permanent restorations (veneers, crowns, bonding) are crafted and placed." }
    ],
    faqs: [
      { q: "What treatments are included in smile design?", a: "Smile design can include veneers, dental bonding, teeth whitening, gum contouring, crowns, and orthodontics — tailored to your specific needs." },
      { q: "How long does it take?", a: "A complete smile makeover typically takes 2–4 weeks from consultation to final placement, depending on the treatments involved." },
      { q: "Is it painful?", a: "Most smile design procedures are minimally invasive. Any discomfort is managed with local anaesthesia." },
      { q: "How long do veneers last?", a: "High-quality porcelain veneers typically last 10–15 years with proper care." }
    ],
    relatedServices: ["teeth-whitening", "dental-implants", "crowns-bridges"]
  },

  "braces-aligners": {
    title: "Braces & Aligners",
    tagline: "Straighten your teeth with modern orthodontic solutions",
    icon: "lucide:align-center-vertical",
    color: "violet",
    heroImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=500&fit=crop",
    description: "Whether you prefer traditional metal braces or virtually invisible clear aligners, our orthodontic specialists create personalised treatment plans to straighten your teeth and correct bite issues. We are certified Invisalign providers offering the latest in clear aligner technology.",
    benefits: [
      { title: "Multiple Options", desc: "Choose from metal braces, ceramic braces, lingual braces, or clear aligners." },
      { title: "Invisalign Certified", desc: "Our orthodontists are certified Invisalign providers with hundreds of successful cases." },
      { title: "Improved Oral Health", desc: "Straight teeth are easier to clean, reducing the risk of cavities and gum disease." },
      { title: "Correct Bite Issues", desc: "Fix overbite, underbite, crossbite, and open bite for better jaw function." },
      { title: "Comfortable Treatment", desc: "Modern brackets and aligners are smaller, smoother, and more comfortable than ever." },
      { title: "Predictable Results", desc: "Digital planning shows you the expected outcome before treatment starts." }
    ],
    process: [
      { step: "Initial Consultation", desc: "Comprehensive examination including X-rays and digital scans to assess your orthodontic needs." },
      { step: "Custom Treatment Plan", desc: "A detailed plan is created showing the step-by-step movement of your teeth." },
      { step: "Active Treatment", desc: "Braces are placed or aligners are provided, with regular adjustment appointments." },
      { step: "Retention Phase", desc: "After treatment, retainers ensure your teeth maintain their new position." }
    ],
    faqs: [
      { q: "How long does orthodontic treatment take?", a: "Treatment duration varies from 6 months to 2 years depending on the complexity of your case. Clear aligners for mild cases can be as quick as 3–6 months." },
      { q: "Are clear aligners as effective as braces?", a: "For most cases, yes. However, severe orthodontic issues may still require traditional braces for optimal results." },
      { q: "Is there an age limit for braces?", a: "No! Orthodontic treatment is effective at any age. We treat both teenagers and adults." },
      { q: "How often do I need appointments?", a: "Typically every 4–6 weeks for adjustments with braces, or every 6–8 weeks for aligner check-ins." }
    ],
    relatedServices: ["smile-design", "teeth-whitening", "teeth-cleaning"]
  },

  "teeth-whitening": {
    title: "Teeth Whitening",
    tagline: "Brighter, whiter teeth in just one visit",
    icon: "lucide:sun",
    color: "amber",
    heroImg: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=500&fit=crop",
    description: "Professional teeth whitening at SmileCraft Dental delivers dramatic results that over-the-counter products simply cannot match. Using advanced whitening systems with precisely concentrated gels and LED activation, we can brighten your smile by up to 8 shades in a single one-hour session.",
    benefits: [
      { title: "Instant Results", desc: "See a dramatically brighter smile in just one 60-minute session." },
      { title: "Safe & Supervised", desc: "Professional application protects gums and enamel throughout the process." },
      { title: "Up to 8 Shades Brighter", desc: "Clinical-strength whitening delivers far superior results to drugstore products." },
      { title: "Long-Lasting", desc: "Results last 1–2 years with proper maintenance and touch-ups." },
      { title: "Customised Intensity", desc: "We adjust the concentration based on your sensitivity level and desired outcome." },
      { title: "Boosts Confidence", desc: "A bright, white smile is one of the quickest ways to refresh your appearance." }
    ],
    process: [
      { step: "Shade Assessment", desc: "We document your current tooth shade and discuss your whitening goals." },
      { step: "Gum Protection", desc: "A protective barrier is applied to shield your gums from the whitening gel." },
      { step: "Whitening Application", desc: "Professional-grade gel is applied and activated with LED light in 15-minute cycles." },
      { step: "Final Reveal", desc: "The gel is removed and you see your brighter smile immediately." }
    ],
    faqs: [
      { q: "Does teeth whitening hurt?", a: "Most patients experience little to no discomfort. Some may have temporary tooth sensitivity for 24–48 hours after treatment." },
      { q: "How long do results last?", a: "Results typically last 1–2 years depending on diet and oral habits. Avoiding coffee, tea, and tobacco helps maintain brightness." },
      { q: "Can whitening damage my teeth?", a: "No. Professional whitening under dental supervision is completely safe for your enamel." },
      { q: "Who should avoid whitening?", a: "Pregnant or nursing women, children under 16, and patients with severe sensitivity or gum disease should consult us first." }
    ],
    relatedServices: ["smile-design", "teeth-cleaning", "crowns-bridges"]
  },

  "root-canal": {
    title: "Root Canal Treatment",
    tagline: "Painless, single-sitting root canal with advanced technology",
    icon: "lucide:shield-check",
    color: "rose",
    heroImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=500&fit=crop",
    description: "Root canal treatment saves teeth that would otherwise need to be extracted due to deep decay or infection. At SmileCraft Dental, we use advanced rotary instruments, dental microscopes, and apex locators to perform precise, painless root canals — often completed in a single visit.",
    benefits: [
      { title: "Saves Your Natural Tooth", desc: "Preserving your natural tooth is always better than extraction and replacement." },
      { title: "Virtually Painless", desc: "Advanced anaesthesia and rotary instruments make treatment comfortable." },
      { title: "Single-Sitting Option", desc: "Many root canals are completed in just one appointment, saving you time." },
      { title: "Microscope Precision", desc: "Dental microscopes allow us to see and treat even the tiniest canals." },
      { title: "Prevents Spread", desc: "Removes infected tissue before the infection can spread to surrounding teeth." },
      { title: "Restores Function", desc: "Your treated tooth functions normally for biting, chewing, and smiling." }
    ],
    process: [
      { step: "Diagnosis", desc: "Digital X-ray and examination to confirm infection and assess canal anatomy." },
      { step: "Anaesthesia", desc: "Local anaesthesia ensures you feel no pain during the entire procedure." },
      { step: "Cleaning & Shaping", desc: "Infected pulp is removed and canals are cleaned, shaped, and disinfected." },
      { step: "Filling & Restoration", desc: "Canals are sealed and a crown is placed to protect the tooth long-term." }
    ],
    faqs: [
      { q: "Is a root canal painful?", a: "No! Modern root canals are comparable to getting a filling. The procedure relieves pain, not causes it." },
      { q: "How long does it take?", a: "Most root canals take 60–90 minutes. Single-sitting procedures are available for most cases." },
      { q: "Do I need a crown after root canal?", a: "Yes, a crown is strongly recommended to protect the treated tooth from fracture." },
      { q: "What if I don't get treatment?", a: "The infection can spread to the jawbone and other teeth, potentially causing an abscess and requiring extraction." }
    ],
    relatedServices: ["crowns-bridges", "dental-implants", "teeth-cleaning"]
  },

  "crowns-bridges": {
    title: "Crowns & Bridges",
    tagline: "Durable, natural-looking restorations for damaged or missing teeth",
    icon: "lucide:crown",
    color: "sky",
    heroImg: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&h=500&fit=crop",
    description: "Dental crowns cap and protect damaged teeth, while bridges replace one or more missing teeth by anchoring to adjacent teeth. At SmileCraft Dental, we use premium ceramic and zirconia materials that are incredibly strong and look completely natural.",
    benefits: [
      { title: "Natural Appearance", desc: "Premium ceramics and zirconia mimic the translucency of natural teeth." },
      { title: "Exceptional Durability", desc: "Modern materials can withstand years of normal biting and chewing forces." },
      { title: "Protects Weak Teeth", desc: "Crowns prevent further damage to cracked, worn, or root-canal-treated teeth." },
      { title: "Restores Missing Teeth", desc: "Bridges fill gaps, preventing neighbouring teeth from shifting." },
      { title: "Same-Day Options", desc: "CAD/CAM technology allows select crowns to be fabricated in a single visit." },
      { title: "Biocompatible", desc: "Metal-free options available for patients with sensitivities." }
    ],
    process: [
      { step: "Preparation", desc: "The tooth is reshaped to accommodate the crown. Digital impressions are taken." },
      { step: "Temporary Crown", desc: "A temporary crown protects your tooth while the permanent one is being crafted." },
      { step: "Lab Fabrication", desc: "Your custom crown or bridge is made from high-quality materials in a dental lab." },
      { step: "Final Cementation", desc: "The permanent restoration is checked for fit and colour, then cemented in place." }
    ],
    faqs: [
      { q: "How long does a crown last?", a: "Well-maintained crowns typically last 10–20 years. Zirconia crowns can last even longer." },
      { q: "Is the procedure painful?", a: "The tooth is numbed with local anaesthesia, so you won't feel any pain during preparation." },
      { q: "Can I eat normally with a crown?", a: "Yes! Once cemented, a crown functions just like a natural tooth." },
      { q: "What material is best?", a: "Zirconia offers the best balance of strength and aesthetics. We'll recommend the ideal material based on your specific case." }
    ],
    relatedServices: ["root-canal", "dental-implants", "smile-design"]
  },

  "wisdom-teeth": {
    title: "Wisdom Teeth Removal",
    tagline: "Safe, comfortable extraction of impacted wisdom teeth",
    icon: "lucide:scissors",
    color: "teal",
    heroImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=500&fit=crop",
    description: "Wisdom teeth often cause pain, crowding, and infection when they don't have room to emerge properly. Our experienced oral surgeons perform safe extractions using minimally invasive techniques, ensuring a comfortable experience and quick recovery.",
    benefits: [
      { title: "Pain Relief", desc: "Immediate relief from the pain and pressure caused by impacted wisdom teeth." },
      { title: "Prevent Crowding", desc: "Removal prevents wisdom teeth from pushing other teeth out of alignment." },
      { title: "Avoid Infection", desc: "Eliminates the risk of pericoronitis and cyst formation around impacted teeth." },
      { title: "Minimally Invasive", desc: "Advanced surgical techniques minimise tissue trauma and recovery time." },
      { title: "Quick Recovery", desc: "Most patients return to normal activities within 3–5 days." },
      { title: "Expert Surgeons", desc: "Performed by experienced oral surgeons with thousands of successful extractions." }
    ],
    process: [
      { step: "Assessment", desc: "Panoramic X-ray to evaluate wisdom tooth position, root structure, and proximity to nerves." },
      { step: "Anaesthesia", desc: "Local anaesthesia (or sedation if preferred) ensures a pain-free experience." },
      { step: "Extraction", desc: "The tooth is carefully removed using minimally invasive surgical techniques." },
      { step: "Recovery Care", desc: "Detailed aftercare instructions and medication are provided for smooth healing." }
    ],
    faqs: [
      { q: "Does wisdom tooth removal hurt?", a: "Not during the procedure — local anaesthesia ensures you feel nothing. Post-operative discomfort is manageable with prescribed medication." },
      { q: "How long is recovery?", a: "Most patients recover fully within 5–7 days. Swelling and discomfort peak at 48 hours and then improve." },
      { q: "Should I remove all four at once?", a: "If all four are problematic, we can remove them in one session under sedation. We'll discuss the best approach during consultation." },
      { q: "What age should wisdom teeth be removed?", a: "Ideally between ages 17–25, before roots are fully developed. However, removal can be done at any age if needed." }
    ],
    relatedServices: ["root-canal", "dental-implants", "teeth-cleaning"]
  },

  "pediatric-dentistry": {
    title: "Pediatric Dentistry",
    tagline: "Gentle, fun dental care designed specifically for children",
    icon: "lucide:baby",
    color: "orange",
    heroImg: "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800&h=500&fit=crop",
    description: "SmileCraft Dental creates a warm, welcoming environment where children feel safe and comfortable. Our pediatric dental specialists are trained in child psychology and use age-appropriate communication to make every visit enjoyable, building positive dental habits from an early age.",
    benefits: [
      { title: "Child-Friendly Environment", desc: "A fun, colourful space designed to put children at ease from the moment they arrive." },
      { title: "Specialised Training", desc: "Our pediatric dentists have additional training in treating children of all ages." },
      { title: "Preventive Focus", desc: "Emphasis on prevention through sealants, fluoride treatments, and education." },
      { title: "Gentle Techniques", desc: "Age-appropriate methods ensure a pain-free, stress-free experience." },
      { title: "Early Detection", desc: "Regular checkups catch developing issues before they become serious problems." },
      { title: "Parent Education", desc: "We guide parents on proper brushing, diet, and oral hygiene habits for kids." }
    ],
    process: [
      { step: "First Visit", desc: "A fun, no-pressure introduction to the dental clinic. We let children explore and get comfortable." },
      { step: "Examination", desc: "Gentle examination of teeth, gums, and jaw development, with child-friendly explanations." },
      { step: "Preventive Care", desc: "Cleaning, fluoride application, and sealants to protect against cavities." },
      { step: "Treatment (if needed)", desc: "Any necessary treatments are performed with gentle techniques and lots of encouragement." }
    ],
    faqs: [
      { q: "When should my child first visit the dentist?", a: "The American Academy of Pediatric Dentistry recommends the first visit by age 1 or within 6 months of the first tooth appearing." },
      { q: "How do you handle anxious children?", a: "Our team is trained in behaviour management techniques. We use tell-show-do methods and positive reinforcement to make children comfortable." },
      { q: "Are dental X-rays safe for children?", a: "Yes. Modern digital X-rays use minimal radiation — far less than the daily background radiation your child is exposed to naturally." },
      { q: "How often should children visit the dentist?", a: "Every 6 months for routine checkups and cleanings, unless specific issues require more frequent visits." }
    ],
    relatedServices: ["teeth-cleaning", "braces-aligners", "teeth-whitening"]
  },

  "teeth-cleaning": {
    title: "Teeth Cleaning",
    tagline: "Professional scaling and polishing for optimal oral hygiene",
    icon: "lucide:sparkles",
    color: "lime",
    heroImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=500&fit=crop",
    description: "Professional teeth cleaning (scaling and polishing) removes plaque and tartar that regular brushing and flossing cannot reach. At SmileCraft Dental, we use ultrasonic scalers and air polishing systems for a thorough yet gentle cleaning that leaves your teeth feeling smooth and refreshed.",
    benefits: [
      { title: "Removes Tartar", desc: "Eliminates hardened plaque (tartar) that cannot be removed by brushing alone." },
      { title: "Prevents Gum Disease", desc: "Regular cleanings are the most effective way to prevent gingivitis and periodontitis." },
      { title: "Freshens Breath", desc: "Removes bacteria and debris that cause bad breath." },
      { title: "Early Detection", desc: "Each cleaning includes an exam to catch problems like cavities and gum issues early." },
      { title: "Brighter Smile", desc: "Polishing removes surface stains from coffee, tea, and other foods." },
      { title: "Quick & Comfortable", desc: "A typical cleaning takes just 30–45 minutes and is virtually painless." }
    ],
    process: [
      { step: "Examination", desc: "Visual examination and assessment of gum health, plaque levels, and any areas of concern." },
      { step: "Ultrasonic Scaling", desc: "An ultrasonic scaler gently removes tartar from tooth surfaces and below the gumline." },
      { step: "Hand Scaling", desc: "Fine hand instruments remove any remaining deposits for a thorough clean." },
      { step: "Polishing & Fluoride", desc: "Teeth are polished to a smooth finish, and fluoride is applied for extra protection." }
    ],
    faqs: [
      { q: "How often should I get my teeth cleaned?", a: "Every 6 months is recommended for most people. Those with gum disease may need cleanings every 3–4 months." },
      { q: "Does teeth cleaning hurt?", a: "Most patients experience little to no discomfort. If you have sensitive teeth or gum issues, we can apply a topical numbing gel." },
      { q: "Can cleaning whiten my teeth?", a: "Cleaning removes surface stains and can make teeth appear brighter, but it's not the same as professional whitening." },
      { q: "Is bleeding during cleaning normal?", a: "Minor bleeding can occur if there is gum inflammation. Regular cleanings reduce this over time." }
    ],
    relatedServices: ["teeth-whitening", "smile-design", "root-canal"]
  }
};
