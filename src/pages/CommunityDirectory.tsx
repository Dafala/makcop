import MemberAvatar from "@/components/community/MemberAvatar";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Users, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

type Member = { id: string; fullName: string; organisation: string; country: string; jobTitle: string; hasPhoto: number | boolean };
type Directory = { visible: boolean; members: Member[]; page: number; hasMore: boolean };
const API = "/api/community/directory";

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, { ...options, credentials: "include", cache: "no-store" });
  if (!response.ok) throw new Error(response.status === 401 ? "Please sign in again." : "Unable to complete the directory request. Please try again.");
  return response.json();
}

export default function CommunityDirectory() {
  const [data, setData] = useState<Directory | null>(null);
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError("");
    request<Directory>(API + "?" + new URLSearchParams({ q, page: String(page) }), { signal: controller.signal })
      .then(result => { if (!controller.signal.aborted) setData(result); })
      .catch(err => { if (!controller.signal.aborted) { setData(null); setError(err.message); } })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [q, page, revision]);
  async function changeVisibility(visible: boolean) {
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await request<{ visible: boolean }>(API + "/visibility", {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ visible })
      });
      setData(old => old ? { ...old, visible: result.visible } : old);
      setNotice(result.visible ? "Your professional profile is now visible to signed-in members." : "Your profile has been hidden from the directory.");
      setPage(1); setRevision(old => old + 1);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to update visibility."); }
    finally { setBusy(false); }
  }
  return <div className="bg-secondary min-h-screen">
    <section className="bg-primary text-primary-foreground py-10"><div className="container-section">
      <Link to="/community/dashboard" className="inline-flex items-center gap-2 text-sm hover:underline"><ArrowLeft className="h-4 w-4" /> Back to dashboard</Link>
      <h1 className="mt-4 text-3xl font-bold flex items-center gap-3"><Users /> Member Directory</h1>
      <p className="mt-2 text-primary-foreground/80">Connect with health data analysts, researchers and digital health professionals.</p>
    </div></section>
    <section className="container-section py-8 space-y-6">
      {error && <p role="alert" className="text-destructive">{error} <Link className="underline" to="/community/login">Sign in</Link></p>}
      {notice && <p role="status" className="text-sm font-medium">{notice}</p>}
      {loading && <p role="status" className="text-muted-foreground">Loading directory...</p>}
      {data && <>
        <div className="bg-card border rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl"><h2 className="font-bold flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" /> My directory visibility</h2>
            <p className="mt-2 text-sm text-muted-foreground">Your profile is {data.visible ? "visible" : "hidden"}. Sharing is optional. Your name, organisation, country and professional role will appear to authenticated active members. Your photo is shown only if separately enabled in My Profile. Email addresses are not displayed. You can withdraw at any time.</p></div>
          <Button disabled={busy || loading} variant={data.visible ? "outline" : "default"} onClick={() => changeVisibility(!data.visible)}>{data.visible ? "Hide my profile" : "Share my profile"}</Button>
        </div>
        <form className="flex flex-wrap gap-3" onSubmit={event => { event.preventDefault(); setQ(search.trim()); setPage(1); }}>
          <input aria-label="Search members" maxLength={100} value={search} onChange={event => setSearch(event.target.value)} placeholder="Name, organisation, country or role" className="min-w-0 flex-1 bg-card rounded-lg border px-4 py-2" />
          <Button type="submit" disabled={loading || busy}><Search className="mr-2 h-4 w-4" /> Search</Button>
        </form>
        {!loading && <>
          {data.members.length === 0 ? <div className="bg-card border rounded-xl p-8 text-center text-muted-foreground">No visible members match your search. Members appear only after choosing to share their profiles.</div> : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.members.map(member => <article key={member.id} className="bg-card border rounded-xl p-5 break-words">
              <MemberAvatar src={member.hasPhoto ? "/api/community/profile-photo/member/" + encodeURIComponent(member.id) : undefined} className="h-16 w-16 mb-3" />
              <h2 className="font-bold text-lg">{member.fullName}</h2><p className="text-sm font-medium">{member.jobTitle}</p>
              <p className="mt-2 text-sm text-muted-foreground">{member.organisation}</p><p className="text-sm text-muted-foreground">{member.country}</p>
              <Button variant="outline" asChild className="mt-4" data-message-link="true"><Link to={"/community/messages?to=" + encodeURIComponent(member.id)}>Message</Link></Button>
            </article>)}
          </div>}
          <div className="flex items-center justify-between"><Button variant="outline" disabled={page === 1 || busy} onClick={() => setPage(p => p - 1)}>Previous</Button><span className="text-sm">Page {page}</span><Button variant="outline" disabled={!data.hasMore || busy} onClick={() => setPage(p => p + 1)}>Next</Button></div>
        </>}
      </>}
    </section>
  </div>;
}
