import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import MemberAvatar from "./MemberAvatar";
const API="/api/community/profile-photo";
type Settings={hasPhoto:boolean;shared:boolean};
async function request(path="",options:RequestInit={}):Promise<Settings>{
  const r=await fetch(API+path,{...options,credentials:"include",cache:"no-store"});
  const data=await r.json().catch(()=>null);
  if(!r.ok || !data || typeof data.hasPhoto!=="boolean" || typeof data.shared!=="boolean") throw new Error(data?.message || "Unable to complete photo request.");
  return data;
}
export default function ProfilePhotoEditor(){
  const [settings,setSettings]=useState<Settings|null>(null);
  const [file,setFile]=useState<File|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");
  const [revision,setRevision]=useState(0);
  const input=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    const controller=new AbortController();
    request("/settings",{signal:controller.signal}).then(v=>{if(!controller.signal.aborted)setSettings(v);}).catch(e=>{if(!controller.signal.aborted)setError(e.message);});
    return ()=>controller.abort();
  },[]);
  async function change(kind:"upload"|"delete"|"visibility"){
    if(busy||!settings)return;
    if(kind==="upload"&&(!file||file.size>2*1024*1024||!["image/jpeg","image/png"].includes(file.type))){setError("Choose a JPG or PNG image up to 2 MB.");return;}
    if(kind==="delete"&&!window.confirm("Remove your profile photo?"))return;
    setBusy(true);setError("");setNotice("");
    try{
      let updated:Settings;
      if(kind==="upload"){
        const body=new FormData();body.append("photo",file!);
        updated=await request("",{method:"POST",body});
      }else if(kind==="delete")updated=await request("",{method:"DELETE"});
      else updated=await request("/visibility",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({shared:!settings.shared})});
      setSettings(updated);setRevision(v=>v+1);
      if(kind!=="visibility"){setFile(null);if(input.current)input.current.value="";}
      setNotice(kind==="upload"?"Photo saved privately. Choose whether to share it below.":kind==="delete"?"Photo removed.":updated.shared?"Photo sharing enabled for your visible directory profile.":"Photo hidden from the directory.");
    }catch(e){setError(e instanceof Error?e.message:"Unable to update photo.");}finally{setBusy(false);}
  }
  return <section className="rounded-xl border bg-card p-5 space-y-4">
    <h2 className="font-bold text-lg">Profile photo</h2>
    <div className="flex flex-wrap items-center gap-4"><MemberAvatar className="h-24 w-24" src={settings?.hasPhoto?API+"/me?v="+revision:undefined}/><p className="text-sm text-muted-foreground flex-1">Optional professional photo. JPG or PNG, maximum 2 MB. Photos are cropped to a square and saved privately by default.</p></div>
    {error&&<p role="alert" className="text-destructive text-sm">{error}</p>}{notice&&<p role="status" className="text-primary text-sm">{notice}</p>}
    {settings&&<><label className="block text-sm font-medium">Choose a photo<input ref={input} className="mt-2 block w-full text-sm" type="file" accept="image/jpeg,image/png" disabled={busy} onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
    <div className="flex flex-wrap gap-2"><Button type="button" disabled={busy||!file} onClick={()=>void change("upload")}>{busy?"Processing...":settings.hasPhoto?"Replace photo":"Upload photo"}</Button>{settings.hasPhoto&&<Button type="button" variant="outline" disabled={busy} onClick={()=>void change("delete")}>Remove photo</Button>}</div>
    {settings.hasPhoto&&<label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={settings.shared} disabled={busy} onChange={()=>void change("visibility")}/> Allow signed-in members to see my photo if my Member Directory profile is visible.</label>}</>}
  </section>;
}
