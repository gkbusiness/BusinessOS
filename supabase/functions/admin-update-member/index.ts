import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return json({error:"Method not allowed"},405);
 const url=Deno.env.get("SUPABASE_URL")!,anon=Deno.env.get("SUPABASE_ANON_KEY")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 const token=req.headers.get("Authorization")?.replace(/^Bearer\s+/i,"");if(!token)return json({error:"Authentication required"},401);
 const verifier=createClient(url,anon,{auth:{persistSession:false},global:{headers:{Authorization:"Bearer "+token}}});
 const {data:authData,error:authError}=await verifier.auth.getUser(token);if(authError||!authData.user)return json({error:"Invalid session"},401);
 let body:{tenant_id?:string;membership_id?:string;role?:string;status?:string};try{body=await req.json();}catch{return json({error:"Invalid JSON"},400);}
 const tenantId=body.tenant_id||"",membershipId=body.membership_id||"";
 if(!/^[0-9a-f-]{36}$/i.test(tenantId)||!/^[0-9a-f-]{36}$/i.test(membershipId))return json({error:"Invalid identifiers"},400);
 const admin=createClient(url,service,{auth:{persistSession:false}});
 const {data:caller}=await admin.from("memberships").select("role,status").eq("tenant_id",tenantId).eq("user_id",authData.user.id).eq("status","active").maybeSingle();
 if(!caller||!["owner","admin"].includes(caller.role))return json({error:"Insufficient workspace permission"},403);
 const {data:target,error:targetError}=await admin.from("memberships").select("id,user_id,role,status").eq("id",membershipId).eq("tenant_id",tenantId).maybeSingle();
 if(targetError||!target)return json({error:"Member not found in this workspace"},404);
 if(target.role==="owner"||target.role==="super_admin"||target.user_id===authData.user.id)return json({error:"Owner, Super Admin and your own membership cannot be changed here"},403);
 if(target.role==="admin"&&caller.role!=="owner")return json({error:"Only the Owner can change an Admin"},403);
 const updates:Record<string,string>={};
 if(body.role!==undefined){const allowed=["admin","manager","sales_staff","project_manager","developer","designer","support_staff","finance_staff","customer"];
  if(!allowed.includes(body.role))return json({error:"This role cannot be assigned through this endpoint"},400);
  if(body.role==="admin"&&caller.role!=="owner")return json({error:"Only the Owner can assign Admin"},403);updates.role=body.role;}
 if(body.status!==undefined){if(!["active","suspended"].includes(body.status))return json({error:"Invalid membership status"},400);updates.status=body.status;}
 if(!Object.keys(updates).length)return json({error:"No supported change supplied"},400);
 const {error:updateError}=await admin.from("memberships").update(updates).eq("id",membershipId).eq("tenant_id",tenantId);
 if(updateError)return json({error:updateError.message},400);
 await admin.from("activity_logs").insert({tenant_id:tenantId,actor_id:authData.user.id,action:"membership.updated",entity_type:"membership",entity_id:membershipId,metadata:{previous_role:target.role,changes:updates}});
 return json({ok:true,message:"Membership updated."});
});
