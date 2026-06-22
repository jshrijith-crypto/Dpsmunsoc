import React from "react";
import { motion } from "framer-motion";
import {
  Download, Users, RefreshCw, Loader2, LogOut,
  MessageSquare, Search, ArrowUpDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

// ── Types ──────────────────────────────────────────────────────────────────────

type Participant = {
  name: string; classSection: string; rollNumber: string;
  email: string; phone: string;
};

type PortfolioPref = { committee: string; portfolios: string[] };

type Registration = {
  id: string; name: string; email: string; phone: string;
  college: string; classSection: string; rollNumber: string;
  conference: string; event: string; experienceLevel: string;
  munExperience: string;
  committeePreferences: string[];
  portfolioPreferences: PortfolioPref[];
  synthesisFormat: string;
  teammate: Participant | null;
  participant2: Participant | null;
  institutionPreference: string;
  institutionPreference1: string;
  institutionPreference2: string;
  submittedAt: string;
};

type ContactSubmission = {
  id: string; name: string; email: string; message: string; submittedAt: string;
};

type SortOrder = "asc" | "desc";

// ── Constants & helpers ────────────────────────────────────────────────────────

const FORMAT_LABELS: Record<string, string> = {
  "devils-advocate": "Devil's Advocate",
  "ethical-gauntlet": "Ethical Gauntlet",
  "both": "Both",
};

function fmtDate(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata",
  });
}

function filterRegs(regs: Registration[], search: string, sort: SortOrder) {
  const q = search.toLowerCase();
  const filtered = q
    ? regs.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.phone.includes(q)
      )
    : regs;
  return sort === "desc" ? [...filtered].reverse() : filtered;
}

function filterContacts(contacts: ContactSubmission[], search: string, sort: SortOrder) {
  const q = search.toLowerCase();
  const filtered = q
    ? contacts.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
      )
    : contacts;
  return sort === "desc" ? [...filtered].reverse() : filtered;
}

// ── Small reusable components ──────────────────────────────────────────────────

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
      <div className="text-3xl font-serif text-primary mb-1">{value}</div>
      <div className="text-xs text-muted-foreground uppercase tracking-widest leading-tight">{label}</div>
    </div>
  );
}

function EmptyState({ icon: Icon, message }: { icon: React.ElementType; message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-muted-foreground gap-4
                    rounded-2xl border border-white/[0.06]">
      <Icon className="w-10 h-10 opacity-25" />
      <p className="text-base font-light">{message}</p>
    </div>
  );
}

