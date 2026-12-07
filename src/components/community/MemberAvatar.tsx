import { useEffect, useState } from "react";
import { UserCircle } from "lucide-react";
export default function MemberAvatar({src,className="h-12 w-12"}:{src?:string;className?:string}) {
  const [failed,setFailed]=useState(false);
  useEffect(()=>setFailed(false),[src]);
  return src && !failed ? <img src={src} alt="Profile photo" loading="lazy" className={className+" rounded-full object-cover border bg-muted shrink-0"} onError={()=>setFailed(true)}/> : <UserCircle aria-label="No profile photo" className={className+" text-primary shrink-0"}/>;
}
