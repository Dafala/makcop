import { useState } from "react";
import { Button } from "@/components/ui/button";
export default function ReportPrivateMessage({id}:{id:string}){
  const [open,setOpen]=useState(false),[reason,setReason]=useState(""),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[error,setError]=useState("");
  async function submit(){
    if(!reason||busy||done)return;setBusy(true);setError("");
    try{const r=await fetch("/api/community/messages/report/"+encodeURIComponent(id),{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({reason})});
      const d=await r.json().catch(()=>({}));if(!r.ok&&r.status!==409)throw new Error(d.message||"Report failed.");setDone(true);setOpen(false);
    }catch(e){setError(e instanceof Error?e.message:"Report failed.");}finally{setBusy(false);}
  }
  return <div className="mt-2 text-xs">{done?<p role="status">Reported for review.</p>:!open?<button type="button" className="underline text-muted-foreground" onClick={()=>setOpen(true)}>Report message</button>:<div className="space-y-2 rounded-lg border bg-card text-card-foreground p-3">
    <p>Reporting shares this specific message and your identity with authorised DataCoP administrators for review. It does not share the rest of the conversation.</p>
    <select aria-label="Report reason" className="w-full rounded border bg-background p-2" value={reason} onChange={e=>setReason(e.target.value)}><option value="">Select a reason</option><option value="harassment">Harassment or abuse</option><option value="spam">Spam</option><option value="privacy">Privacy or confidentiality</option><option value="research_ethics">Research ethics</option><option value="other">Other</option></select>
    {error&&<p role="alert" className="text-destructive">{error}</p>}<div className="flex flex-wrap gap-2"><Button type="button" size="sm" disabled={!reason||busy} onClick={submit}>Submit report</Button><Button type="button" size="sm" variant="outline" disabled={busy} onClick={()=>setOpen(false)}>Cancel</Button></div>
  </div>}</div>;
}
