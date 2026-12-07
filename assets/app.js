const domains = [
 {id:1,title:"Manage Azure identities and governance",weight:"20–25%",icon:"♙",modules:[
  {title:"1.1 Manage Microsoft Entra users and groups",topics:["Create users and groups","Manage user and group properties","Manage licenses in Microsoft Entra ID","Manage external users","Configure self-service password reset (SSPR)"]},
  {title:"1.2 Manage access to Azure resources",topics:["Manage built-in Azure roles","Assign roles at different scopes","Interpret access assignments"]},
  {title:"1.3 Manage Azure subscriptions and governance",topics:["Implement and manage Azure Policy","Configure resource locks","Apply and manage tags on resources","Manage resource groups","Manage subscriptions","Manage costs by using alerts, budgets, and Azure Advisor recommendations","Configure management groups"]}
 ]},
 {id:2,title:"Implement and manage storage",weight:"15–20%",icon:"▤",modules:[
  {title:"2.1 Configure access to storage",topics:["Configure Azure Storage firewalls and virtual networks","Create and use shared access signature (SAS) tokens","Configure stored access policies","Manage access keys","Configure identity-based access for Azure Files"]},
  {title:"2.2 Configure and manage storage accounts",topics:["Create and configure storage accounts","Configure Azure Storage redundancy","Configure object replication","Configure storage account encryption","Manage data by using Azure Storage Explorer and AzCopy"]},
  {title:"2.3 Configure Azure Files and Azure Blob Storage",topics:["Create and configure a file share in Azure Files","Create and configure a container in Azure Blob Storage","Configure storage tiers","Configure soft delete for blobs and containers","Configure snapshots and soft delete for Azure Files","Configure blob lifecycle management","Configure blob versioning"]}
 ]},
 {id:3,title:"Deploy and manage Azure compute resources",weight:"20–25%",icon:"▦",modules:[
  {title:"3.1 Automate deployment by using ARM templates or Bicep files",topics:["Interpret an ARM template or a Bicep file","Modify an existing ARM template","Modify an existing Bicep file","Deploy resources by using an ARM template or a Bicep file","Export a deployment as an ARM template or convert an ARM template to a Bicep file"]},
  {title:"3.2 Create and configure virtual machines",topics:["Create a virtual machine","Configure encryption at host for Azure VMs","Move a VM to another resource group, subscription, or region","Manage VM sizes","Manage VM disks","Deploy VMs to availability zones and availability sets","Deploy and configure Azure VM Scale Sets"]},
  {title:"3.3 Provision and manage containers in the Azure portal",topics:["Create and manage an Azure Container Registry","Provision a container by using Azure Container Instances","Provision a container by using Azure Container Apps","Manage sizing and scaling for containers, including ACI and Container Apps"]},
  {title:"3.4 Create and configure Azure App Service",topics:["Provision an App Service plan","Configure scaling for an App Service plan","Create an App Service","Configure certificates and TLS for an App Service","Map an existing custom DNS name to an App Service","Configure backup for an App Service","Configure networking settings for an App Service","Configure deployment slots for an App Service"]}
 ]},
 {id:4,title:"Implement and manage virtual networking",weight:"15–20%",icon:"⌘",modules:[
  {title:"4.1 Configure and manage virtual networks in Azure",topics:["Create and configure virtual networks and subnets","Create and configure virtual network peering","Configure public IP addresses","Configure user-defined routes","Troubleshoot network connectivity"]},
  {title:"4.2 Configure secure access to virtual networks",topics:["Create and configure NSGs and application security groups","Evaluate effective security rules in NSGs","Implement Azure Bastion","Configure service endpoints for Azure PaaS","Configure private endpoints for Azure PaaS"]},
  {title:"4.3 Configure name resolution and load balancing",topics:["Configure Azure DNS","Configure an internal or public load balancer","Troubleshoot load balancing"]}
 ]},
 {id:5,title:"Monitor and maintain Azure resources",weight:"10–15%",icon:"◷",modules:[
  {title:"5.1 Monitor resources in Azure",topics:["Interpret metrics in Azure Monitor","Configure log settings in Azure Monitor","Query and analyze logs in Azure Monitor","Set up alert rules, action groups, and alert processing rules in Azure Monitor","Configure and interpret monitoring of VMs, storage accounts, and networks by using Azure Monitor Insights","Use Azure Network Watcher and Connection Monitor"]},
  {title:"5.2 Implement backup and recovery",topics:["Create a Recovery Services vault","Create an Azure Backup vault","Create and configure a backup policy","Perform backup and restore operations by using Azure Backup","Configure Azure Site Recovery for Azure resources","Perform a failover to a secondary region by using Site Recovery","Configure and interpret reports and alerts for backups"]}
 ]}
];

const STORAGE_KEY = "az104-learning-hub-progress-v1";
let completed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
const allTopics = () => domains.flatMap(d => d.modules.flatMap(m => m.topics.map(t => ({id:`${d.id}|${m.title}|${t}`,domain:d.id,module:m.title,title:t}))));
const topics = allTopics();
const countDone = (id=null) => topics.filter(t => (id===null || t.domain===id) && completed.has(t.id)).length;
const percent = (id=null) => {const total=id===null?topics.length:topics.filter(t=>t.domain===id).length;return total?Math.round(countDone(id)/total*100):0};
const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
const el = id => document.getElementById(id);

