import { NextResponse } from "next/server";
import { products } from "@/lib/products";

export const runtime = "nodejs";

type LeadPayload = { customer_name?:unknown; phone?:unknown; product_slug?:unknown; quantity?:unknown; locality?:unknown; message?:unknown; source?:unknown; website?:unknown };
const clean = (value:unknown,max:number) => typeof value==="string" ? value.trim().slice(0,max) : "";
const escapeHtml = (value:string) => {
  const entities:Record<string,string> = {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};
  return value.replace(/[&<>"']/g,(ch)=>entities[ch] ?? ch);
};

export async function POST(request:Request) {
  let data:LeadPayload;
  try { data=await request.json() as LeadPayload; }
  catch { return NextResponse.json({error:"Invalid request body."},{status:400}); }

  // Honeypot submissions are discarded without revealing the filter.
  if (clean(data.website,200)) return NextResponse.json({ok:true});

  const name=clean(data.customer_name,100);
  const phone=clean(data.phone,20).replace(/[\s()-]/g,"");
  const productSlug=clean(data.product_slug,80);
  const quantity=clean(data.quantity,80);
  const locality=clean(data.locality,120);
  const message=clean(data.message,1000);
  const source=clean(data.source,80) || "website";

  if(name.length<2) return NextResponse.json({error:"Please enter your name."},{status:400});
  if(!/^(\+91|91)?[6-9]\d{9}$/.test(phone)) return NextResponse.json({error:"Please enter a valid Indian mobile number."},{status:400});
  if(!products.some((product)=>product.slug===productSlug)) return NextResponse.json({error:"Please select a valid product."},{status:400});
  if(locality.length<2) return NextResponse.json({error:"Please enter your area or locality."},{status:400});

  const supabaseUrl=process.env.SUPABASE_URL;
  const serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!supabaseUrl || !serviceKey) return NextResponse.json({error:"Enquiry submission is not configured yet. Please contact us by phone or WhatsApp."},{status:503});

  const lead={customer_name:name,phone,product_slug:productSlug,quantity:quantity || null,locality,message:message || null,source,status:"new"};
  let savedLead:{id?:string}|undefined;

  try {
    const response=await fetch(new URL("/rest/v1/leads",supabaseUrl),{
      method:"POST",
      headers:{apikey:serviceKey,Authorization:"Bearer "+serviceKey,"Content-Type":"application/json",Prefer:"return=representation"},
      body:JSON.stringify(lead),cache:"no-store"
    });
    if(!response.ok) { console.error("Supabase lead insert failed:",response.status,await response.text()); return NextResponse.json({error:"We could not save your enquiry. Please contact us directly."},{status:502}); }
    const rows=await response.json() as Array<{id?:string}>;
    savedLead=rows[0];
  } catch(error) {
    console.error("Supabase lead request failed:",error);
    return NextResponse.json({error:"We could not save your enquiry. Please try again or call us."},{status:502});
  }

  let notificationSent=false;
  const resendKey=process.env.RESEND_API_KEY;
  const notifyTo=process.env.LEADS_NOTIFICATION_EMAIL;
  const from=process.env.LEADS_FROM_EMAIL;
  if(resendKey && notifyTo && from) {
    const productName=products.find((product)=>product.slug===productSlug)?.name ?? productSlug;
    const html=[
      "<h2>New website enquiry</h2>",
      "<p><strong>Name:</strong> "+escapeHtml(name)+"</p>",
      "<p><strong>Phone:</strong> "+escapeHtml(phone)+"</p>",
      "<p><strong>Product:</strong> "+escapeHtml(productName)+"</p>",
      "<p><strong>Quantity:</strong> "+escapeHtml(quantity || "Not specified")+"</p>",
      "<p><strong>Locality:</strong> "+escapeHtml(locality)+"</p>",
      "<p><strong>Message:</strong> "+escapeHtml(message || "None")+"</p>",
      "<p><strong>Lead ID:</strong> "+escapeHtml(savedLead?.id ?? "Unavailable")+"</p>"
    ].join("");
    try {
      const email=await fetch("https://api.resend.com/emails",{
        method:"POST",headers:{Authorization:"Bearer "+resendKey,"Content-Type":"application/json"},
        body:JSON.stringify({from,to:[notifyTo],subject:"New oil enquiry from "+name,html}),cache:"no-store"
      });
      notificationSent=email.ok;
      if(!email.ok) console.error("Resend notification failed:",email.status,await email.text());
    } catch(error) { console.error("Resend notification request failed:",error); }
  }

  return NextResponse.json({ok:true,leadId:savedLead?.id ?? null,notificationSent},{status:201});
}
