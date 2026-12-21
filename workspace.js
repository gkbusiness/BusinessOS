import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from "./supabase-config.js";

const $ = (id) => document.getElementById(id);
const message = $("workspace-message");
const loading = $("workspace-loading");
const noMembership = $("workspace-no-membership");
const content = $("workspace-content");
const picker = $("workspace-picker");
const stats = $("workspace-stats");
const tableHead = $("records-head");
const tableBody = $("records-body");
const recordForm = $("record-form");
const moduleButtons = [...document.querySelectorAll("[data-table]")];
const supabase = isSupabaseConfigured() ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, flowType: "pkce" }
}) : null;

const modules = {
  leads: { title:"Leads", description:"Manage enquiries and sales opportunities.", columns:["name","email","status","source","created_at"], fields:[["name","Lead name","text",true],["email","Email","email",false],["source","Source","text",false]] },
  customers: { title:"Customers", description:"Keep customer contact records organized.", columns:["name","email","phone","created_at"], fields:[["name","Customer name","text",true],["email","Email","email",false],["phone","Phone","tel",false]] },
  projects: { title:"Projects", description:"Track active and planned customer work.", columns:["name","status","start_date","due_date","created_at"], fields:[["name","Project name","text",true],["description","Description","text",false],["status","Status","select",false,["planned","in_progress","on_hold","review","completed","cancelled"]]] },
  tasks: { title:"Tasks", description:"Create and track work inside a project.", columns:["title","status","priority","due_at","created_at"], fields:[["title","Task title","text",true],["project_id","Project","project",true],["status","Status","select",false,["todo","in_progress","blocked","review","done"]],["priority","Priority","select",false,["low","normal","high","urgent"]]] }
};
const labels = {name:"Name",title:"Task",email:"Email",phone:"Phone",status:"Status",source:"Source",priority:"Priority",start_date:"Start date",due_date:"Due date",due_at:"Due",created_at:"Created",description:"Description"};
let clientUser = null;
let memberships = [];
let activeTenant = null;
let activeRole = null;
let activeModule = "leads";
let projectOptions = [];

