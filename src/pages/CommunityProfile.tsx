import ProfilePhotoEditor from "@/components/community/ProfilePhotoEditor";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, UserCircle, Save } from "lucide-react";
import { Button } from "@/components/ui/button";

type Profile = { fullName: string; email: string; country: string; organisation: string; jobTitle: string; interest: string };
const fields = [
  { key: "country", label: "Country", max: 100 },
  { key: "organisation", label: "Organisation", max: 255 },
  { key: "jobTitle", label: "Professional role", max: 150 },
  { key: "interest", label: "Area of interest", max: 150 },
] as const;
const API = "/api/community/profile";
async function request(options: RequestInit = {}): Promise<Profile> {
  const response = await fetch(API, { ...options, credentials: "include", cache: "no-store" });
  if (response.status === 401) throw new Error("Your session has expired. Please sign in again.");
  if (!response.ok) throw new Error(response.status === 400 ? "Check the professional profile fields and try again." : "Unable to complete your request. Please try again.");
  return response.json();
}
export default function CommunityProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    request({ signal: controller.signal }).then(data => { if (!controller.signal.aborted) setProfile(data); })
      .catch(err => { if (!controller.signal.aborted) setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  async function save() {
    if (!profile || busy) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const { country, organisation, jobTitle, interest } = profile;
      const updated = await request({method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({country,organisation,jobTitle,interest})});
      setProfile(updated); setNotice("Your professional profile has been updated.");
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to save profile."); }
    finally { setBusy(false); }
  }
  return <div className="bg-secondary min-h-screen">
    <section className="bg-primary text-primary-foreground py-10"><div className="container-section">
      <Link to="/community/dashboard" className="inline-flex items-center gap-2 text-sm hover:underline"><ArrowLeft className="h-4 w-4"/> Back to dashboard</Link>
      <h1 className="mt-4 text-3xl font-bold flex items-center gap-3"><UserCircle/> My Profile</h1>
      <p className="mt-2 text-primary-foreground/80">Keep your professional information up to date.</p>
    </div></section>
    <section className="container-section py-8">
      <div className="max-w-3xl mx-auto bg-card border rounded-xl p-6 space-y-5">
        {loading && <p role="status">Loading your profile...</p>}
        {error && <p role="alert" className="text-destructive">{error} {!profile && <Link to="/community/login" className="underline">Sign in</Link>}</p>}
        {notice && <p role="status" className="font-medium text-primary">{notice}</p>}
        {profile && <ProfilePhotoEditor />}
        {profile && (
  <section data-account-security="true"
    className="rounded-xl border bg-card p-5 space-y-4">
    <h2 className="text-lg font-bold">Account Security</h2>
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 className="font-semibold">Password</h3>
        <p className="text-sm text-muted-foreground">
          Change your password securely through email verification.
        </p>
      </div>
      <Button variant="outline" asChild>
        <Link to="/community/forgot-password">Reset Password</Link>
      </Button>
    </div>
    <div className="border-t pt-4 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 className="font-semibold">Profile Privacy</h3>
        <p className="text-sm text-muted-foreground">
          Manage your visibility in the Member Directory.
        </p>
      </div>
      <Button variant="outline" asChild>
        <Link to="/community/directory">Manage Privacy</Link>
      </Button>
    </div>
  </section>
)}
        {profile && <form className="space-y-5" onSubmit={event=>{event.preventDefault(); void save();}}>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block text-sm font-medium">Full name<input readOnly value={profile.fullName} className="mt-2 w-full border rounded-lg bg-muted px-3 py-2"/></label>
            <label className="block text-sm font-medium">Email address<input readOnly value={profile.email} className="mt-2 w-full border rounded-lg bg-muted px-3 py-2"/></label>
          </div>
          <p className="text-sm text-muted-foreground">Account identity is read-only on this page.</p>
          <div className="grid sm:grid-cols-2 gap-4">{fields.map(field=><label key={field.key} className="block text-sm font-medium">{field.label}<input required maxLength={field.max} disabled={busy} value={profile[field.key]} onChange={event=>setProfile(old=>old?{...old,[field.key]:event.target.value}:old)} className="mt-2 w-full border rounded-lg bg-background px-3 py-2"/></label>)}</div>
          <p className="text-sm text-muted-foreground">If you opted into the Member Directory, changes to your country, organisation and professional role will be visible to signed-in members. This form does not change your sharing preference.</p>
          <div className="flex flex-wrap gap-3"><Button type="submit" disabled={busy}><Save className="h-4 w-4 mr-2"/>{busy?"Saving...":"Save changes"}</Button><Button asChild variant="outline"><Link to="/community/dashboard">Back to dashboard</Link></Button></div>
        </form>}
      </div>
    </section>
  </div>;
}
