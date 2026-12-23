"use strict";
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const projects=[
 {id:"property",title:"AWS Cloud-Native Property Search",category:"Cloud",date:"2026",summary:"Designed and implemented a cloud-native application using Terraform, serverless APIs, authenticated search, and managed data services.",context:"Deliver a cloud-hosted property search and comparison workflow with separate frontend, identity, API, storage, and compute layers.",work:["Provisioned AWS resources through Terraform and deployed a static S3 frontend.","Configured an API Gateway HTTP API with Cognito JWT authorization and Python Lambda functions.","Implemented cache-first geocoding with DynamoDB and generated property attributes; configured Aurora PostgreSQL for profile storage.","Combined scoped IAM roles and CloudWatch logging with an asynchronous comparison worker hosted on ECS Fargate."],outcome:"Validated address search, cached results, and an end-to-end containerized ranking workflow using illustrative property data. Profile persistence was configured but not fully validated.",tools:["AWS","Terraform","Amazon S3","API Gateway HTTP API","AWS Lambda","DynamoDB","Aurora PostgreSQL","Cognito","IAM","CloudWatch"],arch:"property"},
 {id:"container",title:"Containerized Property Ranking on AWS",category:"DevOps",date:"Dec 2026",summary:"Built a Docker-based ranking service that runs as an on-demand ECS Fargate task, with ECR image storage and asynchronous job tracking.",context:"Separate long-running comparison workloads from synchronous API requests and execute compute only when required.",work:["Packaged a Python ranking worker into a Docker image and published it to a private Amazon ECR repository.","Configured an ECS Fargate task definition, distinct IAM execution and task roles, and CloudWatch logging.","Implemented Lambda job submission, DynamoDB job-state tracking, and browser polling for results.","Enabled ECR image scanning and validated a completed comparison using generated property data."],outcome:"Demonstrated image-to-runtime deployment, asynchronous workload orchestration, and transparent ranking. Amazon EKS and automated CI/CD remain proposed enhancements.",tools:["Docker","Amazon ECR","Amazon ECS","AWS Fargate","DynamoDB","IAM","CloudWatch"],arch:"container"},
 {id:"kubernetes",title:"Kubernetes Administration & Security Hardening",category:"Security",date:"Dec 2026",summary:"Configured Kubernetes workloads, network isolation, audit policies, and CIS-aligned security checks in a local cluster.",context:"Develop practical Kubernetes administration and security-hardening skills in a reproducible local lab.",work:["Deployed and configured Kubernetes workloads in a local kind cluster.","Applied NetworkPolicy controls to restrict permitted workload traffic.","Reviewed API server audit policies and configuration against CIS Benchmark guidance."],outcome:"Demonstrated practical workload administration, network security, and cluster configuration auditing.",tools:["Kubernetes","kind","Docker","NetworkPolicy","CIS Benchmark","Audit policy"],arch:"kubernetes"},
 {id:"banking",title:"AWS Serverless Banking Application",category:"Cloud",date:"May – Aug 2025",summary:"Implemented separate customer-profile and transaction-processing paths using AWS managed services.",context:"Design a sample banking application with distinct data and processing responsibilities.",work:["Hosted the static frontend on Amazon S3.","Implemented dedicated AWS Lambda functions for profile and transaction operations.","Configured DynamoDB for profile data, Aurora Serverless for transactions, and IAM permissions for backend access."],outcome:"Demonstrated modular serverless design with dedicated data stores and access controls.",tools:["Amazon S3","AWS Lambda","DynamoDB","Aurora Serverless","AWS IAM"],arch:"banking"},
 {id:"network",title:"Network Infrastructure & Secure Remote Access",category:"Networking",date:"Dec 2026",summary:"Configured switch management connectivity and verified remote administration through SSH.",context:"Validate essential switch management, reachability, and secure remote access in Cisco Packet Tracer.",work:["Configured the VLAN 1 switch virtual interface for management.","Verified IP connectivity using ping.","Established and validated remote SSH access."],outcome:"Demonstrated management-plane configuration and systematic connectivity troubleshooting.",tools:["Cisco Packet Tracer","TCP/IP","VLAN","SSH","Ping"],arch:"network"},
 {id:"research",title:"Research Systems & Workstation Standardization",category:"Systems",date:"May – Aug 2025",summary:"Standardized 12 research workstations and developed a MongoDB-backed submission interface.",context:"Support reproducible computing environments and centralized research data submission.",work:["Standardized the computing environment across 12 research workstations.","Documented configuration steps to support reproducibility.","Developed a MongoDB-backed website to centralize research submissions and retrieval."],outcome:"Delivered a repeatable workstation configuration and centralized research submission workflow.",tools:["MongoDB","Workstation configuration","Technical documentation"],arch:"research"}
];
const credentials=[
 ["CCNA: 1 (Introduction to Networks)","Cisco Networking Academy","Dec 2026","","Networking","Training","CISCO","cisco"],
 ["CKA: Certified Kubernetes Administrator","The Linux Foundation","Nov 2026","Nov 2028","DevOps","Certification","CKA","k8s"],
 ["GitHub Actions (GH-200)","Microsoft","Oct 2026","Oct 2028","DevOps","Certification","GH","microsoft"],
 ["Cloud DevOps","Intel","Sep 2026","Sep 2029","DevOps","Credential","INTEL","other"],
 ["Associate of Science — Computer Science","Prince George’s Community College","Dec 2025","","Education","Degree","PGCC","pgcc"],
 ["Well-Architected Proficient","Amazon Web Services (AWS)","Aug 2026","","Cloud","Credential","AWS","aws"],
 ["AWS Certified Solutions Architect – Associate","Amazon Web Services (AWS)","Aug 2026","Aug 2029","Cloud","Certification","AWS","aws"],
 ["Fortinet Network Security Expert Level 3: Certified Associate","Fortinet","Jul 2026","","Security","Certification","FTNT","fortinet"],
 ["Red Hat Certified System Administrator (RHCSA)","Red Hat","","","Systems","Certification","RH","redhat"],
 ["HashiCorp Certified: Terraform Associate","HashiCorp","Jul 2026","Jul 2028","DevOps","Certification","TF","hash"],
 ["AI Skills Fest 2026","Microsoft","Jun 2026","","Data & AI","Training","MS","microsoft"],
 ["CompTIA Data+ ce","CompTIA","Mar 2026","Mar 2029","Data & AI","Certification","D+","other"],
 ["AWS Solutions Architect Professional — Course Completion","Udemy","Jun 2026","","Cloud","Training (not AWS certification)","U","other"],
 ["Jira Agile Project Management + Jira Administration + Jira Agile","EC-Council","Jun 2026","","DevOps","Training","ECC","other"],
 ["CompTIA PenTest+ ce","CompTIA","Mar 2025","Mar 2028","Security","Certification","PT+","sec"],
 ["CompTIA Security Analytics Expert (CSAE)","CompTIA","May 2026","May 2029","Security","Certification","CSAE","sec"],
 ["CompTIA Security Analytics Professional (CSAP)","CompTIA","May 2026","May 2029","Security","Certification","CSAP","sec"],
 ["CompTIA CySA+ ce","CompTIA","Jan 2026","Jan 2029","Security","Certification","CYSA+","sec"],
 ["CompTIA SecurityX ce","CompTIA","May 2026","May 2029","Security","Certification","SX","sec"],
 ["CompTIA SecAI+","CompTIA","Apr 2026","Apr 2029","Security","Certification","AI+","sec"],
 ["CompTIA Secure Cloud Professional (CSCP)","CompTIA","Apr 2026","Jan 2029","Cloud","Certification","CSCP","sec"],
 ["CompTIA Cloud Admin Professional (CCAP)","CompTIA","Mar 2026","Feb 2029","Cloud","Certification","CCAP","sec"],
 ["CompTIA Cloud+ ce","CompTIA","Mar 2026","Mar 2029","Cloud","Certification","C+","sec"],
 ["CompTIA Network+ ce","CompTIA","Feb 2026","Feb 2029","Networking","Certification","N+","sec"],
 ["Dean’s List — Fall 2025","Prince George’s Community College","Dec 2025","","Education","Academic honor","PGCC","pgcc"],
 ["Extreme Certified Associate in Extreme Switching","Extreme Networks","Jan 2026","","Networking","Certification","EX","other"],
 ["Extreme Certified Associate in ExtremeCloud IQ","Extreme Networks","Jan 2026","","Networking","Certification","EX","other"],
 ["ISC2 CC (Course Completion)","ISC2","Feb 2026","Feb 2029","Security","Credential — course completion supplied","ISC2","other"],
 ["Cisco CCST Networking","Cisco","Jan 2026","Jan 2031","Networking","Certification","CCST","cisco"],
 ["Microsoft Certified: Azure Fundamentals (AZ-900)","Microsoft","Dec 2025","","Cloud","Certification","AZ","microsoft"],
 ["Fortinet FortiGate 7.6 Operator","Fortinet","Dec 2025","","Security","Training","FTNT","fortinet"],
 ["Fortinet Certified Associate Cybersecurity","Fortinet","Apr 2024","May 2027","Security","Certification","FCA","fortinet"],
 ["CompTIA Security+ ce","CompTIA","Jan 2026","Jan 2029","Security","Certification","S+","sec"]
];
const skills=[
 ["Cloud & Serverless",["AWS","Azure","S3","EC2","API Gateway","Lambda","DynamoDB","Aurora","IAM","Cognito","VPC","CloudWatch"]],
 ["Infrastructure & CI/CD",["Terraform","Ansible","GitHub Actions","Git","Docker","Kubernetes","kind","Amazon ECR","ECS Fargate"]],
 ["Security & Observability",["Least privilege","NetworkPolicy","CloudTrail","CloudWatch","ELK Stack","Audit policy","Checkov","CIS checks"]],
 ["Systems & Scripting",["Linux administration","Windows 11","Python","Bash","PowerShell","TCP/IP","DNS","DHCP","VLANs","VPNs","SSH"]]
];
function node(icon,name,meta,color=""){return '<div class="arch-node '+esc(color)+'"><span class="node-icon">'+esc(icon)+'</span><strong>'+esc(name)+'</strong><small>'+esc(meta)+'</small></div>'}
const arrow='<span class="arch-arrow" aria-hidden="true">→</span>';
function nodes(list){return '<div class="arch-nodes">'+list.map(x=>node(...x)).join(arrow)+'</div>'}
function branch(label,list){return '<div class="arch-lane"><label>'+esc(label)+'</label>'+list.map(x=>node(...x)).join(arrow)+'</div>'}
const diagrams={
 property: {label:"AWS application architecture",sub:"Terraform-provisioned AWS",top:[["WEB","S3","Static frontend","green"],["AUTH","Cognito","User identity","red"],["API","HTTP API","JWT authorization","purple"],["λ","Lambda","API workloads","orange"]],branches:[["Search",[["λ","Search function","Cache-first search","orange"],["DB","DynamoDB","Property cache","blue"]]],["Profile",[["λ","Profile function","User profile API","orange"],["SQL","Aurora PostgreSQL","Configured profile store","purple"]]]],foot:["IAM · scoped access","CloudWatch · request logs"]},
 container: {label:"Container deployment",sub:"Image to runtime",top:[["DK","Docker","Build image","blue"],["ECR","Amazon ECR","Image registry","orange"],["ECS","Amazon ECS","Task definition","orange"],["FG","Fargate","Container runtime","green"]],foot:["Property comparison service","Managed container compute"]},
 kubernetes: {label:"Kubernetes security lab",sub:"Local kind cluster",top:[["K8S","kind","Local cluster","blue"],["NS","Workloads","Deployment","green"],["NP","NetworkPolicy","Traffic rules","purple"]],branches:[["Security",[["AUD","Audit policy","API server","orange"],["CIS","CIS checks","Configuration","red"]]]],foot:["Local test environment","Administration & hardening"]},
 banking: {label:"Serverless application",sub:"Separation of responsibilities",top:[["WEB","Amazon S3","Frontend","green"],["λ","AWS Lambda","Backend logic","orange"]],branches:[["Profile",[["λ","Profile function","Customer data","orange"],["DB","DynamoDB","Profile storage","blue"]]],["Transactions",[["λ","Transaction function","Processing","orange"],["SQL","Aurora Serverless","Transaction data","purple"]]]],foot:["IAM access controls","Separate processing paths"]},
 network: {label:"Network management lab",sub:"Cisco Packet Tracer",top:[["PC","Admin host","Management","blue"],["SW","Switch","VLAN 1 SVI","green"],["SSH","Remote access","Connectivity","purple"]],foot:["Ping · verify IP reachability","SSH · verify remote access"]},
 research:{label:"Research systems",sub:"Documented environment",top:[["12","Workstations","Standard setup","blue"],["WEB","Submission site","Central interface","green"],["DB","MongoDB","Research data","purple"]],foot:["Reproducible setup","Central research submissions"]}
};
function diagram(id,compact=false){
 const d=diagrams[id];
 return '<div class="arch-heading"><strong>'+esc(d.label)+'</strong><small>'+esc(d.sub)+'</small></div>'+nodes(d.top)+(d.branches&&!compact?'<div class="arch-branch">'+d.branches.map(b=>branch(...b)).join("")+'</div>':'')+'<p class="arch-caption"><span>'+esc(d.foot[0])+'</span><span>'+esc(d.foot[1])+'</span></p>';
}
const slugByTitle={
 "CKA: Certified Kubernetes Administrator":"cka",
 "GitHub Actions (GH-200)":"github-actions",
 "Associate of Science — Computer Science":"as-computer-science",
 "AWS Certified Solutions Architect – Associate":"aws-solutions-architect",
 "Fortinet Network Security Expert Level 3: Certified Associate":"fortinet-nse3",
 "HashiCorp Certified: Terraform Associate":"terraform-associate",
 "CompTIA Data+ ce":"comptia-data-plus",
 "CompTIA Security Analytics Expert (CSAE)":"comptia-csae",
 "CompTIA CySA+ ce":"comptia-cysa-plus",
 "CompTIA SecurityX ce":"comptia-securityx",
 "CompTIA SecAI+":"comptia-secai-plus",
 "CompTIA Secure Cloud Professional (CSCP)":"comptia-cscp",
 "CompTIA Cloud Admin Professional (CCAP)":"comptia-ccap",
 "CompTIA Cloud+ ce":"comptia-cloud-plus",
 "CompTIA Network+ ce":"comptia-network-plus",
 "Cisco CCST Networking":"cisco-ccst",
 "Microsoft Certified: Azure Fundamentals (AZ-900)":"azure-fundamentals",
 "Fortinet Certified Associate Cybersecurity":"fortinet-fca",
 "CompTIA Security+ ce":"comptia-security-plus"
};
const officialMeta={
 "azure-fundamentals":["Jan 2026",""],
 "comptia-cysa-plus":["May 2026","May 2029"],
 "comptia-network-plus":["Feb 2026","May 2029"],
 "comptia-security-plus":["Jan 2026","May 2029"],
 "fortinet-fca":["Jan 2026","Jan 2028"],
 "fortinet-nse3":["Jan 2026","Jan 2028"],
 "comptia-cscp":["Mar 2026",""]
};
const verifyLinks={
 "as-computer-science":"https://www.parchment.com/u/s/5Bbi",
 "aws-solutions-architect":"https://aws.amazon.com/verification",
 "github-actions":"https://learn.microsoft.com/en-us/users/evannoungonnguebou-2499/credentials/certification/github-actions",
 "cka":"https://training.linuxfoundation.org/certification/verify",
 "fortinet-fca":"https://training.fortinet.com/admin/tool/certificate/index.php",
 "fortinet-nse3":"https://training.fortinet.com/admin/tool/certificate/index.php",
 "azure-fundamentals":"https://verify.certiport.com/",
 "cisco-ccst":"https://verify.certiport.com/",
 "comptia-cloud-plus":"https://verify.comptia.org/",
 "comptia-cysa-plus":"https://verify.comptia.org/",
 "comptia-data-plus":"https://verify.comptia.org/",
 "comptia-network-plus":"https://verify.comptia.org/",
 "comptia-security-plus":"https://verify.comptia.org/",
 "comptia-securityx":"https://verify.comptia.org/",
 "comptia-secai-plus":"https://verify.comptia.org/"
};
const certData=credentials.map(c=>{
 const slug=slugByTitle[c[0]]||"";
 const dates=officialMeta[slug]||[c[2],c[3]];
 const title=slug==="fortinet-nse3"?"Fortinet NSE 3 Certified in Cybersecurity":c[0];
 return {title,issuer:c[1],issued:dates[0],expires:dates[1],category:c[4],type:c[5],abbrev:c[6],color:c[7],slug,verify:verifyLinks[slug]||""};
});
const gallery=certData.filter(c=>c.slug);
const certPath=c=>"assets/certificates/"+c.slug;
const socials=[["GitHub","https://github.com/Evans-237",'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.55 9.55 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>'],["LinkedIn","https://www.linkedin.com/in/evann/",'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3 6h3v9H7Zm1.5-4A1.5 1.5 0 1 0 8.5 8a1.5 1.5 0 0 0 0-3ZM12 9v9h3v-4.9c0-2.4 3-2.4 3 0V18h3v-5.7c0-4.3-4.8-4.2-6-2.3V9Z"/></svg>'],["nguebouevans@gmail.com","mailto:nguebouevans@gmail.com",'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>'],["evan.nguebou@outlook.com","mailto:evan.nguebou@outlook.com",'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>']];
function socialLinks(iconOnly=false){return socials.map(([name,link,icon])=>'<a class="'+(iconOnly?"icon-link":"pill-btn")+'" aria-label="'+esc(name)+'" title="'+esc(name)+'" href="'+esc(link)+'"'+(!link.startsWith("mailto:")?' target="_blank" rel="noopener noreferrer"':'')+'>'+icon+(iconOnly?"":esc(name))+'</a>').join("")}
function projectCard(p){
 return '<article class="project-card"><a class="project-visual" href="#project/'+esc(p.id)+'" aria-label="View '+esc(p.title)+'"><div class="architecture">'+diagram(p.arch,false)+'</div></a><div class="project-caption"><div class="photo-indicator"></div><div class="project-description"><h2>'+esc(p.title)+'</h2><div><img class="project-avatar" src="assets/evan.webp" alt=""><p>'+esc(p.summary)+'</p><a class="text-link" href="#project/'+esc(p.id)+'">View case study <span aria-hidden="true">›</span></a></div></div></div></article>';
}
function showDetail(id){
 const p=projects.find(x=>x.id===id);
 if(!p){$("#detail-content").innerHTML='<h1>Project not found</h1><a href="#projects">All projects</a>';return}
 $("#detail-content").innerHTML='<a href="#projects" class="text-link">‹ All projects</a><h1>'+esc(p.title)+'</h1><p class="project-date">'+esc(p.date)+'</p><div class="architecture project-detail-art">'+diagram(p.arch,false)+'</div><div class="detail-text"><h2>Overview</h2><p>'+esc(p.context)+'</p><h2>Implementation</h2><ul>'+p.work.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul><h2>Outcome</h2><p>'+esc(p.outcome)+'</p><h2>Technology stack</h2><div class="tags">'+p.tools.map(t=>'<span>'+esc(t)+'</span>').join("")+'</div><a class="text-link" href="https://github.com/Evans-237" target="_blank" rel="noopener noreferrer">GitHub profile <span aria-hidden="true">›</span></a>'+((p.id==="property"||p.id==="container")?'<div class="social-pills"><a class="pill-btn" href="https://evans-237.github.io/aws-property-comparison/" target="_blank" rel="noopener noreferrer">Live demo</a><a class="pill-btn" href="https://github.com/Evans-237/aws-property-comparison" target="_blank" rel="noopener noreferrer">Project repository</a></div>':'')+'</div>';
}
function certRow(c){
 return '<article class="cert-row"><div><h3>'+esc(c.title)+'</h3><div class="cert-issuer">'+esc(c.issuer)+'</div><p class="cert-dates">'+(c.issued?'Issued '+esc(c.issued):'')+(c.expires?' · Expires '+esc(c.expires):'')+(c.issued||c.expires?' · ':'')+esc(c.type)+'</p><div class="cert-links">'+(c.slug?'<a class="pill-btn" href="'+certPath(c)+'.pdf" target="_blank" rel="noopener noreferrer">Show certificate</a>':'')+(c.verify?'<a class="pill-btn" href="'+esc(c.verify)+'" target="_blank" rel="noopener noreferrer">Verify credential</a>':'')+'</div></div>'+(c.slug?'<button type="button" data-cert="'+esc(c.slug)+'" class="cert-thumbnail" aria-label="Preview '+esc(c.title)+'"><img src="'+certPath(c)+'.png" loading="lazy" alt="'+esc(c.title)+' certificate"></button>':'')+'</article>';
}
function recentCert(c){
 return '<a class="recent-cert" href="#certifications"><div class="recent-thumb">'+(c.slug?'<img loading="lazy" src="'+certPath(c)+'.png" alt="'+esc(c.title)+'">':'<span>'+esc(c.abbrev)+'</span>')+'</div><div><h3>'+esc(c.title)+'</h3><p>'+esc(c.issuer)+' · '+esc(c.issued)+'</p></div></a>';
}
let category="All";
function renderCerts(){
 const query=$("#cert-search").value.trim().toLowerCase();
 const results=certData.filter(c=>(category==="All"||category===c.category)&&[c.title,c.issuer,c.category,c.type,c.issued].join(" ").toLowerCase().includes(query));
 $("#cert-count").textContent=results.length+" of "+certData.length+" credentials";
 $("#cert-grid").innerHTML=results.length?results.map(certRow).join(""):'<p>No matching certifications.</p>';
}
let galleryIndex=0;
function showCertificate(slug){
 galleryIndex=gallery.findIndex(c=>c.slug===slug);
 if(galleryIndex<0)return;
 updateDialog();
 const d=$("#cert-dialog");if(!d.open)d.showModal();
}
function updateDialog(){
 const c=gallery[galleryIndex];
 $("#cert-dialog-title").textContent=c.title;
 $("#dialog-img").src=certPath(c)+".png";
 $("#dialog-img").alt=c.title+" certificate";
 $("#dialog-pdf").href=certPath(c)+".pdf";
}
$("#dialog-close").onclick=()=>$("#cert-dialog").close();
$("#dialog-prev").onclick=()=>{galleryIndex=(galleryIndex+gallery.length-1)%gallery.length;updateDialog()};
$("#dialog-next").onclick=()=>{galleryIndex=(galleryIndex+1)%gallery.length;updateDialog()};
$("#cert-dialog").addEventListener("click",e=>{if(e.target===$("#cert-dialog"))$("#cert-dialog").close()});
document.addEventListener("click",e=>{const el=e.target.closest("[data-cert]");if(el)showCertificate(el.dataset.cert)});
const trainingItems=$$("[data-training]");
let trainingIndex=0;
function updateTraining(){
 const item=trainingItems[trainingIndex];
 const img=item.querySelector("img");
 $("#training-dialog-title").textContent=item.querySelector("span").textContent;
 $("#training-img").src=img.src;
 $("#training-img").alt=img.alt;
 $("#training-original").href=img.src;
}
trainingItems.forEach((item,i)=>item.addEventListener("click",()=>{
 trainingIndex=i;updateTraining();
 const dialog=$("#training-dialog");if(!dialog.open)dialog.showModal();
}));
$("#training-close").onclick=()=>$("#training-dialog").close();
$("#training-prev").onclick=()=>{trainingIndex=(trainingIndex+trainingItems.length-1)%trainingItems.length;updateTraining()};
$("#training-next").onclick=()=>{trainingIndex=(trainingIndex+1)%trainingItems.length;updateTraining()};
$("#training-dialog").addEventListener("click",e=>{if(e.target===$("#training-dialog"))$("#training-dialog").close()});
function route(){
 const raw=location.hash.slice(1)||"home";
 let page=raw.split("/")[0];
 if(page==="project"){showDetail(raw.split("/")[1]);page="project-detail"}
 else if(!["home","about","projects","certifications","gallery"].includes(page))page="home";
 $$(".view").forEach(v=>v.hidden=v.id!==page);
 $$("[data-nav]").forEach(a=>{if(a.dataset.nav===(page==="project-detail"?"projects":page))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 document.title=(page==="home"?"Evan Nguebou's Portfolio":page==="project-detail"?$("#detail-content h1").textContent+" | Evan Nguebou":(page==="certifications"?"Selected Certifications":page.charAt(0).toUpperCase()+page.slice(1))+" | Evan Nguebou");
 window.scrollTo({top:0,behavior:"instant"});
}
function homeProjectCard(p){
 const media=p.id==="property"
  ? '<div class="home-media-stack"><a class="project-visual home-cover reveal-on-scroll" href="#project/property" aria-label="View AWS Cloud-Native Property Search project"><img src="assets/projects/property-cover-v14.webp" alt="Airbnb logo on a phone in front of property listings" width="1600" height="900"></a><a class="project-visual home-frontend original-search reveal-on-scroll" href="#project/property" aria-label="View property search project details"><img src="assets/projects/property-search.jpeg" alt="Property search application home page" width="800" height="385" loading="lazy"></a></div>'
  : '<a class="project-visual home-frontend reveal-on-scroll" href="#project/container" aria-label="View Containerized Property Ranking project"><img src="assets/projects/property-compare.jpeg" alt="Property comparison application interface" width="1000" height="520" loading="lazy"></a>';
 return '<article class="project-card home-project">'+media+'<div class="project-caption reveal-on-scroll"><div class="photo-indicator"></div><div class="project-description"><h2>'+esc(p.title)+'</h2><div><img class="project-avatar" src="assets/evan.webp" alt=""><p>'+esc(p.summary)+'</p><a class="text-link" href="#project/'+esc(p.id)+'">View case study <span aria-hidden="true">›</span></a></div></div></div></article>';
}
$("#home-projects").innerHTML=projects.slice(0,2).map(homeProjectCard).join("");
$("#project-grid").innerHTML=projects.map(projectCard).join("");
for(const id of ["#home-socials","#about-socials"])$(id).innerHTML=socialLinks();
$("#footer-socials").innerHTML=socialLinks(true);
for(const name of ["All","Cloud","DevOps","Security","Networking","Systems","Data & AI","Education"]){
 const btn=document.createElement("button");btn.textContent=name;btn.className="filter";btn.setAttribute("aria-pressed",name==="All"?"true":"false");btn.onclick=()=>{category=name;$$(".filter").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));renderCerts()};$("#cert-filters").append(btn)
}
$("#cert-search").addEventListener("input",renderCerts);
function clock(){$("#clock").textContent=new Intl.DateTimeFormat("en-GB",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date())}
clock();setInterval(clock,1000);renderCerts();addEventListener("hashchange",route);route();


// Reveal elements on scroll while preserving a no-JavaScript and reduced-motion fallback.
(function(){
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(motion.matches || !('IntersectionObserver' in window)) return;
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
 }),{threshold:0.12,rootMargin:'0px 0px -24px 0px'});
 function observeVisiblePage(){
   document.querySelectorAll('.view:not([hidden]) .reveal-on-scroll,.view:not([hidden]) .project-card:not(.home-project),.view:not([hidden]) .about-story p,.view:not([hidden]) .gallery-item').forEach(el=>{
     if(!el.classList.contains('scroll-armed')&&!el.classList.contains('is-visible')){
       el.classList.add('scroll-armed');observer.observe(el);
     }
   });
 }
 observeVisiblePage();
 window.addEventListener('hashchange',()=>requestAnimationFrame(observeVisiblePage));
})();