function notify(text, kind="info") {
  message.textContent = text;
  message.dataset.kind = kind;
  message.style.display = "block";
}
function hideMessage(){message.textContent="";message.dataset.kind="";message.style.display="none";}
function element(tag, text, className) {
  const node=document.createElement(tag);
  if(text!==undefined)node.textContent=text;
  if(className)node.className=className;
  return node;
}
function formatValue(key,value) {
  if(value===null||value===undefined||value==="")return "—";
  if(key.endsWith("_at")||key.endsWith("_date")) {
    const date=new Date(value);
    return Number.isNaN(date.getTime())?String(value):date.toLocaleString();
  }
  if(key==="project_id")return projectOptions.find(p=>p.id===value)?.name||"Project";
  return String(value);
}
function renderStats(counts) {
  stats.replaceChildren();
  for(const [label,value] of [["Leads",counts.leads],["Customers",counts.customers],["Projects",counts.projects],["Tasks",counts.tasks]]) {
    const card=element("div",undefined,"workspace-stat");
    card.append(element("span",label),element("b",String(value)));
    stats.append(card);
  }
}
async function getCounts() {
  const counts={};
  for(const table of Object.keys(modules)) {
    const {count,error}=await supabase.from(table).select("id",{count:"exact",head:true}).eq("tenant_id",activeTenant);
    if(error)throw error;
    counts[table]=count||0;
  }
  renderStats(counts);
}
function renderForm() {
  const config=modules[activeModule];
  recordForm.replaceChildren();
  for(const [name,label,type,required,options] of config.fields) {
    const wrapper=element("label",label);
    let input;
    if(type==="select"||type==="project") {
      input=element("select");
      input.name=name;
      if(type==="project") {
        input.append(new Option("Choose a project",""));
        for(const project of projectOptions)input.append(new Option(project.name,project.id));
      } else {
        for(const option of options)input.append(new Option(option.replaceAll("_"," "),option));
      }
    } else {
      input=element("input");
      input.name=name;
      input.type=type;
      if(type==="text")input.maxLength=name==="description"?2000:180;
    }
    input.required=required;
    wrapper.append(input);
    recordForm.append(wrapper);
  }
  const submit=element("button","Add "+(activeModule==="tasks"?"task":activeModule.slice(0,-1)),"workspace-primary");
  submit.type="submit";
  recordForm.append(submit);
}
function renderRows(rows) {
  const config=modules[activeModule];
  tableHead.replaceChildren();
  const headerRow=element("tr");
  for(const key of config.columns)headerRow.append(element("th",labels[key]||key));
  tableHead.append(headerRow);
  tableBody.replaceChildren();
  if(!rows.length) {
    const tr=element("tr"),td=element("td","No records yet. Add your first record above.","workspace-empty");
    td.colSpan=config.columns.length;tr.append(td);tableBody.append(tr);return;
  }
  for(const row of rows) {
    const tr=element("tr");
    for(const key of config.columns)tr.append(element("td",formatValue(key,row[key])));
    tableBody.append(tr);
  }
}
async function loadModule() {
  hideMessage();
  const config=modules[activeModule];
  $("records-title").textContent=config.title;
  $("records-description").textContent=config.description;
  moduleButtons.forEach(button=>{
    const active=button.dataset.table===activeModule;
    button.classList.toggle("active",active);
    button.setAttribute("aria-selected",String(active));
    button.tabIndex=active?0:-1;
    if(active)button.setAttribute("aria-current","page");else button.removeAttribute("aria-current");
  });
  renderForm();
  const loadingRow=element("tr");loadingRow.append(element("td","Loading records…"));tableBody.replaceChildren(loadingRow);
  try {
    if(activeModule==="tasks") {
      const {data:projects,error:projectError}=await supabase.from("projects").select("id,name").eq("tenant_id",activeTenant).order("created_at",{ascending:false});
      if(projectError)throw projectError;
      projectOptions=projects||[];
      renderForm();
    }
    const {data,error}=await supabase.from(activeModule).select("*").eq("tenant_id",activeTenant).order("created_at",{ascending:false}).limit(100);
    if(error)throw error;
    renderRows(data||[]);
    await getCounts();
  } catch(error) {
    renderRows([]);
    notify("Could not load "+config.title.toLowerCase()+". Check your database migration and workspace permissions. "+(error.message||""),"error");
  }
}
async function loadMemberships() {
  const {data,error}=await supabase.from("memberships").select("tenant_id,role,status,tenants(id,name,slug)").eq("user_id",clientUser.id).eq("status","active");
  if(error)throw error;
  memberships=(data||[]).filter(item=>item.tenants);
  picker.replaceChildren();
  if(!memberships.length) {
    content.hidden=true;noMembership.hidden=false;
    picker.disabled=true;
    $("workspace-title").textContent="Create your workspace";
    $("workspace-subtitle").textContent="Start with a secure, private workspace.";
    return;
  }
  noMembership.hidden=true;content.hidden=false;picker.disabled=false;
  for(const item of memberships)picker.append(new Option(item.tenants.name,item.tenant_id));
  await selectTenant(memberships[0].tenant_id);
}
async function selectTenant(tenantId) {
  const membership=memberships.find(item=>item.tenant_id===tenantId);
  if(!membership)return;
  activeTenant=tenantId;activeRole=membership.role;
  const adminLink=$("workspace-admin-link");
  if(adminLink)adminLink.hidden=!['owner','admin'].includes(activeRole);
  picker.value=tenantId;
  $("workspace-title").textContent=membership.tenants.name;
  $("workspace-role").textContent=membership.role.replaceAll("_"," ");
  await loadModule();
}
picker.addEventListener("change",()=>selectTenant(picker.value));
moduleButtons.forEach((button,index)=>{
  button.addEventListener("click",()=>{activeModule=button.dataset.table;loadModule();});
  button.addEventListener("keydown",event=>{
    let nextIndex;
    if(event.key==="ArrowRight"||event.key==="ArrowDown")nextIndex=(index+1)%moduleButtons.length;
    else if(event.key==="ArrowLeft"||event.key==="ArrowUp")nextIndex=(index-1+moduleButtons.length)%moduleButtons.length;
    else if(event.key==="Home")nextIndex=0;
    else if(event.key==="End")nextIndex=moduleButtons.length-1;
    else return;
    event.preventDefault();
    moduleButtons[nextIndex].focus();
    moduleButtons[nextIndex].click();
  });
});
recordForm.addEventListener("submit",async event=>{
  event.preventDefault();hideMessage();
  if(!activeTenant)return;
  const form=event.currentTarget;
  const submit=form.querySelector("button[type=submit]");
  submit.disabled=true;
  const values=Object.fromEntries(new FormData(form).entries());
  values.tenant_id=activeTenant;
  for(const key of Object.keys(values))if(values[key]==="")delete values[key];
  if(activeModule==="leads")values.status="new";
  if(activeModule==="projects"&&!values.status)values.status="planned";
  if(activeModule==="tasks"&&!values.status)values.status="todo";
  if(activeModule==="tasks"&&!values.priority)values.priority="normal";
  const {error}=await supabase.from(activeModule).insert(values);
  submit.disabled=false;
  if(error){notify("Record was not saved. "+error.message,"error");return;}
  form.reset();
  notify("Record saved successfully.","success");
  await loadModule();
});
$("create-workspace-form").addEventListener("submit",async event=>{
  event.preventDefault();
  const form=event.currentTarget,button=form.querySelector("button");
  button.disabled=true;
  const name=String(new FormData(form).get("name")||"").trim();
  const slug=name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)+"-"+crypto.randomUUID().slice(0,8);
  const {error}=await supabase.from("tenants").insert({name,slug,created_by:clientUser.id});
  button.disabled=false;
  if(error){notify("Workspace could not be created. "+error.message,"error");return;}
  notify("Workspace created. Your Owner membership is being loaded.","success");
  await loadMemberships();
});
$("workspace-signout").addEventListener("click",async()=>{
  const button=$("workspace-signout");button.disabled=true;
  const {error}=await supabase.auth.signOut();
  button.disabled=false;
  if(error){notify("Sign out failed. "+error.message,"error");return;}
  location.href="auth.html";
});
async function start() {
  if(!supabase){loading.hidden=true;notify("Supabase is not configured. Follow AUTHENTICATION-SETUP-HI.md before using the workspace.","error");return;}
  const {data,error}=await supabase.auth.getSession();
  if(error||!data.session?.user){location.replace("auth.html");return;}
  clientUser=data.session.user;
  try {
    await loadMemberships();
    loading.hidden=true;
  } catch(error) {
    loading.hidden=true;
    notify("Workspace access could not be loaded. "+(error.message||""),"error");
  }
}
start();
supabase?.auth.onAuthStateChange((event)=>{
  if(event==="SIGNED_OUT")location.replace("auth.html");
});