function SearchSortBar({
  search, onSearch, sort, onSort,
}: {
  search: string; onSearch: (v: string) => void;
  sort: SortOrder; onSort: (v: SortOrder) => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-5">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search by name, email, or phone…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="pl-9 bg-black/20 border-white/10 h-10"
        />
      </div>
      <Select value={sort} onValueChange={(v) => onSort(v as SortOrder)}>
        <SelectTrigger className="w-44 h-10 bg-black/20 border-white/10 text-sm shrink-0">
          <ArrowUpDown className="w-3.5 h-3.5 mr-1.5 text-muted-foreground shrink-0" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="asc">Oldest First</SelectItem>
          <SelectItem value="desc">Newest First</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

// ── Table scaffold ─────────────────────────────────────────────────────────────

const thCls = "px-4 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-muted-foreground whitespace-nowrap";
const tdCls = "px-4 py-3.5 text-sm";
const trCls = "border-b border-white/[0.04] hover:bg-white/[0.025] transition-colors cursor-pointer group";

function TableShell({ headers, children }: { headers: string[]; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.08] bg-white/[0.02]">
              {headers.map(h => <th key={h} className={thCls}>{h}</th>)}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

// ── Detail modal helpers ───────────────────────────────────────────────────────

function DetailRow({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3 py-2.5 border-b border-white/[0.06] last:border-0">
      <span className="text-xs uppercase tracking-widest text-muted-foreground leading-5 pt-px">{label}</span>
      <span className="text-sm text-foreground break-words">{value}</span>
    </div>
  );
}

function ParticipantBlock({ title, p }: { title: string; p: Participant }) {
  return (
    <div className="mt-5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
      <div className="text-[10px] uppercase tracking-widest text-primary mb-3 font-medium">{title}</div>
      <DetailRow label="Name" value={p.name} />
      <DetailRow label="Class & Section" value={p.classSection} />
      <DetailRow label="Roll Number" value={p.rollNumber} />
      <DetailRow label="Email" value={p.email} />
      <DetailRow label="Phone" value={p.phone} />
    </div>
  );
}

function RegistrationModal({
  reg, open, onClose,
}: { reg: Registration | null; open: boolean; onClose: () => void }) {
  if (!reg) return null;
  const isIntraMUN = reg.event === "IntraMUN 2026";
  const isSynthesis = reg.event === "Synthesis 2026";
  const isPolicyX = reg.event === "Policy X 2026";

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="max-w-xl bg-[#080808] border border-[rgba(212,175,55,0.15)] max-h-[85vh] overflow-y-auto">
        <DialogHeader className="mb-1">
          <DialogTitle className="font-serif text-xl">Registration Details</DialogTitle>
          <div className="pt-1.5">
            <span
              className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
              style={{ background: "rgba(212,175,55,0.08)", color: "rgb(212,175,55)", border: "1px solid rgba(212,175,55,0.16)" }}
            >
              {reg.conference ? `${reg.conference} · ${reg.event}` : reg.event}
            </span>
          </div>
        </DialogHeader>

        <div>
          <DetailRow label="Name" value={reg.name} />
          <DetailRow label="Email" value={reg.email} />
          <DetailRow label="Phone" value={reg.phone} />
          {reg.classSection && <DetailRow label="Class & Section" value={reg.classSection} />}
          {reg.rollNumber && <DetailRow label="Roll Number" value={reg.rollNumber} />}
          {!reg.classSection && reg.college && <DetailRow label="College" value={reg.college} />}
          {reg.experienceLevel && <DetailRow label="Experience Level" value={reg.experienceLevel} />}

          {isIntraMUN && reg.munExperience && (
            <DetailRow label="Previous MUN Experience" value={reg.munExperience} />
          )}

          {isIntraMUN && reg.committeePreferences.length > 0 && (
            <>
              {reg.portfolioPreferences && reg.portfolioPreferences.length > 0
                ? reg.portfolioPreferences.map((pp, i) => (
                  <div key={i} className="py-2.5 border-b border-white/[0.06] last:border-0">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                      {["1st", "2nd", "3rd"][i] ?? `#${i + 1}`} Preference — {pp.committee}
                    </div>
                    <div className="space-y-1 pl-1">
                      {(pp.portfolios ?? []).map((p, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm">
                          <span className="text-primary/50 text-xs font-mono">{j + 1}.</span>
                          <span className="text-foreground/80">{p || "—"}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
                : (
                  <>
                    <DetailRow label="1st Preference" value={reg.committeePreferences[0]} />
                    <DetailRow label="2nd Preference" value={reg.committeePreferences[1] ?? null} />
                    <DetailRow label="3rd Preference" value={reg.committeePreferences[2] ?? null} />
                  </>
                )}
            </>
          )}

          {isSynthesis && (
            <>
              <DetailRow
                label="Format"
                value={FORMAT_LABELS[reg.synthesisFormat] ?? reg.synthesisFormat}
              />
              {reg.teammate && <ParticipantBlock title="Teammate" p={reg.teammate} />}
            </>
          )}

          {isPolicyX && (
            <>
              {reg.institutionPreference1
                ? <><DetailRow label="Institution Preference 1" value={reg.institutionPreference1} /><DetailRow label="Institution Preference 2" value={reg.institutionPreference2} /></>
                : <DetailRow label="Institution" value={reg.institutionPreference} />
              }
              {reg.participant2 && <ParticipantBlock title="Participant 2" p={reg.participant2} />}
            </>
          )}

          <div className="pt-3 mt-3 border-t border-white/[0.06]">
            <DetailRow label="Reference ID" value={reg.id} />
            <DetailRow label="Submitted At" value={fmtDate(reg.submittedAt)} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ContactModal({
  c, open, onClose,
}: { c: ContactSubmission | null; open: boolean; onClose: () => void }) {
  if (!c) return null;
  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="max-w-xl bg-[#080808] border border-white/[0.10] max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">Contact Submission</DialogTitle>
        </DialogHeader>
        <div>
          <DetailRow label="Name" value={c.name} />
          <DetailRow label="Email" value={c.email} />
          <div className="py-3 border-b border-white/[0.06]">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Message</div>
            <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{c.message}</p>
          </div>
          <DetailRow label="Reference ID" value={c.id} />
          <DetailRow label="Submitted At" value={fmtDate(c.submittedAt)} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Count badge ────────────────────────────────────────────────────────────────

function CountBadge({ n }: { n: number }) {
  if (n === 0) return null;
  return (
    <span
      className="ml-2 px-1.5 py-px rounded-full text-[10px] font-medium"
      style={{ background: "rgba(212,175,55,0.15)", color: "rgb(212,175,55)" }}
    >
      {n}
    </span>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export default function Admin() {
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const [registrations, setRegistrations] = React.useState<Registration[]>([]);
  const [contacts, setContacts] = React.useState<ContactSubmission[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadingContacts, setLoadingContacts] = React.useState(true);
  const [exporting, setExporting] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);
  const [authChecked, setAuthChecked] = React.useState(false);

  const [activeTab, setActiveTab] = React.useState("overview");
  const [selectedReg, setSelectedReg] = React.useState<Registration | null>(null);
  const [selectedContact, setSelectedContact] = React.useState<ContactSubmission | null>(null);

  const [intraMUNSearch, setIntraMUNSearch] = React.useState("");
  const [intraMUNSort, setIntraMUNSort] = React.useState<SortOrder>("asc");
  const [synthesisSearch, setSynthesisSearch] = React.useState("");
  const [synthesisSort, setSynthesisSort] = React.useState<SortOrder>("asc");
  const [policyXSearch, setPolicyXSearch] = React.useState("");
  const [policyXSort, setPolicyXSort] = React.useState<SortOrder>("asc");
  const [futureMUNSearch, setFutureMUNSearch] = React.useState("");
  const [futureMUNSort, setFutureMUNSort] = React.useState<SortOrder>("asc");
  const [contactSearch, setContactSearch] = React.useState("");
  const [contactSort, setContactSort] = React.useState<SortOrder>("asc");

  // Auth guard
  React.useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/me", { credentials: "include" });
        const data = await res.json() as { authenticated: boolean };
        if (!data.authenticated) { navigate("/admin/login"); return; }
        setAuthChecked(true);
      } catch { navigate("/admin/login"); }
    }
    void checkAuth();
  }, [navigate]);

  async function fetchRegistrations() {
    setLoading(true);
    try {
      const res = await fetch("/api/registrations", { credentials: "include" });
      if (res.status === 401) { navigate("/admin/login"); return; }
      const data = await res.json() as { registrations?: Registration[] };
      setRegistrations(data.registrations ?? []);
    } catch {
      toast({ variant: "destructive", title: "Failed to load registrations" });
    } finally { setLoading(false); }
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
    } finally { setLoadingContacts(false); }
  }

  React.useEffect(() => {
    if (authChecked) { void fetchRegistrations(); void fetchContacts(); }
  }, [authChecked]);

  async function handleExport() {
    setExporting(true);
    try {
      const isContacts = activeTab === "contacts";
      let url: string;
      if (isContacts) {
        url = "/api/contacts/export";
      } else {
        const eventMap: Record<string, string> = {
          intramun: "IntraMUN 2026",
          synthesis: "Synthesis 2026",
          policyx: "Policy X 2026",
          futuremun: "Future MUN",
        };
        const ev = eventMap[activeTab];
        url = ev
          ? `/api/registrations/export?event=${encodeURIComponent(ev)}`
          : "/api/registrations/export";
      }
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 401) { navigate("/admin/login"); return; }
      if (!res.ok) throw new Error();
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = isContacts ? "contacts.xlsx" : `${activeTab}-registrations.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(a.href);
      toast({ title: "Export successful" });
    } catch {
      toast({ variant: "destructive", title: "Export failed" });
    } finally { setExporting(false); }
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST", credentials: "include" });
    } finally { navigate("/admin/login"); }
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  // Derived data
  const intraMUN = registrations.filter(r => r.event === "IntraMUN 2026");
  const synthesis = registrations.filter(r => r.event === "Synthesis 2026");
  const policyX = registrations.filter(r => r.event === "Policy X 2026");
  const futureMUN = registrations.filter(r =>
    r.event === "Future MUN" || r.event === "future-mun"
  );

  const showExport = activeTab !== "overview";
  const isLoadingAny = loading || loadingContacts;

  const tabDef: [string, string, number | null][] = [
    ["overview", "Overview", null],
    ["intramun", "IntraMUN", intraMUN.length],
    ["synthesis", "Synthesis", synthesis.length],
    ["policyx", "Policy X", policyX.length],
    ["futuremun", "Future MUN", futureMUN.length],
    ["contacts", "Contacts", contacts.length],
  ];

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="text-xs font-medium tracking-widest text-primary uppercase mb-3">Admin Panel</div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <h1 className="text-4xl md:text-5xl font-serif font-bold">Dashboard</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <Button
                variant="outline"
                className="border-white/20 gap-2 h-9"
                onClick={() => { void fetchRegistrations(); void fetchContacts(); }}
                disabled={isLoadingAny}
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingAny ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              {showExport && (
                <Button
                  className="gap-2 uppercase tracking-wide font-medium h-9"
                  onClick={() => void handleExport()}
                  disabled={exporting}
                >
                  {exporting
                    ? <Loader2 className="w-4 h-4 animate-spin" />
                    : <Download className="w-4 h-4" />}
                  Export
                </Button>
              )}
              <Button
                variant="outline"
                className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 gap-2 h-9"
                onClick={() => void handleLogout()}
                disabled={loggingOut}
              >
                {loggingOut
                  ? <Loader2 className="w-4 h-4 animate-spin" />
                  : <LogOut className="w-4 h-4" />}
                Logout
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10"
        >
          <StatCard label="Total Registrations" value={registrations.length} />
          <StatCard label="IntraMUN 2026" value={intraMUN.length} />
          <StatCard label="Synthesis 2026" value={synthesis.length} />
          <StatCard label="Policy X 2026" value={policyX.length} />
          <StatCard label="Future MUN" value={futureMUN.length} />
          <StatCard label="Contact Messages" value={contacts.length} />
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab}>

            <TabsList className="h-auto bg-black/30 border border-white/[0.06] p-1 mb-8 flex flex-wrap gap-1 w-full sm:w-auto">
              {tabDef.map(([value, label, count]) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="text-xs uppercase tracking-widest px-4 py-2 rounded-lg
                             data-[state=active]:bg-primary/15 data-[state=active]:text-primary
                             data-[state=active]:shadow-none data-[state=inactive]:text-muted-foreground"
                >
                  {label}
                  {count !== null && <CountBadge n={count} />}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* ── OVERVIEW ── */}
            <TabsContent value="overview" className="space-y-10">
              <section>
                <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Recent Registrations
                </h2>
                {loading ? (
                  <div className="flex justify-center py-16"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
                ) : registrations.length === 0 ? (
                  <EmptyState icon={Users} message="No registrations yet." />
                ) : (
                  <TableShell headers={["#", "Name", "Email", "Event", "Submitted"]}>
                    {registrations.slice(0, 10).map((r, i) => (
                      <tr key={r.id} className={trCls} onClick={() => setSelectedReg(r)}>
                        <td className={`${tdCls} text-muted-foreground/50 tabular-nums w-12`}>{i + 1}</td>
                        <td className={`${tdCls} font-medium whitespace-nowrap`}>{r.name}</td>
                        <td className={`${tdCls} text-muted-foreground`}>{r.email}</td>
                        <td className={tdCls}>
                          <span className="px-2 py-0.5 rounded-full text-xs"
                            style={{ background: "rgba(212,175,55,0.08)", color: "rgb(212,175,55)", border: "1px solid rgba(212,175,55,0.14)" }}>
                            {r.event}
                          </span>
                        </td>
                        <td className={`${tdCls} text-muted-foreground/60 text-xs whitespace-nowrap`}>{fmtDate(r.submittedAt)}</td>
                      </tr>
                    ))}
                  </TableShell>
                )}
              </section>

              <section>
                <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Recent Contact Messages
                </h2>
                {loadingContacts ? (
                  <div className="flex justify-center py-16"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
                ) : contacts.length === 0 ? (
                  <EmptyState icon={MessageSquare} message="No contact submissions yet." />
                ) : (
                  <TableShell headers={["#", "Name", "Email", "Message", "Submitted"]}>
                    {[...contacts].reverse().slice(0, 10).map((c, i) => (
                      <tr key={c.id} className={trCls} onClick={() => setSelectedContact(c)}>
                        <td className={`${tdCls} text-muted-foreground/50 tabular-nums w-12`}>{i + 1}</td>
                        <td className={`${tdCls} font-medium whitespace-nowrap`}>{c.name}</td>
                        <td className={`${tdCls} text-muted-foreground`}>{c.email}</td>
                        <td className={`${tdCls} text-muted-foreground max-w-[360px] truncate`}>{c.message}</td>
                        <td className={`${tdCls} text-muted-foreground/60 text-xs whitespace-nowrap`}>{fmtDate(c.submittedAt)}</td>
                      </tr>
                    ))}
                  </TableShell>
                )}
              </section>
            </TabsContent>

            {/* ── INTRAMUN ── */}
            <TabsContent value="intramun">
              <SearchSortBar search={intraMUNSearch} onSearch={setIntraMUNSearch} sort={intraMUNSort} onSort={setIntraMUNSort} />
              {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
              ) : (() => {
                const rows = filterRegs(intraMUN, intraMUNSearch, intraMUNSort);
                return rows.length === 0
                  ? <EmptyState icon={Users} message="No IntraMUN registrations yet." />
                  : (
                    <TableShell headers={["#", "Name", "Class & Section", "Roll No.", "Email", "Phone", "Committees", "Submitted"]}>
                      {rows.map((r, i) => (
                        <tr key={r.id} className={trCls} onClick={() => setSelectedReg(r)}>
                          <td className={`${tdCls} text-muted-foreground/50 tabular-nums w-12`}>{i + 1}</td>
                          <td className={`${tdCls} font-medium whitespace-nowrap`}>{r.name}</td>
                          <td className={`${tdCls} text-muted-foreground whitespace-nowrap`}>{r.classSection || "—"}</td>
                          <td className={`${tdCls} text-muted-foreground tabular-nums`}>{r.rollNumber || "—"}</td>
                          <td className={`${tdCls} text-muted-foreground`}>{r.email}</td>
                          <td className={`${tdCls} text-muted-foreground tabular-nums whitespace-nowrap`}>{r.phone}</td>
                          <td className={`${tdCls} text-muted-foreground text-xs whitespace-nowrap`}>
                            {r.committeePreferences.slice(0, 3).join(" › ") || "—"}
                          </td>
                          <td className={`${tdCls} text-muted-foreground/60 text-xs whitespace-nowrap`}>{fmtDate(r.submittedAt)}</td>
                        </tr>
                      ))}
                    </TableShell>
                  );
              })()}
            </TabsContent>

            {/* ── SYNTHESIS ── */}
            <TabsContent value="synthesis">
              <SearchSortBar search={synthesisSearch} onSearch={setSynthesisSearch} sort={synthesisSort} onSort={setSynthesisSort} />
              {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
              ) : (() => {
                const rows = filterRegs(synthesis, synthesisSearch, synthesisSort);
                return rows.length === 0
                  ? <EmptyState icon={Users} message="No Synthesis registrations yet." />
                  : (
                    <TableShell headers={["#", "Name", "Format", "Teammate", "Email", "Phone", "Submitted"]}>
                      {rows.map((r, i) => (
                        <tr key={r.id} className={trCls} onClick={() => setSelectedReg(r)}>
                          <td className={`${tdCls} text-muted-foreground/50 tabular-nums w-12`}>{i + 1}</td>
                          <td className={`${tdCls} font-medium whitespace-nowrap`}>{r.name}</td>
                          <td className={`${tdCls} text-muted-foreground whitespace-nowrap`}>
                            {FORMAT_LABELS[r.synthesisFormat] ?? r.synthesisFormat ?? "—"}
                          </td>
                          <td className={`${tdCls} text-muted-foreground whitespace-nowrap`}>{r.teammate?.name ?? "—"}</td>
                          <td className={`${tdCls} text-muted-foreground`}>{r.email}</td>
                          <td className={`${tdCls} text-muted-foreground tabular-nums whitespace-nowrap`}>{r.phone}</td>
                          <td className={`${tdCls} text-muted-foreground/60 text-xs whitespace-nowrap`}>{fmtDate(r.submittedAt)}</td>
                        </tr>
                      ))}
                    </TableShell>
                  );
              })()}
            </TabsContent>

            {/* ── POLICY X ── */}
            <TabsContent value="policyx">
              <SearchSortBar search={policyXSearch} onSearch={setPolicyXSearch} sort={policyXSort} onSort={setPolicyXSort} />
              {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
              ) : (() => {
                const rows = filterRegs(policyX, policyXSearch, policyXSort);
                return rows.length === 0
                  ? <EmptyState icon={Users} message="No Policy X registrations yet." />
                  : (
                    <TableShell headers={["#", "Participant 1", "Participant 2", "Institution", "Email", "Phone", "Submitted"]}>
                      {rows.map((r, i) => (
                        <tr key={r.id} className={trCls} onClick={() => setSelectedReg(r)}>
                          <td className={`${tdCls} text-muted-foreground/50 tabular-nums w-12`}>{i + 1}</td>
                          <td className={`${tdCls} font-medium whitespace-nowrap`}>{r.name}</td>
                          <td className={`${tdCls} text-muted-foreground whitespace-nowrap`}>{r.participant2?.name ?? "—"}</td>
                          <td className={`${tdCls} text-muted-foreground whitespace-nowrap`}>{r.institutionPreference1 ? `${r.institutionPreference1} / ${r.institutionPreference2}` : r.institutionPreference || "—"}</td>
                          <td className={`${tdCls} text-muted-foreground`}>{r.email}</td>
                          <td className={`${tdCls} text-muted-foreground tabular-nums whitespace-nowrap`}>{r.phone}</td>
                          <td className={`${tdCls} text-muted-foreground/60 text-xs whitespace-nowrap`}>{fmtDate(r.submittedAt)}</td>
                        </tr>
                      ))}
                    </TableShell>
                  );
              })()}
            </TabsContent>

            {/* ── FUTURE MUN ── */}
            <TabsContent value="futuremun">
              <SearchSortBar search={futureMUNSearch} onSearch={setFutureMUNSearch} sort={futureMUNSort} onSort={setFutureMUNSort} />
              {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
              ) : (() => {
                const rows = filterRegs(futureMUN, futureMUNSearch, futureMUNSort);
                return rows.length === 0
                  ? <EmptyState icon={Users} message="No Future MUN registrations yet." />
                  : (
                    <TableShell headers={["#", "Name", "Email", "Phone", "Class & Section", "Submitted"]}>
                      {rows.map((r, i) => (
                        <tr key={r.id} className={trCls} onClick={() => setSelectedReg(r)}>
                          <td className={`${tdCls} text-muted-foreground/50 tabular-nums w-12`}>{i + 1}</td>
                          <td className={`${tdCls} font-medium whitespace-nowrap`}>{r.name}</td>
                          <td className={`${tdCls} text-muted-foreground`}>{r.email}</td>
                          <td className={`${tdCls} text-muted-foreground tabular-nums whitespace-nowrap`}>{r.phone}</td>
                          <td className={`${tdCls} text-muted-foreground whitespace-nowrap`}>{r.classSection || r.college || "—"}</td>
                          <td className={`${tdCls} text-muted-foreground/60 text-xs whitespace-nowrap`}>{fmtDate(r.submittedAt)}</td>
                        </tr>
                      ))}
                    </TableShell>
                  );
              })()}
            </TabsContent>

            {/* ── CONTACTS ── */}
            <TabsContent value="contacts">
              <SearchSortBar search={contactSearch} onSearch={setContactSearch} sort={contactSort} onSort={setContactSort} />
              {loadingContacts ? (
                <div className="flex justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-primary" /></div>
              ) : (() => {
                const rows = filterContacts(contacts, contactSearch, contactSort);
                return rows.length === 0
                  ? <EmptyState icon={MessageSquare} message="No contact submissions yet." />
                  : (
                    <TableShell headers={["#", "Name", "Email", "Message", "Submitted"]}>
                      {rows.map((c, i) => (
                        <tr key={c.id} className={trCls} onClick={() => setSelectedContact(c)}>
                          <td className={`${tdCls} text-muted-foreground/50 tabular-nums w-12`}>{i + 1}</td>
                          <td className={`${tdCls} font-medium whitespace-nowrap`}>{c.name}</td>
                          <td className={`${tdCls} text-muted-foreground`}>{c.email}</td>
                          <td className={`${tdCls} text-muted-foreground max-w-[400px] truncate`}>{c.message}</td>
                          <td className={`${tdCls} text-muted-foreground/60 text-xs whitespace-nowrap`}>{fmtDate(c.submittedAt)}</td>
                        </tr>
                      ))}
                    </TableShell>
                  );
              })()}
            </TabsContent>

          </Tabs>
        </motion.div>
      </div>

      {/* Modals */}
      <RegistrationModal
        reg={selectedReg}
        open={selectedReg !== null}
        onClose={() => setSelectedReg(null)}
      />
      <ContactModal
        c={selectedContact}
        open={selectedContact !== null}
        onClose={() => setSelectedContact(null)}
      />
    </div>
  );
}