function updateStats(){
 const done=countDone(), total=topics.length, left=total-done, pct=percent();
 el("overallPercent").textContent=pct+"%"; el("overallBar").style.width=pct+"%";
 el("overallCount").textContent=`${done} of ${total} topics completed`;
 el("completedCount").textContent=done; el("remainingCount").textContent=left;
 el("progressBig").textContent=pct+"%"; el("ringText").textContent=pct+"%";
 el("progressRing").style.background=`conic-gradient(#3478ed ${pct}%,#edf1f7 0)`;
 el("progressMessage").textContent=pct===100?"Excellent work — you have completed every listed objective!":pct===0?"Your AZ-104 journey starts here.":"You are making progress. Keep practising each objective.";
 el("syllabusTotal").textContent=`${total} topics`;
 renderDashboardDomains(); renderProgressDomains();
}
function renderDashboardDomains(){
 el("dashboardDomains").innerHTML=domains.map(d=>`<article class="domain-card" data-open-domain="${d.id}"><div class="domain-top"><div class="domain-icon">${d.icon}</div><div><h3>${d.id}. ${d.title}</h3><div class="weight">Exam weighting: ${d.weight}</div></div><div class="domain-percent">${percent(d.id)}%</div></div><div class="progress-track"><div class="progress-fill" style="width:${percent(d.id)}%"></div></div><div class="domain-foot"><span>${countDone(d.id)} of ${topics.filter(t=>t.domain===d.id).length} completed</span><span>${d.modules.length} sections</span></div></article>`).join("");
 document.querySelectorAll("[data-open-domain]").forEach(card=>card.addEventListener("click",()=>{showView("syllabus");el("domainFilter").value=card.dataset.openDomain;renderSyllabus()}));
}
function renderSyllabus(){
 const q=el("searchInput").value.trim().toLowerCase(), domain=el("domainFilter").value, status=el("statusFilter").value;
 let html="", visible=0;
 domains.filter(d=>domain==="all"||String(d.id)===domain).forEach(d=>{
  const moduleHtml=d.modules.map(m=>{
   const matching=m.topics.filter(t=>{const key=`${d.id}|${m.title}|${t}`,done=completed.has(key);return (!q||(`${m.title} ${t} ${d.title}`).toLowerCase().includes(q))&&(status==="all"||(status==="completed"&&done)||(status==="pending"&&!done));});
   visible+=matching.length;
   return matching.length?`<div class="module-block"><div class="module-title">${m.title}</div>${matching.map(t=>{const key=`${d.id}|${m.title}|${t}`,done=completed.has(key);return `<div class="topic-row ${done?"done":""}"><input type="checkbox" id="${escapeAttr(key)}" data-topic="${escapeAttr(key)}" ${done?"checked":""}><label for="${escapeAttr(key)}">${escapeHtml(t)}</label></div>`}).join("")}</div>`:"";
  }).join("");
  if(moduleHtml) html+=`<section class="domain-section"><div class="domain-section-header"><div class="domain-icon">${d.icon}</div><div><h3>${d.id}. ${d.title}</h3><p>Exam weighting: ${d.weight}</p></div><span class="section-count">${countDone(d.id)}/${topics.filter(t=>t.domain===d.id).length} done</span><span class="chevron">⌄</span></div><div class="domain-topics">${moduleHtml}</div></section>`;
 });
 el("syllabusList").innerHTML=html; el("emptyState").classList.toggle("hidden",visible!==0);
 document.querySelectorAll(".domain-section-header").forEach(h=>h.addEventListener("click",()=>h.parentElement.classList.toggle("collapsed")));
 document.querySelectorAll("[data-topic]").forEach(box=>box.addEventListener("change",()=>{box.checked?completed.add(box.dataset.topic):completed.delete(box.dataset.topic);save();updateStats();renderSyllabus()}));
}
function renderProgressDomains(){
 el("progressDomains").innerHTML=domains.map(d=>`<div class="progress-domain"><div class="progress-domain-head"><span>${d.id}. ${d.title}</span><span>${percent(d.id)}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${percent(d.id)}%"></div></div><small>${countDone(d.id)} of ${topics.filter(t=>t.domain===d.id).length} objectives completed · ${d.weight} exam weighting</small></div>`).join("");
}
function showView(name){
 document.querySelectorAll(".page-view").forEach(v=>v.classList.remove("active"));
 el(name+"View").classList.add("active");
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
 el("breadcrumbCurrent").textContent=name==="dashboard"?"Dashboard":name==="syllabus"?"Full syllabus":"My progress";
 el("sidebar").classList.remove("open"); window.scrollTo({top:0,behavior:"smooth"});
 if(name==="syllabus")renderSyllabus();
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
el("searchInput").addEventListener("input",renderSyllabus);el("domainFilter").addEventListener("change",renderSyllabus);el("statusFilter").addEventListener("change",renderSyllabus);
domains.forEach(d=>{const o=document.createElement("option");o.value=d.id;o.textContent=`${d.id}. ${d.title}`;el("domainFilter").appendChild(o)});
el("resetProgress").addEventListener("click",()=>{if(confirm("Clear all saved AZ-104 progress in this browser?")){completed.clear();save();updateStats();renderSyllabus()}});
el("menuToggle").addEventListener("click",()=>el("sidebar").classList.toggle("open"));
updateStats();renderSyllabus();
