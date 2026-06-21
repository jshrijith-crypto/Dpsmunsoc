import React from "react";
import { motion } from "framer-motion";
import { Download, Users, RefreshCw, Loader2, LogOut, MessageSquare, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

type Participant = {
  name: string;
  classSection: string;
  rollNumber: string;
  email: string;
  phone: string;
};

type Registration = {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  classSection: string;
  rollNumber: string;
  conference: string;
  event: string;
  experienceLevel: string;
  committeePreferences: string[];
  synthesisFormat: string;
  teammate: Participant | null;
  participant2: Participant | null;
  institutionPreference: string;
  submittedAt: string;
};

type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
};

const FORMAT_LABELS: Record<string, string> = {
  "devils-advocate": "Devil's Advocate",
  "ethical-gauntlet": "Ethical Gauntlet",
  "both": "Both",
};

function EventBadge({ conference, event }: { conference: string; event: string }) {
  if (conference) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border whitespace-nowrap"
        style={{ background: "rgba(212,175,55,0.08)", color: "rgb(212,175,55)", border: "1px solid rgba(212,175,55,0.18)" }}>
        {conference} &nbsp;|&nbsp; {event}
      </span>
    );
  }
  const legacy: Record<string, string> = {
    "intramun-2026": "IntraMUN 2026",
    "synthesis-2026": "Synthesis 2026",
    "policy-x": "Policy X",
    "future-mun": "Future MUN",
  };
  return (
    <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20 whitespace-nowrap">
      {legacy[event] ?? event}
    </span>
  );
}

