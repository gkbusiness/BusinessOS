import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return json({error:"Method not allowed"},405);
 const url=Deno.env.get("SUPABASE_URL")!,anon=Deno.env.get("SUPABASE_ANON_KEY")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 const token=req.headers.get("Authorization")?.replace(/^Bearer\s+/i,"");
 if(!token)return json({error:"Authentication required"},401);
 const verifier=createClient(url,anon,{auth:{persistSession:false},global:{headers:{Authorization:"Bearer "+token}}});
 const {data:authData,error:authError}=await verifier.auth.getUser(token);
 if(authError||!authData.user)return json({error:"Invalid session"},401);
 let body:{tenant_id?:string;email?:string;role?:string};try{body=await req.json();}catch{return json({error:"Invalid JSON"},400);}
 const tenantId=body.tenant_id||"",email=(body.email||"").trim().toLowerCase(),role=body.role||"staff";
 const allowed=["admin","manager","sales_staff","project_manager","developer","designer","support_staff","finance_staff","customer"];
 if(!/^[0-9a-f-]{36}$/i.test(tenantId)||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!allowed.includes(role))return json({error:"Valid workspace, email and permitted role are required"},400);
 const admin=createClient(url,service,{auth:{persistSession:false}});
 const {data:caller,error:callerError}=await admin.from("memberships").select("role,status").eq("tenant_id",tenantId).eq("user_id",authData.user.id).eq("status","active").maybeSingle();
 if(callerError||!caller||!["owner","admin"].includes(caller.role))return json({error:"Insufficient workspace permission"},403);
 if(role==="admin"&&caller.role!=="owner")return json({error:"Only the workspace Owner can invite an Admin"},403);
 const {data:invitation,error:inviteError}=await admin.auth.admin.inviteUserByEmail(email,{data:{invited_to_businessos:true}});
 if(inviteError||!invitation.user)return json({error:inviteError?.message||"Invitation failed"},400);
 const {error:membershipError}=await admin.from("memberships").upsert({tenant_id:tenantId,user_id:invitation.user.id,role,status:"invited"},{onConflict:"tenant_id,user_id"});
 if(membershipError)return json({error:"Invitation sent but workspace membership could not be saved. Contact the Owner."},500);
 await admin.from("activity_logs").insert({tenant_id:tenantId,actor_id:authData.user.id,action:"membership.invited",entity_type:"membership",entity_id:invitation.user.id,metadata:{role,email}});
 return json({ok:true,message:"Invitation email sent.",role});
});
