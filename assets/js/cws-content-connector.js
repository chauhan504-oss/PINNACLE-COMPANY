/* Chauhan Web Solutions — published content connector for Pinnacle.
   Applies published content only; fields are also marked for the visual editor.
*/
(() => {
  "use strict";
  const SUPABASE_URL="https://bqyjqsweuybhktznftpi.supabase.co";
  const SUPABASE_KEY="sb_publishable_BJtcd_AAzLwznixndZnjnA_v3YOXvvi";
  const SITE_ID="b50a65d2-4eb0-4f8b-b43e-f9d198ad0f43";
  const page=(location.pathname.split("/").pop()||"index.html").replace(/\.html?$/i,"").toLowerCase();
  const section=page==="index"?"homepage":page;
  const safeUrl=(v,protocols=["http:","https:","mailto:","tel:"])=>{try{const u=new URL(String(v||""),location.href);return protocols.includes(u.protocol)?u.href:"";}catch{return"";}};
  const mark=(node,field)=>{if(node){node.dataset.cwsSection=section;node.dataset.cwsField=field;}return node;};
  const first=(selectors)=>{for(const s of selectors){const n=document.querySelector(s);if(n)return n;}return null;};
  function bindPage(){
    if(section==="homepage"){
      mark(first([".hero-content h1"]),"hero_title");mark(first([".hero-content p"]),"hero_description");
      mark(first([".hero-slide"]),"hero_image");
      const heroButton=first([".hero-actions .btn-red"]);mark(heroButton,"cta_button_text");
      if(heroButton)heroButton.dataset.cwsUrlField="cta_button_url";
      const coldStorage=document.querySelector("#cold-storage");
      if(coldStorage){
        mark(coldStorage.querySelector(".feature-copy h2"),"cold_storage_heading");
        mark(coldStorage.querySelector(".feature-copy p"),"cold_storage_description");
        // Keep the homepage cold-storage image on its verified local asset.
        // Do not bind this image to the CMS: an old published URL was replacing it after load.
        const coldStorageImage=coldStorage.querySelector(".feature-photo img");
        if(coldStorageImage){
          coldStorageImage.removeAttribute("data-cws-section");
          coldStorageImage.removeAttribute("data-cws-field");
          coldStorageImage.dataset.cwsImageLocked="true";
          // Keep this homepage image pinned to its local asset even if another CMS script changes src later.
          const lockedImageSrc=coldStorageImage.getAttribute("src");
          if(lockedImageSrc){
            const restoreLockedImage=()=>{
              if(coldStorageImage.getAttribute("src")!==lockedImageSrc){
                coldStorageImage.setAttribute("src",lockedImageSrc);
              }
            };
            new MutationObserver(restoreLockedImage).observe(coldStorageImage,{attributes:true,attributeFilter:["src"]});
            coldStorageImage.addEventListener("error",()=>{
              if(coldStorageImage.getAttribute("src")!==lockedImageSrc) coldStorageImage.setAttribute("src",lockedImageSrc);
            });
          }
        }
      }
      const banana=document.querySelector("#banana");
      if(banana){
        mark(banana.querySelector(".feature-copy h2"),"banana_heading");
        mark(banana.querySelector(".feature-copy p"),"banana_description");
        mark(banana.querySelector(".feature-photo img"),"banana_image");
      }
      const water=document.querySelector("#water");
      if(water){
        mark(water.querySelector(".feature-copy h2"),"water_heading");
        mark(water.querySelector(".feature-copy p"),"water_description");
        mark(water.querySelector(".feature-photo img"),"water_image");
      }
      
      
      const homeAbout=first([".about-copy"]);
      if(homeAbout){
        const paragraphs=homeAbout.querySelectorAll("p");
        if(paragraphs[0])mark(paragraphs[0],"intro_description");
        if(paragraphs[1])mark(paragraphs[1],"about_description_2");
        mark(homeAbout.querySelector("h2"),"intro_heading");
      }
      const serviceTitle=first([".products-section .section-heading h2"]);mark(serviceTitle,"products_heading");
      mark(first([".products-section .section-heading p"]),"products_description");
      const phone=first([".topbar a[href^='tel:']"]);mark(phone,"header_phone");
      mark(first([".topbar a[href^='mailto:']"]),"header_email");
      mark(first(["footer .footer-brand p"]),"footer_description");
    } else if(section==="about"){
      mark(first([".about-hero h1"]),"title");mark(first([".about-hero p"]),"subtitle");
      mark(first([".about-story-copy h2"]),"heading_2");mark(first([".about-lead"]),"description");
      const ps=document.querySelectorAll(".about-story-copy p");if(ps[1])mark(ps[1],"description_2");
      const purpose=document.querySelectorAll(".about-purpose-grid article p");if(purpose[0])mark(purpose[0],"vision");if(purpose[1])mark(purpose[1],"mission");if(purpose[2])mark(purpose[2],"values");
      mark(first([".about-story-photo img"]),"image_url");
    } else if(section==="services"){
      mark(first([".service-page-hero h1"]),"title");mark(first([".service-page-hero p"]),"subtitle");
      mark(first([".products-section .section-heading h2"]),"heading_2");mark(first([".products-section .section-heading p"]),"description");
    } else if(section==="contact"){
      mark(first([".contact-hero h1"]),"title");mark(first([".contact-hero p"]),"subtitle");
      mark(first([".contact-heading h2"]),"heading_2");mark(first([".contact-heading p"]),"description");
      mark(first([".contact-info-card[href^='tel:'] h3"]),"phone");mark(first([".contact-info-card[href^='mailto:'] h3"]),"email");
      mark(first([".contact-address-card h3"]),"address");
    } else if(section==="gallery"){
      mark(first([".about-hero h1"]),"title");mark(first([".about-hero p"]),"subtitle");
      mark(first([".gallery-section .section-heading h2"]),"heading_2");mark(first([".gallery-section .section-heading p"]),"description");
      mark(first([".about-hero img"]),"image_url");
    } else if(section.startsWith("blog-")){
      mark(first([".blog-detail-hero h1"]),"title");mark(first([".blog-detail-hero p"]),"subtitle");
      mark(first([".blog-featured-image img"]),"image_url");
      mark(first([".blog-article > p"]),"description");
      const body=document.querySelectorAll(".blog-article > p");if(body[1])mark(body[1],"description_2");
    } else if(["banana-ripening","cold-storage","commercial-freezer","humidifier","mortuary-cabinet","refrigeration-units","water-cooling"].includes(section)){
      mark(first([".service-page-hero h1"]),"title");mark(first([".service-page-hero p"]),"subtitle");
      mark(first([".service-overview h2"]),"title");mark(first([".service-overview p"]),"description");
      mark(first([".service-main-photo img"]),"image_url");
      mark(first([".service-description h2"]),"heading_2");
      mark(first([".service-description > p"]),"description_2");
      const ul=first([".service-feature-list"]);mark(ul,"features");
      const detail=document.querySelector(".service-spec-card dl");mark(detail,"specifications");
      let apps=document.querySelector(".cws-applications-list");
      if(!apps){const wrap=document.createElement("div");wrap.className="cws-applications";const heading=document.createElement("h3");heading.textContent="Applications";apps=document.createElement("ul");apps.className="cws-applications-list";wrap.append(heading,apps);const desc=first([".service-description"]);if(desc)desc.append(wrap);}
      mark(apps,"applications");
      const btn=first([".service-overview a.btn"]);mark(btn,"button_text");
    } else if(section==="blog"){
      mark(first([".blog-hero h1"]),"title");mark(first([".blog-hero p"]),"subtitle");
    }
  }
  function setValue(node,field,value){
    if(!node||typeof value!=="string"||!value.trim())return;
    if(field==="cold_storage_heading"&&node.tagName==="H2"){
      const parts=value.split(/\\n|<br\\s*\\/?\s*>/i).map(x=>x.replace(/<[^>]*>/g,"").trim()).filter(Boolean);
      node.replaceChildren(document.createTextNode(parts[0]||value));
      if(parts[1]){node.append(document.createElement("br"));const em=document.createElement("em");em.textContent=parts.slice(1).join(" ");node.append(em);}
    }else if(/image|photo|banner/i.test(field)){
      const url=safeUrl(value,["http:","https:"]);if(!url)return;
      if(node instanceof HTMLImageElement){const fallback=node.dataset.cwsFallback||node.getAttribute("src")||"";node.onerror=()=>{node.onerror=null;if(fallback&&node.src!==new URL(fallback,location.href).href)node.src=fallback;};node.src=url;}else node.style.backgroundImage='url("'+url.replace(/["\\]/g,"\\$&")+'")';
    }else if(field==="button_url"&&node instanceof HTMLAnchorElement){const u=safeUrl(value);if(u)node.href=u;}
    else if(field==="header_phone"||field==="phone"){
      node.textContent=value;const a=node.closest("a")||node;if(a instanceof HTMLAnchorElement)a.href="tel:"+value.replace(/[^0-9+]/g,"");
    }else if(field==="email"||field==="header_email"){
      node.textContent=value;const a=node.closest("a")||node;if(a instanceof HTMLAnchorElement)a.href="mailto:"+value;
    }else if(field==="specifications"&&node.tagName==="DL"){
      node.replaceChildren(...value.split(/\\n/).map(line=>line.trim()).filter(Boolean).map(line=>{const parts=line.split(":");const row=document.createElement("div");const dt=document.createElement("dt");const dd=document.createElement("dd");dt.textContent=(parts.shift()||"Specification").trim();dd.textContent=parts.join(":").trim()||"As specified";row.append(dt,dd);return row;}));
    }else if(field==="features"||field==="applications"||field==="service_list"||field==="featured_services"||field==="values"){
      if(node.tagName==="UL"||node.tagName==="OL"){node.replaceChildren(...value.split(/\n|;/).map(x=>x.trim()).filter(Boolean).map(x=>{const li=document.createElement("li");li.textContent=x;return li;}));}
      else node.textContent=value;
    }else node.textContent=value;
  }
  async function run(){
    try{
      bindPage();
      if(!window.supabase?.createClient)return;
      const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
      const {data,error}=await db.from("site_content").select("section_key,published_content").eq("site_id",SITE_ID).not("published_content","is",null);
      if(error)throw error;
      for(const row of data||[]){
        const key=row.section_key,content=row.published_content||{};
        for(const [field,value] of Object.entries(content)){
          if(typeof value!=="string"||!value.trim())continue;
          document.querySelectorAll('[data-cws-section="'+CSS.escape(key)+'"][data-cws-field="'+CSS.escape(field)+'"]').forEach(n=>setValue(n,field,value));
        }
      }
      const linkField=document.querySelector('[data-cws-section="homepage"][data-cws-url-field="cta_button_url"]');
      const linkValue=data.find(row=>row.section_key==="homepage")?.published_content?.cta_button_url;
      const linkUrl=safeUrl(linkValue);
      if(linkField&&linkUrl&&linkField instanceof HTMLAnchorElement)linkField.href=linkUrl;
      document.documentElement.dataset.cwsContent="loaded";
    }catch(e){console.warn("CWS content connector:",e.message);}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();
})();