export default function Admin() {
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const [registrations, setRegistrations] = React.useState<Registration[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [exporting, setExporting] = React.useState(false);

  const [contacts, setContacts] = React.useState<ContactSubmission[]>([]);
  const [loadingContacts, setLoadingContacts] = React.useState(true);
  const [exportingContacts, setExportingContacts] = React.useState(false);

  const [authChecked, setAuthChecked] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);

  const [filterEvent, setFilterEvent] = React.useState<string>("all");

  React.useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/me", { credentials: "include" });
        const data = await res.json() as { authenticated: boolean };
        if (!data.authenticated) { navigate("/admin/login"); return; }
        setAuthChecked(true);
      } catch {
        navigate("/admin/login");
      }
    }
    void checkAuth();
  }, [navigate]);

  async function fetchRegistrations(event?: string) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (event && event !== "all") params.set("event", event);
      const url = `/api/registrations${params.toString() ? `?${params.toString()}` : ""}`;
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 401) { navigate("/admin/login"); return; }
      const data = await res.json() as { registrations?: Registration[] };
      setRegistrations(data.registrations ?? []);
    } catch {
      toast({ variant: "destructive", title: "Failed to load registrations" });
    } finally {
      setLoading(false);
    }
  }

  async function fetchContacts() {
    setLoadingContacts(true);
    try {
      const res = await fetch("/api/contacts", { credentials: "include" });
      if (res.status === 401) { navigate("/admin/login"); return; }
      const data = await res.json() as { contacts?: ContactSubmission[] };
      setContacts(data.contacts ?? []);
    } catch {
      toast({ variant: "destructive", title: "Failed to load contact submissions" });
    } finally {
      setLoadingContacts(false);
    }
  }

  React.useEffect(() => {
    if (authChecked) {
      void fetchRegistrations();
      void fetchContacts();
    }
  }, [authChecked]);

  function handleFilterChange(value: string) {
    setFilterEvent(value);
    void fetchRegistrations(value);
  }

  async function handleExport() {
    setExporting(true);
    try {
      const params = new URLSearchParams();
      if (filterEvent && filterEvent !== "all") params.set("event", filterEvent);
      const url = `/api/registrations/export${params.toString() ? `?${params.toString()}` : ""}`;
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 401) { navigate("/admin/login"); return; }
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "registrations.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast({ title: "Export successful", description: "registrations.xlsx downloaded." });
    } catch {
      toast({ variant: "destructive", title: "Export failed" });
    } finally {
      setExporting(false);
    }
  }

  async function handleExportContacts() {
    setExportingContacts(true);
    try {
      const res = await fetch("/api/contacts/export", { credentials: "include" });
      if (res.status === 401) { navigate("/admin/login"); return; }
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "contacts.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast({ title: "Export successful", description: "contacts.xlsx downloaded." });
    } catch {
      toast({ variant: "destructive", title: "Export failed" });
    } finally {
      setExportingContacts(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST", credentials: "include" });
    } finally {
      navigate("/admin/login");
    }
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  const allRegistrations = registrations;
  const forumEvents = ["IntraMUN 2026", "Synthesis 2026", "Policy X 2026"];
  const statCounts = {
    total: allRegistrations.length,
    intramun: allRegistrations.filter(r => r.event === "IntraMUN 2026").length,
    synthesis: allRegistrations.filter(r => r.event === "Synthesis 2026").length,
    policyx: allRegistrations.filter(r => r.event === "Policy X 2026").length,
  };

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="text-xs font-medium tracking-widest text-primary uppercase mb-3">Admin Panel</div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <h1 className="text-4xl md:text-5xl font-serif font-bold">Registrations</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <Button variant="outline" className="border-white/20 gap-2" onClick={() => void fetchRegistrations(filterEvent)} disabled={loading}>
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button className="gap-2 uppercase tracking-wide font-medium" onClick={() => void handleExport()} disabled={exporting || loading}>
                {exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                Export
              </Button>
              <Button
                variant="outline"
                className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 gap-2"
                onClick={() => void handleLogout()}
                disabled={loggingOut}
              >
                {loggingOut ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4" />}
                Logout
              </Button>
            </div>
          </div>
        </motion.div>

        {/* ── STATS ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Total", value: statCounts.total },
            { label: "IntraMUN 2026", value: statCounts.intramun },
            { label: "Synthesis 2026", value: statCounts.synthesis },
            { label: "Policy X 2026", value: statCounts.policyx },
          ].map(s => (
            <div key={s.label} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <div className="text-3xl font-serif text-primary mb-1">{s.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* ── FILTER ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex items-center gap-3 mb-6"
        >
          <Filter className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Filter by Event</span>
          <Select value={filterEvent} onValueChange={handleFilterChange}>
            <SelectTrigger className="w-52 h-9 bg-black/20 border-white/10 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Events</SelectItem>
              <SelectItem value="IntraMUN 2026">IntraMUN 2026</SelectItem>
              <SelectItem value="Synthesis 2026">Synthesis 2026</SelectItem>
              <SelectItem value="Policy X 2026">Policy X 2026</SelectItem>
              <SelectItem value="intramun-2026">IntraMUN (Legacy)</SelectItem>
              <SelectItem value="synthesis-2026">Synthesis (Legacy)</SelectItem>
              <SelectItem value="policy-x">Policy X (Legacy)</SelectItem>
              <SelectItem value="future-mun">Future MUN (Legacy)</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* ── REGISTRATIONS TABLE ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl border border-white/[0.08] overflow-hidden mb-24"
        >
          {loading ? (
            <div className="flex items-center justify-center py-32 text-muted-foreground gap-3">
              <Loader2 className="w-5 h-5 animate-spin" />
              Loading registrations…
            </div>
          ) : registrations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 text-muted-foreground gap-4">
              <Users className="w-10 h-10 opacity-30" />
              <p className="text-lg font-light">No registrations found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                    {["#", "Name", "Email", "Phone", "Details", "Event", "Extra", "Submitted"].map((h) => (
                      <th key={h} className="px-5 py-4 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((r, i) => {
                    const detailText = r.classSection
                      ? `${r.classSection}${r.rollNumber ? ` · ${r.rollNumber}` : ""}`
                      : r.college || "—";

                    let extraText = "—";
                    if (r.event === "IntraMUN 2026" && r.committeePreferences?.length) {
                      extraText = r.committeePreferences.slice(0, 3).join(" › ");
                    } else if (r.event === "Synthesis 2026" && r.synthesisFormat) {
                      extraText = FORMAT_LABELS[r.synthesisFormat] ?? r.synthesisFormat;
                      if (r.teammate) extraText += ` + ${r.teammate.name}`;
                    } else if (r.event === "Policy X 2026" && r.institutionPreference) {
                      extraText = r.institutionPreference;
                      if (r.participant2) extraText += ` + ${r.participant2.name}`;
                    } else if (r.experienceLevel) {
                      extraText = r.experienceLevel;
                    }

                    return (
                      <tr key={r.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                        <td className="px-5 py-4 text-muted-foreground/60 tabular-nums">{i + 1}</td>
                        <td className="px-5 py-4 font-medium whitespace-nowrap">{r.name}</td>
                        <td className="px-5 py-4 text-muted-foreground">{r.email}</td>
                        <td className="px-5 py-4 text-muted-foreground tabular-nums whitespace-nowrap">{r.phone}</td>
                        <td className="px-5 py-4 text-muted-foreground text-xs whitespace-nowrap" title={detailText}>
                          {detailText}
                        </td>
                        <td className="px-5 py-4">
                          <EventBadge conference={r.conference} event={r.event} />
                        </td>
                        <td className="px-5 py-4 text-muted-foreground text-xs max-w-[200px] truncate" title={extraText}>
                          {extraText}
                        </td>
                        <td className="px-5 py-4 text-muted-foreground/70 tabular-nums whitespace-nowrap text-xs">
                          {new Date(r.submittedAt).toLocaleString("en-IN", {
                            day: "2-digit", month: "short", year: "numeric",
                            hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata",
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* ── CONTACT SUBMISSIONS ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Contact Submissions</h2>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="border-white/20 gap-2" onClick={() => void fetchContacts()} disabled={loadingContacts}>
                <RefreshCw className={`w-4 h-4 ${loadingContacts ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button className="gap-2 uppercase tracking-wide font-medium" onClick={() => void handleExportContacts()} disabled={exportingContacts || loadingContacts}>
                {exportingContacts ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                Export
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="text-3xl font-serif text-primary mb-1">{contacts.length}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest">Total Messages</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-2xl border border-white/[0.08] overflow-hidden"
        >
          {loadingContacts ? (
            <div className="flex items-center justify-center py-32 text-muted-foreground gap-3">
              <Loader2 className="w-5 h-5 animate-spin" />
              Loading contact submissions…
            </div>
          ) : contacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 text-muted-foreground gap-4">
              <MessageSquare className="w-10 h-10 opacity-30" />
              <p className="text-lg font-light">No contact submissions yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                    {["#", "Name", "Email", "Message", "Submitted"].map((h) => (
                      <th key={h} className="px-5 py-4 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((c, i) => (
                    <tr key={c.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4 text-muted-foreground/60 tabular-nums">{i + 1}</td>
                      <td className="px-5 py-4 font-medium whitespace-nowrap">{c.name}</td>
                      <td className="px-5 py-4 text-muted-foreground">{c.email}</td>
                      <td className="px-5 py-4 text-muted-foreground max-w-[400px] truncate" title={c.message}>{c.message}</td>
                      <td className="px-5 py-4 text-muted-foreground/70 tabular-nums whitespace-nowrap text-xs">
                        {new Date(c.submittedAt).toLocaleString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric",
                          hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
