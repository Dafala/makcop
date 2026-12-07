import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const BASE = "/api/community/admin/event-attendance";
const markable = ["pending", "attended", "absent", "excused"] as const;
type Mark = typeof markable[number];
type Status = Mark | "cancelled" | "ineligible";
type EventRow = { id: string; title: string; status: string };
type Participant = { memberId: string; fullName: string | null; registrationStatus: string; attendanceStatus: Status; checkedInAt: string | null };
type Summary = { registered: number; pending: number; attended: number; absent: number; excused: number; cancelled: number; ineligible: number; totalRegistrations: number; attendanceRate: number | null };
type Register = { event: EventRow; summary: Summary; participants: Participant[]; page: number; pageSize: number; total: number };
class ApiError extends Error { constructor(public status: number, message: string) { super(message); } }
async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(BASE + path, { ...init, credentials: "include", cache: "no-store" });
  const data = await res.json().catch(() => null);
  if (res.status === 404) throw new ApiError(404, "Attendance API is not available. Verify Step 25.23C and restart the backend on port 5001.");
  if (!res.ok) throw new ApiError(res.status, typeof data?.message === "string" ? data.message : `Request failed (${res.status}).`);
  if (!data || typeof data !== "object") throw new Error("Invalid API response.");
  return data as T;
}
const label = (v: string) => v.charAt(0).toUpperCase() + v.slice(1);
const inputClass = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
function message(err: unknown) { return err instanceof Error ? err.message : "Request failed."; }
function checkIn(value: string | null) {
  if (!value) return "—";
  // MySQL DATETIME is written using UTC_TIMESTAMP; timezone-less values are UTC.
  const normalized = value.replace(" ", "T");
  const time = new Date(/(?:Z|[+-]\d\d:?\d\d)$/i.test(normalized) ? normalized : normalized + "Z");
  return Number.isNaN(time.getTime()) ? "Unavailable" : new Intl.DateTimeFormat("en-GB", {dateStyle:"medium",timeStyle:"short",timeZone:"Africa/Kampala"}).format(time);
}
export default function AdminEventAttendance() {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [eventPage, setEventPage] = useState(1);
  const [hasNextEvents, setHasNextEvents] = useState(false);
  const [eventId, setEventId] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [register, setRegister] = useState<Register | null>(null);
  const [eventLoading, setEventLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [denied, setDenied] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [eventRetry, setEventRetry] = useState(0);
  useEffect(() => {
    if (denied) return;
    const controller = new AbortController();
    setEvents([]); setEventLoading(true); setError("");
    api<{events: EventRow[]; pageSize: number}>(`/events?page=${eventPage}`, {signal:controller.signal}).then(data => {
      if(controller.signal.aborted) return;
      if(!Array.isArray(data.events)) throw new Error("Invalid event list.");
      setEvents(data.events); setHasNextEvents(data.events.length === data.pageSize);
    }).catch(err => {
      if(controller.signal.aborted) return;
      if(err instanceof ApiError && [401,403].includes(err.status)) { setDenied(true); setRegister(null); }
      setError(message(err)); setHasNextEvents(false);
    }).finally(() => { if(!controller.signal.aborted) setEventLoading(false); });
    return () => controller.abort();
  }, [eventPage,eventRetry,denied]);
  useEffect(() => {
    if (!eventId || denied) { setRegister(null); setLoading(false); return; }
    const controller = new AbortController();
    setRegister(null); setLoading(true);
    const query = new URLSearchParams({page:String(page),status,search});
    api<Register>(`/events/${encodeURIComponent(eventId)}/participants?${query}`, {signal:controller.signal}).then(data => {
      if(controller.signal.aborted) return;
      if(!Array.isArray(data.participants) || !data.summary || data.event?.id !== eventId) throw new Error("Invalid participant register.");
      if(page > 1 && data.participants.length === 0 && data.total <= (page-1)*data.pageSize) { setPage(Math.max(1,Math.ceil(data.total/data.pageSize))); return; }
      setRegister(data);
    }).catch(err => {
      if(controller.signal.aborted) return;
      if(err instanceof ApiError && [401,403].includes(err.status)) { setDenied(true); setEvents([]); }
      setError(message(err));
    }).finally(() => { if(!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [eventId,page,status,search,refresh,denied]);
  const locked = saving || loading;
  function resetRegister() { setRegister(null); setError(""); setNotice(""); setPage(1); }
  function selectEvent(id: string) { if (id===eventId) return; resetRegister(); setEventId(id); setSearchInput(""); setSearch(""); setStatus("all"); }
  async function mark(p: Participant, value: Mark) {
    if(locked || denied || !register || register.event.id!==eventId || !markable.includes(value) || !markable.includes(p.attendanceStatus as Mark) || p.attendanceStatus===value) return;
    setSaving(true); setNotice(""); setError("");
    try {
      await api(`/events/${encodeURIComponent(eventId)}/participants/${encodeURIComponent(p.memberId)}`, {
        method:"PATCH", headers:{"Content-Type":"application/json","X-DataCoP-Attendance":"1"}, body:JSON.stringify({attendanceStatus:value})
      });
      setNotice("Attendance saved.");
    } catch(err) {
      if(err instanceof ApiError && [401,403].includes(err.status)) {setDenied(true);setEvents([]);}
      setError(message(err)+" The register will be refreshed to verify the recorded status.");
    } finally { setRegister(null); setRefresh(x=>x+1); setSaving(false); }
  }
  const s = register?.summary;
  const cards: [string,number][] = s ? [["Registered",s.registered],["Attended",s.attended],["Pending",s.pending],["Absent",s.absent],["Excused",s.excused],["Cancelled",s.cancelled],["Other ineligible",s.ineligible],["All registrations",s.totalRegistrations]] : [];
  const cancelledEvent = ["cancelled","canceled"].includes(register?.event.status ?? "");
  return <main className="space-y-6 p-4 md:p-6">
    <header className="rounded-lg bg-primary px-5 py-6 text-primary-foreground">
      <p className="text-sm font-medium uppercase tracking-wider text-gold">DataCoP Administration</p>
      <h1 className="mt-2 text-2xl font-bold">Event Attendance &amp; Participant Management</h1>
      <p className="mt-2 text-sm opacity-90">Manage webinar, workshop and community event participation.</p>
    </header>
    {error && <p role="alert" className="rounded-md border border-destructive p-3 text-sm text-destructive">{error}</p>}
    {notice && !denied && <p role="status" className="rounded-md border bg-muted p-3 text-sm">{notice}</p>}
    {denied ? <section className="rounded-lg border bg-card p-5"><p>Access requires an authorized administrator and a verified MFA session.</p><Button asChild className="mt-3"><Link to="/community/admin/login">Administrator login</Link></Button></section> : <>
      <section className="rounded-lg border bg-card p-4 space-y-3">
        <label htmlFor="attendance-event" className="block font-semibold">Select event</label>
        <select id="attendance-event" className={inputClass} value={eventId} disabled={eventLoading || saving} onChange={e=>selectEvent(e.target.value)}>
          <option value="">{eventLoading ? "Loading events…" : "Choose an event"}</option>
          {events.map(e=><option key={e.id} value={e.id}>{e.title} ({label(e.status)})</option>)}
        </select>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" disabled={eventPage===1||eventLoading||saving} onClick={()=>{selectEvent("");setEventPage(x=>x-1);}}>Previous events</Button>
          <span className="text-sm text-muted-foreground">Event page {eventPage}</span>
          <Button variant="outline" size="sm" disabled={!hasNextEvents||eventLoading||saving} onClick={()=>{selectEvent("");setEventPage(x=>x+1);}}>Next events</Button>
          <Button variant="outline" size="sm" disabled={eventLoading||saving} onClick={()=>{selectEvent("");setEventRetry(x=>x+1);}}>Reload events</Button>
        </div>
        {!eventLoading && !events.length && !error && <p className="text-sm text-muted-foreground">No events on this page.</p>}
      </section>
      {s && <section className="space-y-3" aria-label="Attendance summary">
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{cards.map(([name,count])=><div key={name} className="rounded-lg border bg-card p-4"><p className="text-sm text-muted-foreground">{name}</p><p className="mt-1 text-2xl font-bold tabular-nums">{count.toLocaleString()}</p></div>)}</div>
        <div className="rounded-lg border bg-card p-4"><p className="font-semibold">Attendance rate: {s.attendanceRate===null ? "Not applicable" : `${s.attendanceRate.toFixed(1)}%`}</p><p className="text-sm text-muted-foreground">Attended ÷ eligible registrations. Cancelled and other ineligible registrations are excluded; pending and excused remain in the denominator.</p>{s.attendanceRate!==null && <progress aria-label="Attendance rate" className="mt-2 h-2 w-full accent-primary" max={100} value={s.attendanceRate}/>}</div>
      </section>}
      {eventId && <section className="rounded-lg border bg-card p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">Participant register</h2><Button variant="outline" disabled={locked} onClick={()=>{setError("");setNotice("");setRefresh(x=>x+1);}}>Refresh register</Button></div>
        <form className="grid gap-3 md:grid-cols-[1fr_180px_auto] md:items-end" onSubmit={e=>{e.preventDefault();if(searchInput.trim()!==search){resetRegister();setSearch(searchInput.trim());}}}>
          <div><label htmlFor="attendance-search" className="text-sm font-medium">Participant name</label><input id="attendance-search" className={inputClass} maxLength={100} value={searchInput} disabled={locked} onChange={e=>setSearchInput(e.target.value)} placeholder="Search by name"/></div>
          <div><label htmlFor="attendance-filter" className="text-sm font-medium">Attendance status</label><select id="attendance-filter" className={inputClass} disabled={locked} value={status} onChange={e=>{resetRegister();setStatus(e.target.value);}}>{["all",...markable,"cancelled","ineligible"].map(v=><option key={v} value={v}>{label(v)}</option>)}</select></div>
          <Button type="submit" disabled={locked}>Search</Button>
        </form>
        {cancelledEvent && <p role="status" className="text-sm text-muted-foreground">This event is cancelled. Attendance cannot be modified.</p>}
        {(loading||saving) && <p role="status" className="text-sm text-muted-foreground">{saving ? "Saving attendance…" : "Loading participant register…"}</p>}
        {register && <><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b bg-muted"><tr>{["Participant","Registration","Attendance","Check-in (EAT)"].map(t=><th scope="col" key={t} className="p-3">{t}</th>)}</tr></thead><tbody>
          {register.participants.map((p,i)=><tr key={`${p.memberId}-${i}`} className="border-b"><td className="p-3 font-medium">{p.fullName||"Unknown member"}<span className="block text-xs text-muted-foreground">Member {p.memberId}</span></td><td className="p-3">{label(p.registrationStatus)}</td><td className="p-3 min-w-[150px]">{markable.includes(p.attendanceStatus as Mark) ? <select aria-label={`Attendance for ${p.fullName||p.memberId}`} className={inputClass} disabled={locked||cancelledEvent} value={p.attendanceStatus} onChange={e=>void mark(p,e.target.value as Mark)}>{markable.map(v=><option key={v} value={v}>{label(v)}</option>)}</select> : <span>{label(p.attendanceStatus)}</span>}</td><td className="p-3 whitespace-nowrap">{checkIn(p.checkedInAt)}</td></tr>)}
          {!register.participants.length && <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">No matching participants.</td></tr>}
        </tbody></table></div><div className="flex flex-wrap items-center gap-3"><Button variant="outline" size="sm" disabled={locked||page===1} onClick={()=>{setRegister(null);setPage(x=>x-1);}}>Previous</Button><span className="text-sm text-muted-foreground">Page {page} of {Math.max(1,Math.ceil(register.total/register.pageSize))} · {register.total} matching records</span><Button variant="outline" size="sm" disabled={locked||page*register.pageSize>=register.total} onClick={()=>{setRegister(null);setPage(x=>x+1);}}>Next</Button></div></>}
      </section>}
    </>}
  </main>;
}
