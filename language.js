/* Shared English / Nepali language system for every Pinnacle page */
(()=>{
  const switcherStyle=document.createElement("style");
  switcherStyle.textContent=".site-header .language-switch{display:flex;align-items:center;gap:7px;margin:0!important;font-size:13px;font-weight:700;color:#fff;white-space:nowrap;flex-shrink:0}.lang-btn{border:1px solid rgba(255,255,255,.45);background:transparent;color:#fff;border-radius:5px;padding:6px 10px;font:inherit;cursor:pointer}.lang-btn.active{background:#fff;color:#173b7a;border-color:#fff}.lang-btn:focus-visible{outline:2px solid #f5c65c;outline-offset:2px}@media(min-width:1001px){.topbar-inner{position:relative!important}.topbar-inner .top-social{margin-right:-80px!important}.site-header .header-inner{position:relative!important}.site-header .language-switch{position:absolute!important;right:-80px!important;top:50%!important;transform:translateY(-50%)!important;order:unset!important}.site-header .main-nav{order:1!important;margin-left:auto!important}.site-header .header-contact{order:3!important;margin-left:35px!important}.site-header .header-contact small{transition:color .2s ease}.site-header .header-contact:active small,.site-header .header-contact:focus small,.site-header .header-contact:focus-visible small{color:#ed1c24!important}@keyframes pinnaclePhoneBlink{0%,100%{opacity:1;filter:drop-shadow(0 0 0 transparent)}20%,60%{opacity:.18;filter:drop-shadow(0 0 7px #ed1c24)}40%,80%{opacity:1;filter:drop-shadow(0 0 4px #ed1c24)}}.site-header .header-contact:active span{animation:pinnaclePhoneBlink .8s ease-in-out 1}}@media(max-width:1000px){.site-header .header-inner{height:auto!important;min-height:76px!important;padding:8px 0!important;display:flex!important;flex-wrap:wrap!important;column-gap:8px!important;row-gap:6px!important;position:relative!important}.site-header .brand{order:1!important}.site-header .menu-toggle{order:2!important;margin-left:auto!important}.site-header .header-contact{display:grid!important;order:3!important;grid-template-columns:30px auto!important;align-items:center!important;margin:0!important;font-size:12px!important}.site-header .header-contact span{width:28px!important;height:28px!important;grid-row:span 2!important}.site-header .header-contact small{font-size:11px!important}.site-header .language-switch{position:static!important;transform:none!important;order:4!important;margin:0 0 0 auto!important;gap:5px!important;font-size:12px!important}.site-header .lang-btn{padding:4px 8px!important}.site-header .main-nav{order:5!important;top:100%!important}}";
  /* Keep the mobile header aligned even when the browser requests Desktop site. */
  switcherStyle.textContent += "@media (hover:none) and (pointer:coarse){.site-header .header-inner{height:auto!important;min-height:76px!important;padding:8px 0!important;display:flex!important;flex-wrap:wrap!important;column-gap:8px!important;row-gap:6px!important;position:relative!important}.site-header .brand{order:1!important}.site-header .menu-toggle{order:2!important;margin-left:auto!important}.site-header .header-contact{display:grid!important;position:static!important;order:3!important;grid-template-columns:30px auto!important;align-items:center!important;margin:0!important;font-size:12px!important}.site-header .header-contact span{width:28px!important;height:28px!important;grid-row:span 2!important}.site-header .header-contact small{font-size:11px!important}.site-header .language-switch{position:static!important;top:auto!important;right:auto!important;transform:none!important;order:4!important;margin:0 0 0 auto!important;gap:5px!important;font-size:12px!important}.site-header .lang-btn{padding:4px 8px!important}.site-header .main-nav{order:5!important;top:100%!important}}";
  document.head.appendChild(switcherStyle);
  const translations = {
      "Home":"गृहपृष्ठ","About":"हाम्रो बारेमा","Services":"सेवाहरू","Gallery":"ग्यालरी","Blog":"ब्लग","Contact":"सम्पर्क",
      "Call Us":"फोन गर्नुहोस्","Explore Services":"सेवाहरू हेर्नुहोस्","Contact Us":"सम्पर्क गर्नुहोस्",
      "Reliable refrigeration and cold chain solutions designed to preserve quality, protect your products and support your business.":"तपाईंका उत्पादनको गुणस्तर जोगाउन र व्यवसायलाई सहयोग गर्न भरपर्दो रेफ्रिजरेसन तथा कोल्ड चेन समाधान।",
      "Professional Refrigeration Solutions in Nepal":"नेपालमा व्यावसायिक रेफ्रिजरेसन समाधान",
      "Cold Storage Solutions":"कोल्ड स्टोरेज समाधान","Designed for your needs":"तपाईंको आवश्यकताअनुसार तयार गरिएको",
      "Installation & Support":"जडान तथा प्राविधिक सहयोग","Professional technical service":"व्यावसायिक प्राविधिक सेवा",
      "Quality Equipment":"गुणस्तरीय उपकरण","Dependable performance":"भरपर्दो कार्यक्षमता",
      "Serving Across Nepal":"नेपालभर सेवा","Based in Butwal, Nepal":"बुटवल, नेपालमा आधारित",
      "WHAT WE DO":"हामी के गर्छौँ","COLD ROOM AND":"कोल्ड रुम तथा","COLD STORAGES":"कोल्ड स्टोरेज",
      "Cold storage facilities maintain low temperatures to preserve perishable items like fruits, vegetables, meat, dairy and ice cream products. The controlled environment helps prolong shelf life and maintain product quality.":"फलफूल, तरकारी, मासु, दुग्धजन्य तथा आइसक्रिमजस्ता छिट्टै बिग्रन सक्ने वस्तु सुरक्षित राख्न कोल्ड स्टोरेजमा कम तापक्रम कायम गरिन्छ। नियन्त्रित वातावरणले वस्तुको आयु बढाउन र गुणस्तर जोगाउन मद्दत गर्छ।",
      "View More":"थप हेर्नुहोस्","SPECIALIZED SOLUTION":"विशेष समाधान","BANANA RIPENING":"केरा पकाउने","CHAMBER":"चेम्बर",
      "Banana ripening chambers are engineered to support a controlled and uniform ripening process through temperature management, ethylene exposure and ventilation. Designed to help deliver consistent quality.":"केरा पकाउने चेम्बर तापक्रम नियन्त्रण, इथिलिनको प्रयोग र हावाको उचित प्रवाहमार्फत समान तथा नियन्त्रित रूपमा केरा पकाउन डिजाइन गरिन्छ। यसले एकरूप गुणस्तर कायम गर्न सहयोग गर्छ।",
      "PURE & COOL":"स्वच्छ र चिसो","WATER COOLING":"पानी चिस्याउने","SYSTEM":"प्रणाली",
      "We provide water cooling solutions for workplaces and public spaces. Explore hot, cold and normal water dispensers and cooling systems built for everyday use.":"कार्यालय तथा सार्वजनिक स्थानका लागि पानी चिस्याउने समाधान उपलब्ध गराउँछौँ। दैनिक प्रयोगका लागि तातो, चिसो र सामान्य पानी दिने डिस्पेन्सर तथा कुलिङ प्रणाली हेर्नुहोस्।",
      "ABOUT OUR COMPANY":"हाम्रो कम्पनीको परिचय","Reliable Cooling.":"भरपर्दो शीतलता।","Lasting Confidence.":"दीर्घकालीन विश्वास।",
      "Pinnacle and Company Pvt. Ltd. is a supplier of cold rooms, cold storage and commercial refrigeration systems in Nepal. Associated with Climatrol Corporation, India, we serve diverse industries requiring specialized cooling and storage facilities.":"Pinnacle and Company Pvt. Ltd. नेपालमा कोल्ड रुम, कोल्ड स्टोरेज तथा व्यावसायिक रेफ्रिजरेसन प्रणाली आपूर्ति गर्ने कम्पनी हो। भारतको Climatrol Corporation सँग आबद्ध रही हामी विशेष शीतलन तथा भण्डारण आवश्यक पर्ने विभिन्न उद्योगलाई सेवा प्रदान गर्छौँ।",
      "Our expertise includes designing, installing and maintaining commercial refrigeration units and cold room facilities tailored to business requirements. We are committed to dependable products, professional service and customer satisfaction.":"हामी व्यवसायको आवश्यकताअनुसार व्यावसायिक रेफ्रिजरेसन युनिट तथा कोल्ड रुम डिजाइन, जडान र मर्मतसम्भार गर्छौँ। भरपर्दो उत्पादन, व्यावसायिक सेवा र ग्राहक सन्तुष्टिप्रति हामी प्रतिबद्ध छौँ।",
      "Know More About Us":"हाम्रो बारेमा थप जान्नुहोस्","OUR PRODUCTS & SERVICES":"हाम्रा उत्पादन तथा सेवाहरू",
      "Solutions for Every":"हरेक आवश्यकताका लागि","Cooling Need":"शीतलन समाधान",
      "Explore our range of commercial refrigeration and cooling systems.":"हाम्रा व्यावसायिक रेफ्रिजरेसन तथा कुलिङ प्रणालीका विकल्पहरू हेर्नुहोस्।",
      "Cold Storage System":"कोल्ड स्टोरेज प्रणाली","Water Cooling System":"पानी चिस्याउने प्रणाली","Humidifier System":"ह्युमिडिफायर प्रणाली",
      "Refrigeration Units":"रेफ्रिजरेसन युनिट","Mortuary Cabinet":"शव संरक्षण क्याबिनेट","Commercial Freezer":"व्यावसायिक फ्रिजर",
      "Modular cold rooms, fruit and vegetable storage, chillers and freezer rooms.":"मोड्युलर कोल्ड रुम, फलफूल तथा तरकारी भण्डारण, चिलर र फ्रिजर रुम।",
      "Cold water coolers, hot and cold units and water dispensers.":"चिसो पानी कुलर, तातो तथा चिसो पानीका युनिट र डिस्पेन्सर।",
      "Ultrasonic, centrifugal and plate humidifier systems.":"अल्ट्रासोनिक, सेन्ट्रिफ्युगल तथा प्लेट ह्युमिडिफायर प्रणाली।",
      "Evaporator units, condensing units and commercial refrigeration.":"इभापोरेटर युनिट, कन्डेन्सिङ युनिट तथा व्यावसायिक रेफ्रिजरेसन।",
      "Hygienic refrigerated body storage with individual temperature control. Available in 2, 4, 6 and 8-body configurations.":"व्यक्तिगत तापक्रम नियन्त्रणसहितको स्वच्छ तथा चिस्यानयुक्त शव भण्डारण प्रणाली। २, ४, ६ र ८ शव क्षमतामा उपलब्ध।",
      "Commercial freezer solutions for a range of business applications.":"विभिन्न व्यावसायिक प्रयोजनका लागि फ्रिजर समाधान।",
      "View Product Details →":"उत्पादनको विवरण हेर्नुहोस् →","LET'S WORK TOGETHER":"सँगै काम गरौँ",
      "We are your trusted partner":"हामी तपाईंका भरपर्दो साझेदार हौँ","to build something new.":"नयाँ समाधान निर्माण गर्न।",
      "Tell us about your cooling and storage requirements. Our team is ready to help.":"तपाईंको शीतलन तथा भण्डारण आवश्यकताबारे हामीलाई बताउनुहोस्। हाम्रो टोली सहयोगका लागि तयार छ।",
      "Send Message":"सन्देश पठाउनुहोस्","The Best Price":"उचित मूल्य","Value-focused solutions":"उचित मूल्यमा प्रभावकारी समाधान",
      "Daily Consultant":"नियमित परामर्श","Support for your requirements":"तपाईंको आवश्यकताअनुसार सहयोग",
      "Customer Design":"ग्राहकको आवश्यकताअनुसार डिजाइन","Solutions tailored to your needs":"तपाईंको आवश्यकताअनुसारका समाधान",
      "Premium Quality":"उत्कृष्ट गुणस्तर","Reliable equipment and service":"भरपर्दो उपकरण तथा सेवा",
      "Information":"जानकारी","Services Category":"सेवाका प्रकारहरू","Contact Us":"सम्पर्क गर्नुहोस्",
      "Pinnacle and Company Pvt. Ltd. works in commercial refrigeration and cold chain solutions, based in Butwal, Nepal.":"Pinnacle and Company Pvt. Ltd. बुटवल, नेपालमा आधारित व्यावसायिक रेफ्रिजरेसन तथा कोल्ड चेन समाधान प्रदायक कम्पनी हो।",
      "PINNACLE AND COMPANY PVT LTD":"पिनाकल एण्ड कम्पनी प्रा. लि.","© 2026 All Rights Reserved":"© २०२६ सर्वाधिकार सुरक्षित"
    };;
  Object.assign(translations, {
"Open menu":"मेनु खोल्नुहोस्","Our Services":"हाम्रा सेवाहरू","View Project Gallery":"परियोजना ग्यालरी हेर्नुहोस्","Explore Our Services":"हाम्रा सेवाहरू हेर्नुहोस्",
"ABOUT":"हाम्रो बारेमा","PINNACLE":"पिनाकल","Engineering dependable cold-chain and refrigeration solutions for businesses across Nepal.":"नेपालभरका व्यवसायका लागि भरपर्दो कोल्ड चेन तथा रेफ्रिजरेसन समाधान प्रदान गर्दै।",
"/ About Us":"/ हाम्रो बारेमा","WHO WE ARE":"हामी को हौँ","OUR PURPOSE":"हाम्रो उद्देश्य","What Drives":"हाम्रो कामको प्रेरणा","Committed to preserving product quality through reliable refrigeration and customer-focused service.":"भरपर्दो रेफ्रिजरेसन तथा ग्राहककेन्द्रित सेवामार्फत उत्पादनको गुणस्तर जोगाउन प्रतिबद्ध।",
"OUR VISION":"हाम्रो परिकल्पना","Building a Trusted Future":"विश्वसनीय भविष्य निर्माण","To be a trusted leader in the cold storage and refrigeration industry, known for innovation, sustainability and unmatched service excellence.":"नवीनता, दिगोपन र उत्कृष्ट सेवाका लागि परिचित कोल्ड स्टोरेज तथा रेफ्रिजरेसन क्षेत्रमा विश्वसनीय अग्रणी कम्पनी बन्नु।",
"OUR MISSION":"हाम्रो लक्ष्य","Preserving What Matters":"महत्त्वपूर्ण वस्तुको संरक्षण","To provide reliable, energy-efficient cold storage and refrigeration solutions that preserve the quality of goods and ensure customer satisfaction.":"वस्तुको गुणस्तर जोगाउने र ग्राहक सन्तुष्टि सुनिश्चित गर्ने भरपर्दो तथा ऊर्जा-कुशल कोल्ड स्टोरेज र रेफ्रिजरेसन समाधान प्रदान गर्नु।",
"OUR COMMITMENT":"हाम्रो प्रतिबद्धता","Service You Can Rely On":"विश्वास गर्न सकिने सेवा","To support customers with thoughtful planning, dependable equipment, professional installation and ongoing technical assistance.":"उचित योजना, भरपर्दो उपकरण, व्यावसायिक जडान र निरन्तर प्राविधिक सहयोगमार्फत ग्राहकलाई साथ दिनु।",
"Expertise Across":"विभिन्न क्षेत्रमा विशेषज्ञता","Cooling Solutions":"शीतलन समाधान","We support a range of commercial and industrial requirements with customized refrigeration solutions.":"हामी व्यावसायिक तथा औद्योगिक आवश्यकताअनुसारका रेफ्रिजरेसन समाधान प्रदान गर्छौँ।",
"Cold Rooms & Cold Storage":"कोल्ड रुम तथा कोल्ड स्टोरेज","Chiller rooms, freezer rooms and storage for temperature-sensitive products.":"चिलर रुम, फ्रिजर रुम तथा तापक्रम संवेदनशील वस्तुको भण्डारण।","Explore solution →":"समाधान हेर्नुहोस् →",
"Controlled ripening environments for consistent product quality.":"एकरूप उत्पादन गुणस्तरका लागि नियन्त्रित पकाउने वातावरण।","Refrigeration equipment and technical support for commercial applications.":"व्यावसायिक प्रयोजनका लागि रेफ्रिजरेसन उपकरण तथा प्राविधिक सहयोग।",
"OUR EXPERIENCE":"हाम्रो अनुभव","Solutions Delivered":"प्रदान गरिएका समाधान","Across Nepal":"नेपालभर","Explore photographs from our projects, installations and company activities.":"हाम्रा परियोजना, जडान कार्य तथा कम्पनीका गतिविधिका तस्बिरहरू हेर्नुहोस्।",
"Let's discuss your refrigeration needs.":"तपाईंको रेफ्रिजरेसन आवश्यकताबारे छलफल गरौँ।","Talk to our team about your project, storage capacity or technical requirements.":"तपाईंको परियोजना, भण्डारण क्षमता वा प्राविधिक आवश्यकताबारे हाम्रो टोलीसँग कुरा गर्नुहोस्।","Contact Pinnacle":"पिनाकललाई सम्पर्क गर्नुहोस्",
"OUR PRODUCTS &":"हाम्रा उत्पादन तथा","SERVICES":"सेवाहरू","Explore refrigeration, cold-chain and cooling solutions for your business.":"तपाईंको व्यवसायका लागि रेफ्रिजरेसन, कोल्ड चेन तथा कुलिङ समाधानहरू हेर्नुहोस्।","/ Products & Services":"/ उत्पादन तथा सेवाहरू",
"EXPLORE OUR RANGE":"हाम्रा विकल्पहरू हेर्नुहोस्","Select a product to view photos, features and available product information.":"तस्बिर, विशेषता तथा उपलब्ध उत्पादन जानकारी हेर्न उत्पादन छान्नुहोस्।",
"COLD STORAGE":"कोल्ड स्टोरेज","Temperature-controlled storage for fruits, vegetables, dairy, meat, seafood and other temperature-sensitive goods.":"फलफूल, तरकारी, दुग्धजन्य पदार्थ, मासु, समुद्री खाद्य तथा अन्य तापक्रम संवेदनशील वस्तुका लागि तापक्रम नियन्त्रित भण्डारण।",
"RIPENING TECHNOLOGY":"पकाउने प्रविधि","A controlled ripening environment designed for uniform banana ripening and consistent product quality.":"केरा समान रूपमा पकाउन र गुणस्तर कायम गर्न डिजाइन गरिएको नियन्त्रित वातावरण।",
"WATER COOLING":"पानी चिस्याउने","Water cooling and drinking-water solutions for offices, institutions, commercial spaces and public places.":"कार्यालय, संस्था, व्यावसायिक स्थान तथा सार्वजनिक स्थलका लागि पानी चिस्याउने तथा पिउने पानीका समाधान।",
"HUMIDIFICATION":"आर्द्रता नियन्त्रण","Humidification systems designed to add controlled moisture to cold rooms, cold storages and industrial environments.":"कोल्ड रुम, कोल्ड स्टोरेज तथा औद्योगिक वातावरणमा आवश्यक आर्द्रता कायम गर्ने प्रणाली।",
"REFRIGERATION":"रेफ्रिजरेसन","Commercial refrigeration equipment, including condensing and evaporator units for cold rooms and refrigeration applications.":"कोल्ड रुम तथा रेफ्रिजरेसन प्रयोजनका लागि कन्डेन्सिङ र इभापोरेटर युनिटसहितका व्यावसायिक उपकरण।",
"MORTUARY EQUIPMENT":"शव संरक्षण उपकरण","Climatrol refrigerated body storage with individual chamber temperature control. Available in 2, 4, 6 and 8-body sizes.":"प्रत्येक चेम्बरमा छुट्टाछुट्टै तापक्रम नियन्त्रण भएको Climatrol रेफ्रिजरेटेड शव भण्डारण प्रणाली। २, ४, ६ र ८ शव क्षमतामा उपलब्ध।",
"COMMERCIAL COOLING":"व्यावसायिक कुलिङ","Freezer solutions for businesses that need reliable frozen storage for products and supplies.":"वस्तु तथा सामग्री सुरक्षित रूपमा जमाएर राख्नुपर्ने व्यवसायका लागि भरपर्दो फ्रिजर समाधान।",
"Need help choosing the right solution?":"उपयुक्त समाधान छान्न सहयोग चाहिन्छ?","Tell us about your project and our team can discuss suitable options.":"तपाईंको परियोजनाबारे हामीलाई बताउनुहोस्, हाम्रो टोलीले उपयुक्त विकल्पबारे छलफल गर्नेछ।","Enquire Now →":"अहिले नै सोधपुछ गर्नुहोस् →",
"PRODUCTS & SERVICES":"उत्पादन तथा सेवाहरू","Temperature-controlled storage for fruits, vegetables, dairy, meat, seafood and other temperature-sensitive goods.":"फलफूल, तरकारी, दुग्धजन्य पदार्थ, मासु, समुद्री खाद्य तथा अन्य तापक्रम संवेदनशील वस्तुका लागि तापक्रम नियन्त्रित भण्डारण।",
"Enquire About This Product":"यस उत्पादनबारे सोधपुछ गर्नुहोस्","Or call us:":"वा फोन गर्नुहोस्:","PRODUCT OVERVIEW":"उत्पादनको परिचय","Designed around your":"तपाईंको आवश्यकताअनुसार","requirements":"तयार गरिएको","Key Features & Applications":"मुख्य विशेषता तथा प्रयोगहरू","Product Details":"उत्पादन विवरण","Configurations and specifications may vary by model and project. Contact our team for a tailored quotation.":"मोडेल तथा परियोजनाअनुसार संरचना र विशेषताहरू फरक हुन सक्छन्। आफ्नो आवश्यकताअनुसारको मूल्य प्रस्तावका लागि हाम्रो टोलीलाई सम्पर्क गर्नुहोस्।",
"WHY CHOOSE PINNACLE":"पिनाकल नै किन रोज्ने?","Reliable Support for Your":"तपाईंको व्यवसायका लागि भरपर्दो","Business":"सहयोग","Tailored Solutions":"आवश्यकताअनुसारका समाधान","Solutions planned around your products, space, capacity and business requirements.":"तपाईंका उत्पादन, स्थान, क्षमता र व्यावसायिक आवश्यकताअनुसार योजना बनाइएका समाधान।","Dependable refrigeration equipment selected to support consistent performance.":"स्थिर कार्यक्षमताका लागि छनोट गरिएका भरपर्दा रेफ्रिजरेसन उपकरण।","Professional guidance and technical support throughout your project.":"परियोजनाभर व्यावसायिक मार्गदर्शन तथा प्राविधिक सहयोग।",
"Looking for Cold Storage System?":"कोल्ड स्टोरेज प्रणाली खोज्दै हुनुहुन्छ?","Looking for Banana Ripening Chamber?":"केरा पकाउने चेम्बर खोज्दै हुनुहुन्छ?","Looking for Water Cooling System?":"पानी चिस्याउने प्रणाली खोज्दै हुनुहुन्छ?","Looking for Humidifier System?":"ह्युमिडिफायर प्रणाली खोज्दै हुनुहुन्छ?","Looking for Refrigeration Units?":"रेफ्रिजरेसन युनिट खोज्दै हुनुहुन्छ?","Looking for a Mortuary Cabinet?":"शव संरक्षण क्याबिनेट खोज्दै हुनुहुन्छ?","Looking for Commercial Freezer?":"व्यावसायिक फ्रिजर खोज्दै हुनुहुन्छ?","Looking for Water Dispenser?":"पानी डिस्पेन्सर खोज्दै हुनुहुन्छ?",
"Share your requirements with Pinnacle and Company.":"आफ्ना आवश्यकताहरू Pinnacle and Company सँग साझा गर्नुहोस्।","Contact Us →":"सम्पर्क गर्नुहोस् →","PRODUCT PHOTOS":"उत्पादनका तस्बिरहरू","Explore the":"हेर्नुहोस्",
"PROJECT":"परियोजना","GALLERY":"ग्यालरी","Our work, installations and moments from across Nepal.":"नेपालभरिका हाम्रा काम, जडान तथा गतिविधिका झलकहरू।","/ Gallery":"/ ग्यालरी","OUR WORK IN PICTURES":"तस्बिरमा हाम्रो काम","Explore Our":"हाम्रा","Projects":"परियोजनाहरू","A glimpse of Pinnacle's installations, cold storage projects and company activities.":"पिनाकलका जडान कार्य, कोल्ड स्टोरेज परियोजना तथा कम्पनीका गतिविधिका केही झलक।","View Photo":"तस्बिर हेर्नुहोस्",
"KNOWLEDGE & INSIGHTS":"ज्ञान तथा जानकारी","BLOG":"ब्लग","Ideas, guidance and insights on cold storage, refrigeration and cooling technologies.":"कोल्ड स्टोरेज, रेफ्रिजरेसन तथा कुलिङ प्रविधिबारे विचार, मार्गदर्शन र जानकारी।","/ Blog":"/ ब्लग","LATEST ARTICLES":"नयाँ लेखहरू","Insights for":"जानकारी","Better Cooling":"राम्रो कुलिङका लागि","Explore our articles and practical guidance from Pinnacle and Company.":"Pinnacle and Company का लेख तथा उपयोगी मार्गदर्शनहरू पढ्नुहोस्।","PINNACLE INSIGHTS":"पिनाकलका जानकारीहरू","TECHNOLOGY & GADGETS":"प्रविधि तथा उपकरण","Read Article":"लेख पढ्नुहोस्","COLD STORAGE GUIDE":"कोल्ड स्टोरेज मार्गदर्शन",
"WE'RE HERE TO HELP":"हामी सहयोगका लागि यहाँ छौँ","LET'S TALK ABOUT":"कुरा गरौँ","YOUR PROJECT.":"तपाईंको परियोजनाबारे।","From cold rooms and cold storage to commercial refrigeration, connect with our team to discuss your requirements.":"कोल्ड रुम तथा कोल्ड स्टोरेजदेखि व्यावसायिक रेफ्रिजरेसनसम्मका आवश्यकताबारे छलफल गर्न हाम्रो टोलीसँग सम्पर्क गर्नुहोस्।","/ Contact":"/ सम्पर्क","GET IN TOUCH":"सम्पर्कमा रहनुहोस्","Connect with":"सम्पर्क गर्नुहोस्","Pinnacle":"पिनाकल","Reach out by phone or email, or send us a message using the enquiry form.":"फोन वा इमेलमार्फत सम्पर्क गर्नुहोस्, वा सोधपुछ फारामबाट सन्देश पठाउनुहोस्।",
"LANDLINE":"कार्यालय फोन","Call our office":"हाम्रो कार्यालयमा फोन गर्नुहोस्","MOBILE":"मोबाइल","Speak with our team":"हाम्रो टोलीसँग कुरा गर्नुहोस्","EMAIL ADDRESS":"इमेल ठेगाना","Send us your enquiry":"आफ्नो सोधपुछ पठाउनुहोस्","VISIT OUR OFFICE":"हाम्रो कार्यालयमा आउनुहोस्","GET DIRECTIONS":"बाटो हेर्नुहोस्","Get directions ↗":"बाटो हेर्नुहोस् ↗","OPENING HOURS":"कार्यालय समय","Contact us during office hours.":"कार्यालय समयमा हामीलाई सम्पर्क गर्नुहोस्।","PROJECT ENQUIRY":"परियोजनाबारे सोधपुछ","Send us a message":"हामीलाई सन्देश पठाउनुहोस्","Tell us a little about what you need. We'll be happy to hear from you.":"तपाईंलाई के आवश्यक छ, छोटकरीमा लेख्नुहोस्। तपाईंको सन्देश पाउँदा हामीलाई खुसी लाग्नेछ।","Your Name":"तपाईंको नाम","Email Address":"इमेल ठेगाना","Telephone":"फोन नम्बर","Subject":"विषय","Message":"सन्देश","Send Enquiry":"सोधपुछ पठाउनुहोस्","Your email application will open with the enquiry details ready to send.":"सोधपुछका विवरणसहित तपाईंको इमेल एप खुल्नेछ।","FIND US":"हामीलाई भेट्नुहोस्","Visit Pinnacle":"पिनाकल आउनुहोस्","in Butwal":"बुटवलमा","Get Directions":"बाटो हेर्नुहोस्","YOUR COOLING PARTNER":"तपाईंको कुलिङ साझेदार","Let's build the right solution":"उपयुक्त समाधान निर्माण गरौँ","for your business.":"तपाईंको व्यवसायका लागि।",
"PROJECT GALLERY":"परियोजना ग्यालरी","Insights for Better Cooling":"राम्रो कुलिङका लागि जानकारी","Water Dispenser":"पानी डिस्पेन्सर","Cold Storage":"कोल्ड स्टोरेज","Banana Ripening":"केरा पकाउने","Water Cooling":"पानी चिस्याउने",
"Modular cold rooms and walk-in chiller rooms":"मोड्युलर कोल्ड रुम तथा वाक-इन चिलर रुम","Fruit and vegetable cold storage":"फलफूल तथा तरकारी भण्डारण","Walk-in freezer rooms":"वाक-इन फ्रिजर रुम","Custom dimensions and storage capacity":"आवश्यकताअनुसारको आकार तथा भण्डारण क्षमता","Applications across hospitality, dairy, horticulture, seafood and pharmacy":"होटल, दुग्ध उद्योग, बागवानी, समुद्री खाद्य तथा औषधि क्षेत्रमा प्रयोग",
"Controlled temperature management":"नियन्त्रित तापक्रम व्यवस्थापन","Uniform and controlled ethylene exposure":"एकरूप तथा नियन्त्रित इथिलिन प्रयोग","CO₂ gas ventilation":"CO₂ ग्यास भेन्टिलेसन","Designed for consistent ripening quality":"एकरूप रूपमा फल पकाउन डिजाइन गरिएको","Capacity and chamber dimensions customized":"क्षमता तथा चेम्बरको आकार आवश्यकताअनुसार",
"Cold water cooling options":"चिसो पानी उपलब्ध गराउने विकल्प","Suitable for offices and public places":"कार्यालय तथा सार्वजनिक स्थानका लागि उपयुक्त","Commercial-use solutions":"व्यावसायिक प्रयोगका समाधान","Product selection based on site requirements":"स्थानको आवश्यकताअनुसार उत्पादन छनोट",
"Ultrasonic cold-mist humidification":"अल्ट्रासोनिक चिसो-कुहिरो आर्द्रता प्रणाली","Fine mist distribution with internal fan":"आन्तरिक फ्यानमार्फत मसिनो कुहिरो वितरण","Humidity sensor and control panel options":"आर्द्रता सेन्सर तथा कन्ट्रोल प्यानलका विकल्प","Automatic water refill and flushing options":"स्वचालित पानी भर्ने तथा सफा गर्ने विकल्प","Low-water and high-temperature protection options":"कम पानी तथा उच्च तापक्रम सुरक्षा विकल्प",
"Condensing units for commercial applications":"व्यावसायिक प्रयोजनका कन्डेन्सिङ युनिट","Evaporator and cooling units":"इभापोरेटर तथा कुलिङ युनिट","Low- and medium-temperature options":"कम तथा मध्यम तापक्रमका विकल्प","Selection based on project requirements":"परियोजनाको आवश्यकताअनुसार छनोट",
"Designed for hospitals and mortuary facilities":"अस्पताल तथा शवगृहका लागि डिजाइन गरिएको","Individual temperature control for each chamber":"प्रत्येक चेम्बरको छुट्टाछुट्टै तापक्रम नियन्त्रण","Stainless steel cabinet construction":"स्टेनलेस स्टिल क्याबिनेट संरचना","Available in 2, 4, 6 and 8-body configurations":"२, ४, ६ र ८ शव क्षमतामा उपलब्ध","Designed for hygienic refrigerated body storage":"स्वच्छ रेफ्रिजरेटेड शव भण्डारणका लागि डिजाइन गरिएको",
"Commercial frozen-storage applications":"व्यावसायिक फ्रोजन भण्डारणका लागि","Configuration based on available space":"उपलब्ध स्थानअनुसार संरचना","Capacity selected for business needs":"व्यावसायिक आवश्यकताअनुसार क्षमता छनोट","Project consultation and installation support":"परियोजना परामर्श तथा जडान सहयोग",
"Hot, cold and normal drinking-water dispensers for offices, workplaces and commercial spaces.":"कार्यालय, कार्यस्थल तथा व्यावसायिक स्थानका लागि तातो, चिसो र सामान्य पानी दिने डिस्पेन्सर।",
"Hot, cold and room-temperature water options":"तातो, चिसो तथा सामान्य तापक्रमको पानीका विकल्प","Commercial-use models":"व्यावसायिक प्रयोगका मोडेल","Bottom-load design on selected models":"केही मोडेलमा तलबाट पानी राख्ने डिजाइन","Child-lock feature on selected models":"केही मोडेलमा चाइल्ड लक सुविधा","Compact options for offices and workplaces":"कार्यालय तथा कार्यस्थलका लागि सानो आकारका विकल्प",
"Welcome to Pinnacle And Company Pvt Ltd, where innovation meets efficiency in the realm of cold storage solutions. At Pinnacle And Company, we are pioneers in redefining the standards of cold storage efficiency.":"नवीनता र कार्यक्षमता जोडिने Pinnacle And Company Pvt Ltd मा स्वागत छ। कोल्ड स्टोरेज समाधानमा दक्षता र गुणस्तरका मापदण्डलाई अझ राम्रो बनाउने हाम्रो प्रयास निरन्तर छ।",
"A captivating exploration into the forefront of water cooling advancements. This insightful piece delves into the pioneering efforts of Pinnacle And Company Pvt Ltd in revolutionizing hydration technologies.":"पानी चिस्याउने प्रविधिमा भएका नयाँ विकासबारे जानकारीमूलक लेख। यसमा Pinnacle And Company Pvt Ltd ले पानी उपलब्ध गराउने प्रविधिमा ल्याएका सुधारका प्रयासहरू समेटिएका छन्।",
"An in-depth exploration shedding light on the intricate world of refrigeration technology. Join us as we embark on an illuminating journey into the core of cooling systems at Pinnacle And Company Pvt Ltd.":"रेफ्रिजरेसन प्रविधिको जटिल संसारलाई सरल रूपमा बुझाउने विस्तृत लेख। Pinnacle And Company Pvt Ltd का कुलिङ प्रणालीबारे जानौँ।",
"A comprehensive journey through the dynamic evolution of air conditioning technology at Pinnacle And Company Pvt Ltd. Join us as we unveil the fascinating story behind the mastery of climate control.":"Pinnacle And Company Pvt Ltd मा एयर कन्डिसनिङ प्रविधिको विकासबारे विस्तृत जानकारी। वातावरणीय तापक्रम नियन्त्रण प्रविधिको यात्रा बुझौँ।",
"An exploration into the intricate realm of cold storage technology at Pinnacle And Company Pvt Ltd.":"Pinnacle And Company Pvt Ltd का कोल्ड स्टोरेज प्रविधिबारे जानकारी।",
"How to Choose the Right Cold Storage System for Your Business":"आफ्नो व्यवसायका लागि सही कोल्ड स्टोरेज प्रणाली कसरी छान्ने",
"How to Choose the Right Cold Storage System for Your Business in Nepal. Cold storage is a critical investment for businesses in food processing, agriculture, pharmaceuticals and retail.":"नेपालमा आफ्नो व्यवसायका लागि सही कोल्ड स्टोरेज प्रणाली कसरी छान्ने? खाद्य प्रशोधन, कृषि, औषधि तथा खुद्रा व्यवसायका लागि कोल्ड स्टोरेज महत्त्वपूर्ण लगानी हो।"
});
  Object.assign(translations, {
    "ABOUT PINNACLE":"पिनाकलको बारेमा",
    "Engineering dependable cold-chain and refrigeration solutions for businesses across Nepal.":"नेपालभरका व्यवसायका लागि भरपर्दो कोल्ड चेन तथा रेफ्रिजरेसन समाधान प्रदान गर्दै।",
    "WHO WE ARE":"हामी को हौँ",
    "Pinnacle and Company Pvt. Ltd. is a Nepal-based supplier of cold rooms, cold storage and commercial refrigeration systems.":"Pinnacle and Company Pvt. Ltd. नेपालमा कोल्ड रुम, कोल्ड स्टोरेज तथा व्यावसायिक रेफ्रिजरेसन प्रणाली आपूर्ति गर्ने कम्पनी हो।",
    "What Drives":"हाम्रो कामको प्रेरणा",
    "Our Work":"हाम्रो काम",
    "Let's discuss your refrigeration needs.":"तपाईंको रेफ्रिजरेसन आवश्यकताबारे छलफल गरौँ।",
    "Talk to our team about your project, storage capacity or technical requirements.":"आफ्नो परियोजना, भण्डारण क्षमता वा प्राविधिक आवश्यकताबारे हाम्रो टोलीसँग कुरा गर्नुहोस्।",
    "Select a product to view photos, features and available product information.":"तस्बिर, विशेषता तथा उत्पादनसम्बन्धी जानकारी हेर्न उत्पादन छान्नुहोस्।",
    "Temperature-controlled storage for fruits, vegetables, dairy, meat, seafood and other temperature-sensitive goods.":"फलफूल, तरकारी, दुग्धजन्य पदार्थ, मासु, समुद्री खाद्य तथा तापक्रम संवेदनशील वस्तुका लागि तापक्रम नियन्त्रित भण्डारण।",
    "A controlled ripening environment designed for uniform banana ripening and consistent product quality.":"केरालाई एकरूप रूपमा पकाउन र उत्पादनको गुणस्तर कायम राख्न तयार गरिएको नियन्त्रित वातावरण।",
    "Water cooling and drinking-water solutions for offices, institutions, commercial spaces and public places.":"कार्यालय, संस्था, व्यावसायिक क्षेत्र तथा सार्वजनिक स्थानका लागि पानी चिस्याउने र पिउने पानीसम्बन्धी समाधान।",
    "Humidification systems designed to add controlled moisture to cold rooms, cold storages and industrial environments.":"कोल्ड रुम, कोल्ड स्टोरेज तथा औद्योगिक वातावरणमा नियन्त्रित आर्द्रता कायम गर्ने प्रणाली।",
    "Commercial refrigeration equipment, including condensing and evaporator units for cold rooms and refrigeration applications.":"कोल्ड रुम तथा अन्य रेफ्रिजरेसन प्रयोजनका लागि कन्डेन्सिङ र इभापोरेटर युनिटसहितका व्यावसायिक उपकरण।",
    "Climatrol refrigerated body storage with individual chamber temperature control. Available in 2, 4, 6 and 8-body sizes.":"प्रत्येक चेम्बरमा छुट्टाछुट्टै तापक्रम नियन्त्रण भएको Climatrol शव संरक्षण प्रणाली। २, ४, ६ र ८ शव क्षमतामा उपलब्ध।",
    "Freezer solutions for businesses that need reliable frozen storage for products and supplies.":"सामान तथा उत्पादनलाई सुरक्षित रूपमा जमाएर भण्डारण गर्नुपर्ने व्यवसायका लागि भरपर्दो फ्रिजर समाधान।",
    "Need help choosing the right solution?":"उपयुक्त समाधान छनोट गर्न सहयोग चाहिन्छ?",
    "Tell us about your project and our team can discuss suitable options.":"आफ्नो परियोजनाबारे जानकारी दिनुहोस्, हाम्रो टोलीले उपयुक्त विकल्पबारे छलफल गर्नेछ।",
    "Enquire Now →":"अहिले नै सोधपुछ गर्नुहोस् →",
    "PRODUCT OVERVIEW":"उत्पादनको परिचय",
    "Designed around your":"तपाईंको आवश्यकताअनुसार",
    "requirements":"तयार गरिएको",
    "Key Features & Applications":"मुख्य विशेषता तथा प्रयोग",
    "Product Details":"उत्पादन विवरण",
    "Configurations and specifications may vary by model and project. Contact our team for a tailored quotation.":"मोडेल तथा परियोजनाअनुसार संरचना र विवरण फरक हुन सक्छन्। आफ्नो आवश्यकताअनुसार मूल्य प्रस्तावका लागि हाम्रो टोलीसँग सम्पर्क गर्नुहोस्।",
    "WHY CHOOSE PINNACLE":"पिनाकल नै किन रोज्ने?",
    "Reliable Support for Your":"तपाईंको व्यवसायका लागि",
    "Business":"भरपर्दो सहयोग",
    "Tailored Solutions":"आवश्यकताअनुसारका समाधान",
    "Quality Equipment":"गुणस्तरीय उपकरण",
    "Installation & Support":"जडान तथा प्राविधिक सहयोग",
    "PRODUCT PHOTOS":"उत्पादनका तस्बिरहरू",
    "Looking for":"खोज्दै हुनुहुन्छ?",
    "Share your requirements with Pinnacle and Company.":"आफ्ना आवश्यकताहरू Pinnacle and Company सँग साझा गर्नुहोस्।",
    "Contact Us →":"सम्पर्क गर्नुहोस् →",
    "Enquire About This Product":"यस उत्पादनबारे सोधपुछ गर्नुहोस्",
    "Or call us:":"वा हामीलाई फोन गर्नुहोस्:",
    "Application":"प्रयोग",
    "Configuration":"संरचना",
    "Dimensions":"आकार",
    "Brand association":"सम्बन्धित ब्रान्ड",
    "Power source":"विद्युत् स्रोत",
    "Power / voltage":"विद्युत् शक्ति / भोल्टेज",
    "Voltage":"भोल्टेज",
    "Temperature":"तापक्रम",
    "Temperature range":"तापक्रमको दायरा",
    "Capacity":"क्षमता",
    "Storage capacity":"भण्डारण क्षमता",
    "Body material":"बडीको सामग्री",
    "Material":"सामग्री",
    "Frequency":"आवृत्ति",
    "Controls":"नियन्त्रण प्रणाली",
    "Use":"प्रयोग",
    "Type":"प्रकार",
    "Mist output":"कुहिरो उत्पादन क्षमता",
    "Droplet size":"थोपाको आकार",
    "Installation":"जडान",
    "Selection":"छनोट",
    "Brand":"ब्रान्ड",
    "Available sizes":"उपलब्ध आकार",
    "Cabinet size":"क्याबिनेटको आकार",
    "← Back to all articles":"← सबै लेखहरूमा फर्कनुहोस्",
    "More from Pinnacle":"पिनाकलका थप लेखहरू",
    "Need a Cooling Solution?":"कुलिङ समाधान चाहिन्छ?",
    "Talk to our team about your cold storage or refrigeration project.":"आफ्नो कोल्ड स्टोरेज वा रेफ्रिजरेसन परियोजनाबारे हाम्रो टोलीसँग कुरा गर्नुहोस्।",
    "Call our office":"हाम्रो कार्यालयमा फोन गर्नुहोस्",
    "Speak with our team":"हाम्रो टोलीसँग कुरा गर्नुहोस्",
    "Send us your enquiry":"आफ्नो सोधपुछ पठाउनुहोस्",
    "Visit our office":"हाम्रो कार्यालयमा आउनुहोस्",
    "OPENING HOURS":"कार्यालय समय",
    "PROJECT ENQUIRY":"परियोजनाबारे सोधपुछ",
    "Your email application will open with the enquiry details ready to send.":"सोधपुछका विवरणसहित तपाईंको इमेल एप खुल्नेछ।",
    "Air Conditioning Units":"एयर कन्डिसनिङ युनिट",
    "08 January 2024":"८ जनवरी २०२४",
    "24 July 2025":"२४ जुलाई २०२५",
    "Technology & Gadgets":"प्रविधि तथा उपकरण",
    "COLD STORAGE GUIDE":"कोल्ड स्टोरेज मार्गदर्शन",
    "PROJECT GALLERY":"परियोजना ग्यालरी",
    "Our work, installations and moments from across Nepal.":"नेपालभरिका हाम्रा काम, जडान तथा गतिविधिका झलकहरू।",
    "A glimpse of Pinnacle's installations, cold storage projects and company activities.":"पिनाकलका जडान कार्य, कोल्ड स्टोरेज परियोजना तथा कम्पनीका गतिविधिका केही झलक।",
    "Explore Our":"हाम्रा परियोजना",
    "Projects":"हरू",
    "Ideas, guidance and insights on cold storage, refrigeration and cooling technologies.":"कोल्ड स्टोरेज, रेफ्रिजरेसन तथा कुलिङ प्रविधिबारे विचार, मार्गदर्शन र जानकारी।",
    "Explore our articles and practical guidance from Pinnacle and Company.":"Pinnacle and Company का लेख तथा उपयोगी मार्गदर्शनहरू पढ्नुहोस्।",
    "Read Article":"लेख पढ्नुहोस्",
    "Send an enquiry":"सोधपुछ पठाउनुहोस्",
    "Your Name":"तपाईंको नाम",
    "Email Address":"इमेल ठेगाना",
    "Telephone":"फोन नम्बर",
    "Subject":"विषय",
    "Message":"सन्देश",
    "Send Enquiry":"सोधपुछ पठाउनुहोस्",
    "Let's build the right solution":"उपयुक्त समाधान निर्माण गरौँ",
    "for your business.":"तपाईंको व्यवसायका लागि।",
    "Explore Our Services":"हाम्रा सेवाहरू हेर्नुहोस्",
    "Get Directions":"बाटो हेर्नुहोस्",
    "GET DIRECTIONS":"बाटो हेर्नुहोस्",
    "PINNACLE INSIGHTS":"पिनाकलका जानकारीहरू",
    "LATEST ARTICLES":"नयाँ लेखहरू",
    "OUR WORK IN PICTURES":"तस्बिरमा हाम्रो काम"
  });
  Object.assign(translations, {
    "Pinnacle and Company Pvt. Ltd. is a Nepal-based supplier of cold rooms, cold storage and commercial refrigeration systems.":"पिनाकल एण्ड कम्पनी प्रा.लि. नेपालमा कोल्ड रुम, शीत भण्डारण तथा व्यावसायिक रेफ्रिजरेसन प्रणाली आपूर्ति गर्ने कम्पनी हो।",
    "Established with a commitment to delivering dependable refrigeration services, the company serves businesses across Nepal that require specialized cooling and storage facilities. Pinnacle is associated with Climatrol Corporation, India, and focuses on solutions tailored to the needs of each customer.":"भरपर्दो रेफ्रिजरेसन सेवा प्रदान गर्ने प्रतिबद्धताका साथ स्थापना भएको यस कम्पनीले विशेष प्रकारका शीतलन तथा भण्डारण सुविधाको आवश्यकता भएका नेपालभरका व्यवसायहरूलाई सेवा प्रदान गर्दै आएको छ। पिनाकल भारतको क्लाइमाट्रोल कर्पोरेसनसँग आबद्ध छ र प्रत्येक ग्राहकको आवश्यकता अनुसार उपयुक्त समाधान उपलब्ध गराउन केन्द्रित छ।",
    "Our work includes the design, supply, installation and maintenance of commercial refrigeration units and cold room facilities. From initial consultation to technical support, we aim to provide practical solutions, quality equipment and professional service.":"हाम्रो कार्यक्षेत्रमा व्यावसायिक रेफ्रिजरेसन उपकरण तथा कोल्ड रुमको डिजाइन, आपूर्ति, जडान र मर्मतसम्भार समावेश छन्। प्रारम्भिक परामर्शदेखि प्राविधिक सहयोगसम्म, हामी व्यावहारिक समाधान, गुणस्तरीय उपकरण र व्यावसायिक सेवा प्रदान गर्न प्रतिबद्ध छौँ।",
    "Reliable Cooling.":"भरपर्दो शीतलता।",
    "Lasting Confidence.":"दीर्घकालीन विश्वास।",
    "ABOUT PINNACLE":"पिनाकलको परिचय",
    "ABOUT PINNACLE":"पिनाकलको परिचय",
    "What Drives":"हाम्रो कामको प्रेरणा",
    "Our Work":"हाम्रो काम",
    "Building a Trusted Future":"विश्वासिलो भविष्य निर्माण",
    "Preserving What Matters":"महत्त्वपूर्ण वस्तुको संरक्षण",
    "Service You Can Rely On":"भरपर्दो सेवा",
    "Expertise Across":"विभिन्न क्षेत्रमा विशेषज्ञता",
    "Cooling Solutions":"शीतलन समाधान",
    "Cold Rooms & Cold Storage":"कोल्ड रुम तथा शीत भण्डारण",
    "Chiller rooms, freezer rooms and storage for temperature-sensitive products.":"चिलर रुम, फ्रिजर रुम तथा तापक्रम संवेदनशील वस्तुको भण्डारण।",
    "Banana Ripening Chambers":"केरा पकाउने चेम्बर",
    "Controlled ripening environments for consistent product quality.":"एकरूप उत्पादन गुणस्तरका लागि नियन्त्रित पकाउने वातावरण।",
    "Commercial Refrigeration":"व्यावसायिक रेफ्रिजरेसन",
    "Refrigeration equipment and technical support for commercial applications.":"व्यावसायिक प्रयोजनका लागि रेफ्रिजरेसन उपकरण तथा प्राविधिक सहयोग।",
    "Solutions Delivered":"उपलब्ध गराइएका समाधान",
    "Across Nepal":"नेपालभर",
    "Explore photographs from our projects, installations and company activities.":"हाम्रा परियोजना, जडान कार्य तथा कम्पनीका गतिविधिका तस्बिरहरू हेर्नुहोस्।",
    "View Project Gallery":"परियोजनाका तस्बिरहरू हेर्नुहोस्",
    "Let's discuss your refrigeration needs.":"तपाईंको रेफ्रिजरेसन आवश्यकताबारे छलफल गरौँ।",
    "Talk to our team about your project, storage capacity or technical requirements.":"आफ्नो परियोजना, भण्डारण क्षमता वा प्राविधिक आवश्यकताबारे हाम्रो टोलीसँग कुरा गर्नुहोस्।",
    "Contact Pinnacle":"पिनाकलसँग सम्पर्क गर्नुहोस्",
    "Pinnacle and Company Pvt. Ltd. provides commercial refrigeration and cold chain solutions, based in Butwal, Nepal.":"पिनाकल एण्ड कम्पनी प्रा.लि. बुटवल, नेपालमा आधारित व्यावसायिक रेफ्रिजरेसन तथा शीत शृङ्खला समाधान प्रदायक कम्पनी हो।",
    "Information":"जानकारी",
    "Services Category":"सेवाका प्रकारहरू",
    "Contact Us":"सम्पर्क गर्नुहोस्",
    "Cold Storage System":"शीत भण्डारण प्रणाली",
    "Banana Ripening Chamber":"केरा पकाउने चेम्बर",
    "Water Cooling System":"पानी चिस्याउने प्रणाली",
    "Humidifier System":"आर्द्रता कायम गर्ने प्रणाली",
    "Refrigeration Units":"रेफ्रिजरेसन उपकरण",
    "Home":"गृहपृष्ठ",
    "About Us":"हाम्रो परिचय",
    "Call Us":"फोन गर्नुहोस्"
  });

  Object.assign(translations, {
    "COLD ROOM &":"कोल्ड रुम तथा",
    "COLD STORAGE":"शीत भण्डारण",
    "SOLUTIONS":"समाधान",
    "Reliable refrigeration and cold chain solutions designed to preserve quality, protect your products and support your business.":"गुणस्तर कायम राख्न, तपाईंका उत्पादन सुरक्षित राख्न र व्यवसायलाई सहयोग गर्न तयार गरिएका भरपर्दा रेफ्रिजरेसन तथा शीत शृङ्खला समाधान।",
    "Explore Services":"सेवाहरू हेर्नुहोस्",
    "Contact Us":"सम्पर्क गर्नुहोस्",
    "Professional Refrigeration":"व्यावसायिक रेफ्रिजरेसन",
    "Solutions in Nepal":"नेपालमा उपलब्ध समाधान",
    "Cold Storage Solutions":"शीत भण्डारण समाधान",
    "Designed for your needs":"तपाईंको आवश्यकताअनुसार तयार",
    "Installation & Support":"जडान तथा सहयोग",
    "Professional technical service":"व्यावसायिक प्राविधिक सेवा",
    "Quality Equipment":"गुणस्तरीय उपकरण",
    "Dependable performance":"भरपर्दो कार्यक्षमता",
    "Serving Across Nepal":"नेपालभर सेवा",
    "Based in Butwal, Nepal":"बुटवल, नेपालमा आधारित",
    "WHAT WE DO":"हामी के गर्छौँ",
    "COLD ROOM AND":"कोल्ड रुम तथा",
    "COLD STORAGES":"शीत भण्डारण",
    "Cold storage facilities maintain low temperatures to preserve perishable items like fruits, vegetables, meat, dairy and ice cream products. The controlled environment helps prolong shelf life and maintain product quality.":"फलफूल, तरकारी, मासु, दुग्धजन्य तथा आइसक्रिमजस्ता छिटो बिग्रने वस्तु सुरक्षित राख्न कोल्ड स्टोरेजमा न्यून तापक्रम कायम गरिन्छ। नियन्त्रित वातावरणले वस्तुको आयु बढाउन र गुणस्तर जोगाउन मद्दत गर्छ।",
    "View More":"थप हेर्नुहोस्",
    "SPECIALIZED SOLUTION":"विशेष समाधान",
    "BANANA RIPENING":"केरा पकाउने",
    "CHAMBER":"चेम्बर",
    "Banana ripening chambers are engineered to support a controlled and uniform ripening process through temperature management, ethylene exposure and ventilation. Designed to help deliver consistent quality.":"केरा पकाउने चेम्बर तापक्रम व्यवस्थापन, इथिलिन ग्यास तथा हावा आवतजावतमार्फत नियन्त्रित र एकरूप पकाउने प्रक्रिया सुनिश्चित गर्न तयार गरिन्छ। यसले उत्पादनको गुणस्तर एकरूप राख्न मद्दत गर्छ।",
    "PURE & COOL":"स्वच्छ र शीतल",
    "WATER COOLING":"पानी चिस्याउने",
    "SYSTEM":"प्रणाली",
    "We provide water cooling solutions for workplaces and public spaces. Explore hot, cold and normal water dispensers and cooling systems built for everyday use.":"हामी कार्यस्थल तथा सार्वजनिक स्थानका लागि पानी चिस्याउने समाधान उपलब्ध गराउँछौँ। दैनिक प्रयोगका लागि तातो, चिसो र सामान्य पानी दिने डिस्पेन्सर तथा कुलिङ प्रणालीहरू हेर्नुहोस्।",
    "ABOUT OUR COMPANY":"हाम्रो कम्पनीको परिचय",
    "Reliable Cooling.":"भरपर्दो शीतलता।",
    "Lasting Confidence.":"दीर्घकालीन विश्वास।",
    "Pinnacle and Company Pvt. Ltd. is a supplier of cold rooms, cold storage and commercial refrigeration systems in Nepal. Associated with Climatrol Corporation, India, we serve diverse industries requiring specialized cooling and storage facilities.":"पिनाकल एण्ड कम्पनी प्रा.लि. नेपालमा कोल्ड रुम, शीत भण्डारण तथा व्यावसायिक रेफ्रिजरेसन प्रणाली आपूर्ति गर्ने कम्पनी हो। भारतको क्लाइमाट्रोल कर्पोरेसनसँग आबद्ध यस कम्पनीले विशेष शीतलन तथा भण्डारण सुविधा आवश्यक पर्ने विभिन्न उद्योगलाई सेवा प्रदान गर्दै आएको छ।",
    "Our expertise includes designing, installing and maintaining commercial refrigeration units and cold room facilities tailored to business requirements. We are committed to dependable products, professional service and customer satisfaction.":"हाम्रो विशेषज्ञतामा व्यवसायको आवश्यकताअनुसार व्यावसायिक रेफ्रिजरेसन उपकरण तथा कोल्ड रुमको डिजाइन, जडान र मर्मतसम्भार समावेश छन्। हामी भरपर्दा उत्पादन, व्यावसायिक सेवा र ग्राहक सन्तुष्टिप्रति प्रतिबद्ध छौँ।",
    "Know More About Us":"हाम्रोबारे थप जान्नुहोस्",
    "OUR PRODUCTS & SERVICES":"हाम्रा उत्पादन तथा सेवाहरू",
    "Solutions for Every":"हरेक आवश्यकताका लागि",
    "Cooling Need":"शीतलन समाधान",
    "Explore our range of commercial refrigeration and cooling systems.":"हाम्रा व्यावसायिक रेफ्रिजरेसन तथा कुलिङ प्रणालीहरूको दायरा हेर्नुहोस्।",
    "01 / COLD STORAGE":"०१ / शीत भण्डारण",
    "Cold Storage System":"शीत भण्डारण प्रणाली",
    "Modular cold rooms, fruit and vegetable storage, chillers and freezer rooms.":"मोड्युलर कोल्ड रुम, फलफूल तथा तरकारी भण्डारण, चिलर र फ्रिजर रुम।",
    "View Product Details →":"उत्पादनको विवरण हेर्नुहोस् →",
    "02 / WATER COOLING":"०२ / पानी चिस्याउने प्रणाली",
    "Water Cooling System":"पानी चिस्याउने प्रणाली",
    "Cold water coolers, hot and cold units and water dispensers.":"चिसो पानीका कुलर, तातो तथा चिसो पानी दिने युनिट र वाटर डिस्पेन्सर।",
    "03 / HUMIDIFICATION":"०३ / आर्द्रता व्यवस्थापन",
    "Humidifier System":"आर्द्रता कायम गर्ने प्रणाली",
    "Ultrasonic, centrifugal and plate humidifier systems.":"अल्ट्रासोनिक, सेन्ट्रिफ्युगल तथा प्लेट ह्युमिडिफायर प्रणाली।",
    "04 / REFRIGERATION":"०४ / रेफ्रिजरेसन",
    "Refrigeration Units":"रेफ्रिजरेसन उपकरण",
    "Evaporator units, condensing units and commercial refrigeration.":"इभापोरेटर युनिट, कन्डेन्सिङ युनिट तथा व्यावसायिक रेफ्रिजरेसन।",
    "05 / MORTUARY EQUIPMENT":"०५ / शव संरक्षण उपकरण",
    "Mortuary Cabinet":"शव संरक्षण क्याबिनेट",
    "Hygienic refrigerated body storage with individual temperature control. Available in 2, 4, 6 and 8-body configurations.":"छुट्टाछुट्टै तापक्रम नियन्त्रणसहितको स्वच्छ तथा शीतल शव भण्डारण प्रणाली। २, ४, ६ र ८ शव क्षमतामा उपलब्ध।",
    "06 / COMMERCIAL":"०६ / व्यावसायिक",
    "Commercial Freezer":"व्यावसायिक फ्रिजर",
    "Commercial freezer solutions for a range of business applications.":"विभिन्न व्यावसायिक प्रयोजनका लागि फ्रिजर समाधान।",
    "LET'S WORK TOGETHER":"सँगै काम गरौँ",
    "We are your trusted partner":"हामी तपाईंका विश्वासिला साझेदार हौँ",
    "to build something new.":"नयाँ समाधान निर्माण गर्न।",
    "Tell us about your cooling and storage requirements. Our team is ready to help.":"तपाईंको कुलिङ तथा भण्डारण आवश्यकताबारे हामीलाई बताउनुहोस्। हाम्रो टोली सहयोग गर्न तयार छ।",
    "Send Message":"सन्देश पठाउनुहोस्",
    "The Best Price":"उचित मूल्य",
    "Value-focused solutions":"उचित मूल्यमा उपयोगी समाधान",
    "Daily Consultant":"निरन्तर परामर्श",
    "Support for your requirements":"तपाईंको आवश्यकताअनुसार सहयोग",
    "Customer Design":"ग्राहकको आवश्यकताअनुसार डिजाइन",
    "Solutions tailored to your needs":"तपाईंको आवश्यकताअनुसारका समाधान",
    "Premium Quality":"उत्कृष्ट गुणस्तर",
    "Reliable equipment and service":"भरपर्दा उपकरण तथा सेवा",
    "Pinnacle and Company Pvt. Ltd. works in commercial refrigeration and cold chain solutions, based in Butwal, Nepal.":"पिनाकल एण्ड कम्पनी प्रा.लि. बुटवल, नेपालमा आधारित व्यावसायिक रेफ्रिजरेसन तथा शीत शृङ्खला समाधानमा कार्यरत कम्पनी हो।",
    "Information":"जानकारी",
    "Services Category":"सेवाका प्रकारहरू"
  });

  const keys=Object.keys(translations).sort((a,b)=>b.length-a.length);
  const switcher='<div class="language-switch" role="group" aria-label="Choose language"><button type="button" class="lang-btn" data-lang="en" aria-pressed="true">EN</button><span aria-hidden="true">|</span><button type="button" class="lang-btn" data-lang="ne" aria-pressed="false">नेपाली</button></div>';
  function translate(lang){
    if(lang!=="en" && lang!=="ne") return;
    document.documentElement.lang=lang;
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
      const parent=node.parentElement;
      if(!parent || parent.closest(".language-switch") || ["SCRIPT","STYLE","NOSCRIPT","TEXTAREA"].includes(parent.tagName)) continue;
      if(typeof node.__pinnacleOriginal==="undefined") node.__pinnacleOriginal=node.nodeValue;
      let value=node.__pinnacleOriginal;
      if(lang==="ne"){
        for(const key of keys) if(value.includes(key)) value=value.split(key).join(translations[key]);
      }
      node.nodeValue=value;
    }
    document.querySelectorAll(".lang-btn").forEach(btn=>{
      const active=btn.dataset.lang===lang;
      btn.classList.toggle("active",active);
      btn.setAttribute("aria-pressed",String(active));
    });
    document.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el=>{
      ["placeholder","aria-label","title"].forEach(attr=>{
        const original=el.getAttribute("data-pinnacle-"+attr) ?? el.getAttribute(attr);
        if(original===null) return;
        if(!el.hasAttribute("data-pinnacle-"+attr)) el.setAttribute("data-pinnacle-"+attr,original);
        const source=el.getAttribute("data-pinnacle-"+attr);
        let value=source;
        if(lang==="ne") for(const key of keys) if(value.includes(key)) value=value.split(key).join(translations[key]);
        el.setAttribute(attr,value);
      });
    });
    try{localStorage.setItem("pinnacle-language",lang);}catch(e){}
  }
  window.setPinnacleLanguage=translate;
  document.addEventListener("click",event=>{
    const btn=event.target.closest(".lang-btn");
    if(btn) translate(btn.dataset.lang);
  });
  function initPinnacleLanguage(){
    if(!document.querySelector(".language-switch")){
      const nav=document.querySelector(".main-nav");
      if(nav) nav.insertAdjacentHTML("beforebegin",switcher);
    }
    let saved="en";
    try{saved=localStorage.getItem("pinnacle-language")||"en";}catch(e){}
    translate(saved);
  }
  /* This file is loaded at the end of each page, so initialize immediately. */
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",initPinnacleLanguage,{once:true});
  }else{
    initPinnacleLanguage();
  }
})();