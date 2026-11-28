import React, { useState, useMemo, useRef, useCallback } from "react";

const C = {
  navy: "#1A1A2E",
  navy2: "#22223F",
  bg: "#F7F7FB",
  card: "#FFFFFF",
  accent: "#6C5CE7",
  accentDeep: "#5344D6",
  accent2: "#00CEC9",
  text: "#1A1A2E",
  muted: "#6B7280",
  border: "#E7E7F1",
  success: "#10B981",
  successBg: "#E7FBF3",
  warn: "#D97706",
  warnBg: "#FEF3E2",
  danger: "#DC2626",
  dangerBg: "#FDEBEC",
};

const STYLE = `
@keyframes fadeInUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
@keyframes toastIn { from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: translateX(0); } }
@keyframes modalPop { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
@keyframes backdropIn { from { opacity: 0; } to { opacity: 1; } }
.jh-card { animation: fadeInUp 0.35s ease both; }
.jh-btn { transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.15s ease; }
.jh-btn:active { transform: scale(0.97); }
.jh-input:focus, .jh-select:focus { outline: none; box-shadow: 0 0 0 3px rgba(108,92,231,0.18); border-color: ${C.accent} !important; }
.jh-tab { transition: background 0.15s ease, color 0.15s ease; }
.jh-icon-btn { transition: background 0.15s ease, color 0.15s ease; }
`;

const STARTER_JOBS = [
  {
    id: 1,
    title: "Senior Backend Engineer",
    company: "Nimbus Cloud",
    initials: "NC",
    color: "#6C5CE7",
    location: "Pune, IN",
    remote: "Hybrid",
    type: "Full-time",
    salary: 32,
    salaryLabel: "₹28–36 LPA",
    postedAt: Date.now() - 3 * 86400000,
    tags: ["Go", "Postgres", "AWS"],
    description:
      "Own service reliability for our payments ledger. Design idempotent APIs, review schema migrations, and mentor two engineers. We ship weekly and write design docs before code.",
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Harrow & Finch",
    initials: "HF",
    color: "#00CEC9",
    location: "Remote",
    remote: "Remote",
    type: "Full-time",
    salary: 21,
    salaryLabel: "₹18–24 LPA",
    postedAt: Date.now() - 1 * 86400000,
    tags: ["Figma", "Design systems"],
    description:
      "Lead end-to-end design for our claims-review product used by insurance adjusters. Prior work on dense, data-heavy interfaces preferred. Run weekly critiques, maintain the component library.",
  },
  {
    id: 3,
    title: "Data Analyst, Operations",
    company: "Nimbus Cloud",
    initials: "NC",
    color: "#6C5CE7",
    location: "Pune, IN",
    remote: "On-site",
    type: "Contract",
    salary: 10,
    salaryLabel: "₹9–12 LPA",
    postedAt: Date.now() - 5 * 86400000,
    tags: ["SQL", "Python"],
    description:
      "Build the weekly ops reporting pack, investigate anomalies in fulfillment data, and maintain three dashboards. SQL fluency required.",
  },
  {
    id: 4,
    title: "Frontend Engineer, React",
    company: "Loop Robotics",
    initials: "LR",
    color: "#FF7675",
    location: "Bengaluru, IN",
    remote: "Hybrid",
    type: "Full-time",
    salary: 25,
    salaryLabel: "₹20–30 LPA",
    postedAt: Date.now(),
    tags: ["React", "TypeScript"],
    description:
      "Build the control interface our field technicians use daily. You'll work closely with hardware teams to surface real-time telemetry cleanly and fast.",
  },
];

function timeAgo(ts) {
  const days = Math.floor((Date.now() - ts) / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

/* ---------- toast system ---------- */
function useToasts() {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);
  const push = useCallback((message, tone = "success") => {
    const id = ++idRef.current;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200);
  }, []);
  return { toasts, push };
}

function ToastStack({ toasts }) {
  const toneMap = {
    success: { bg: C.navy, accent: C.accent2 },
    danger: { bg: C.navy, accent: "#FF7675" },
  };
  return (
    <div style={{ position: "fixed", top: 20, right: 20, zIndex: 100, display: "flex", flexDirection: "column", gap: 10 }}>
      {toasts.map((t) => {
        const tone = toneMap[t.tone] || toneMap.success;
        return (
          <div
            key={t.id}
            style={{
              background: tone.bg,
              color: "#fff",
              padding: "12px 18px",
              borderRadius: 12,
              fontSize: 13.5,
              fontWeight: 600,
              minWidth: 220,
              maxWidth: 320,
              borderLeft: `3px solid ${tone.accent}`,
              animation: "toastIn 0.25s ease both",
              boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
            }}
          >
            {t.message}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- shared UI ---------- */
function Badge({ children, tone = "muted" }) {
  const tones = {
    muted: { bg: "#F1F0FB", fg: C.accentDeep },
    success: { bg: C.successBg, fg: C.success },
    warn: { bg: C.warnBg, fg: C.warn },
    danger: { bg: C.dangerBg, fg: C.danger },
  };
  const t = tones[tone];
  return (
    <span style={{ fontSize: 12, fontWeight: 600, color: t.fg, background: t.bg, borderRadius: 999, padding: "4px 10px", whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

function Field({ label, value, onChange, placeholder, textarea, required }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label style={{ display: "block", marginBottom: 16 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: C.muted, marginBottom: 6 }}>
        {label}
        {required && <span style={{ color: C.accent2 }}> *</span>}
      </div>
      <Tag
        className="jh-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={textarea ? 4 : undefined}
        style={{
          width: "100%",
          boxSizing: "border-box",
          fontSize: 14,
          color: C.text,
          background: "#FAFAFE",
          border: `1px solid ${C.border}`,
          borderRadius: 10,
          padding: "11px 14px",
          resize: textarea ? "vertical" : undefined,
          fontFamily: "inherit",
        }}
      />
    </label>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <label style={{ display: "block", marginBottom: 16 }}>
      {label && <div style={{ fontSize: 13, fontWeight: 600, color: C.muted, marginBottom: 6 }}>{label}</div>}
      <select
        className="jh-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          fontSize: 14,
          color: C.text,
          background: "#FAFAFE",
          border: `1px solid ${C.border}`,
          borderRadius: 10,
          padding: "11px 14px",
          fontFamily: "inherit",
        }}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Button({ children, onClick, variant = "primary", full, small }) {
  const base = {
    fontSize: small ? 12.5 : 14,
    fontWeight: 600,
    padding: small ? "7px 14px" : "12px 22px",
    borderRadius: small ? 8 : 10,
    cursor: "pointer",
    border: "1px solid transparent",
    width: full ? "100%" : undefined,
  };
  const styles = {
    primary: { ...base, background: `linear-gradient(135deg, ${C.accent}, ${C.accentDeep})`, color: "#fff" },
    outline: { ...base, background: "transparent", color: C.accent, border: `1px solid ${C.accent}` },
    danger: { ...base, background: "transparent", color: C.danger, border: `1px solid ${C.danger}` },
    light: { ...base, background: "#fff", color: C.navy },
  };
  return (
    <button className="jh-btn" onClick={onClick} style={styles[variant]}>
      {children}
    </button>
  );
}

function IconButton({ label, onClick, active }) {
  return (
    <button
      className="jh-icon-btn"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={label}
      title={label}
      style={{
        width: 34,
        height: 34,
        borderRadius: 10,
        border: `1px solid ${active ? C.accent : C.border}`,
        background: active ? "#F1F0FB" : "#fff",
        color: active ? C.accentDeep : C.muted,
        cursor: "pointer",
        fontSize: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {active ? "★" : "☆"}
    </button>
  );
}

/* ---------- job seeker ---------- */
function JobCard({ job, applied, saved, onOpen, onToggleSave, index }) {
  return (
    <div
      className="jh-card"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms`, background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "20px 22px", cursor: "pointer" }}
      onClick={onOpen}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = C.accent)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = C.border)}
    >
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div style={{ width: 46, height: 46, borderRadius: 12, background: job.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0 }}>
          {job.initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>{job.title}</div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              {applied && <Badge tone="success">Applied</Badge>}
              <IconButton label={saved ? "Remove from saved" : "Save job"} active={saved} onClick={onToggleSave} />
            </div>
          </div>
          <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>
            {job.company} · {job.location}
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
            <Badge>{job.type}</Badge>
            <Badge>{job.remote}</Badge>
            {job.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.accentDeep }}>{job.salaryLabel}</span>
            <span style={{ fontSize: 12, color: C.muted }}>{timeAgo(job.postedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApplyModal({ job, onClose, onApply }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!name.trim() || !email.trim()) {
      setError("Add your name and email to apply.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    onApply(job.id, { name, email, note });
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(26,26,46,0.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, zIndex: 50, animation: "backdropIn 0.15s ease both" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: C.card, borderRadius: 20, padding: "28px 28px 24px", width: "100%", maxWidth: 440, maxHeight: "88vh", overflowY: "auto", animation: "modalPop 0.2s ease both" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <div>
            <div style={{ fontSize: 19, fontWeight: 700, color: C.text }}>{job.title}</div>
            <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>
              {job.company} · {job.location}
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, color: C.muted, cursor: "pointer", lineHeight: 1 }} aria-label="Close">
            ×
          </button>
        </div>
        <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: "16px 0 20px" }}>{job.description}</p>
        <Field label="Full name" value={name} onChange={setName} placeholder="Anjali Rao" required />
        <Field label="Email" value={email} onChange={setEmail} placeholder="anjali@example.com" required />
        <Field label="Cover note (optional)" value={note} onChange={setNote} placeholder="Why you're a fit" textarea />
        {error && <div style={{ fontSize: 13, color: C.danger, marginBottom: 12 }}>{error}</div>}
        <Button onClick={submit} full>
          Submit application
        </Button>
      </div>
    </div>
  );
}

const STATUS_TONE = { Submitted: "warn", Shortlisted: "success", Rejected: "danger" };

function SeekerView({ jobs, applications, savedIds, onApply, onWithdraw, onToggleSave, toast }) {
  const [tab, setTab] = useState("browse");
  const [query, setQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("All locations");
  const [typeFilter, setTypeFilter] = useState("All types");
  const [sort, setSort] = useState("Newest");
  const [openJob, setOpenJob] = useState(null);

  const locations = ["All locations", ...Array.from(new Set(jobs.map((j) => j.location)))];
  const types = ["All types", ...Array.from(new Set(jobs.map((j) => j.type)))];

  const filtered = useMemo(() => {
    let list = jobs.filter((j) => {
      const q = !query.trim() || j.title.toLowerCase().includes(query.toLowerCase()) || j.company.toLowerCase().includes(query.toLowerCase());
      const l = locationFilter === "All locations" || j.location === locationFilter;
      const t = typeFilter === "All types" || j.type === typeFilter;
      return q && l && t;
    });
    if (sort === "Newest") list = [...list].sort((a, b) => b.postedAt - a.postedAt);
    if (sort === "Salary: high to low") list = [...list].sort((a, b) => b.salary - a.salary);
    return list;
  }, [jobs, query, locationFilter, typeFilter, sort]);

  const savedJobs = jobs.filter((j) => savedIds.has(j.id));
  const appliedIds = new Set(applications.map((a) => a.jobId));

  return (
    <div>
      <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.navy2})`, borderRadius: 24, padding: "48px 40px", marginBottom: 32 }}>
        <div style={{ fontSize: 34, fontWeight: 800, color: "#fff", lineHeight: 1.2, maxWidth: 520 }}>Find the job that moves you forward</div>
        <div style={{ fontSize: 15, color: "#B9B9D6", marginTop: 10, maxWidth: 480 }}>{jobs.length} open roles from companies hiring right now.</div>
        <div style={{ display: "flex", gap: 10, marginTop: 26, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 14, padding: 8, flexWrap: "wrap" }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Job title or company"
            style={{ flex: "2 1 220px", background: "transparent", border: "none", outline: "none", color: "#fff", fontSize: 14, padding: "10px 12px" }}
          />
          <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} style={{ flex: "1 1 150px", background: "rgba(255,255,255,0.08)", border: "none", outline: "none", color: "#fff", fontSize: 14, borderRadius: 10, padding: "10px 12px" }}>
            {locations.map((l) => (
              <option key={l} value={l} style={{ color: "#000" }}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {[
          ["browse", "Open roles"],
          ["saved", `Saved (${savedJobs.length})`],
          ["mine", `My applications (${applications.length})`],
        ].map(([key, label]) => (
          <button
            key={key}
            className="jh-tab"
            onClick={() => setTab(key)}
            style={{ fontSize: 13.5, fontWeight: 600, padding: "10px 18px", background: tab === key ? C.navy : "transparent", color: tab === key ? "#fff" : C.muted, border: `1px solid ${tab === key ? C.navy : C.border}`, borderRadius: 999, cursor: "pointer" }}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "browse" && (
        <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <div style={{ width: 200 }}>
              <Select label="" value={typeFilter} onChange={setTypeFilter} options={types} />
            </div>
            <div style={{ width: 200 }}>
              <Select label="" value={sort} onChange={setSort} options={["Newest", "Salary: high to low"]} />
            </div>
          </div>
          {filtered.length === 0 ? (
            <p style={{ color: C.muted, padding: "20px 4px" }}>No roles match this search. Try clearing a filter.</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {filtered.map((job, i) => (
                <JobCard
                  key={job.id}
                  index={i}
                  job={job}
                  applied={appliedIds.has(job.id)}
                  saved={savedIds.has(job.id)}
                  onOpen={() => setOpenJob(job)}
                  onToggleSave={() => onToggleSave(job.id)}
                />
              ))}
            </div>
          )}
        </>
      )}

      {tab === "saved" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {savedJobs.length === 0 && <p style={{ color: C.muted, padding: "20px 4px" }}>Nothing saved yet. Tap the star on a role to keep it here.</p>}
          {savedJobs.map((job, i) => (
            <JobCard key={job.id} index={i} job={job} applied={appliedIds.has(job.id)} saved onOpen={() => setOpenJob(job)} onToggleSave={() => onToggleSave(job.id)} />
          ))}
        </div>
      )}

      {tab === "mine" && (
        <div style={{ display: "grid", gap: 12 }}>
          {applications.length === 0 && <p style={{ color: C.muted, padding: "20px 4px" }}>No applications yet.</p>}
          {applications.map((a) => {
            const job = jobs.find((j) => j.id === a.jobId);
            if (!job) return null;
            return (
              <div key={a.jobId} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{job.title}</div>
                  <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>{job.company}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Badge tone={STATUS_TONE[a.status] || "warn"}>{a.status}</Badge>
                  <Button variant="danger" small onClick={() => onWithdraw(job.id)}>
                    Withdraw
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {openJob && (
        <ApplyModal
          job={openJob}
          onClose={() => setOpenJob(null)}
          onApply={(id, details) => {
            onApply(id, details);
            setOpenJob(null);
            toast(`Application sent to ${openJob.company}`);
          }}
        />
      )}
    </div>
  );
}

/* ---------- recruiter ---------- */
function RecruiterView({ jobs, applications, onPost, onDelete, onUpdateStatus, toast }) {
  const [tab, setTab] = useState("post");
  const [expandedId, setExpandedId] = useState(null);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("Nimbus Cloud");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("Full-time");
  const [remote, setRemote] = useState("On-site");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const publish = () => {
    if (!title.trim() || !location.trim() || !description.trim()) {
      setError("Title, location, and description are required.");
      return;
    }
    const salaryNum = parseInt(salary.replace(/\D/g, ""), 10) || 0;
    setError("");
    onPost({
      title,
      company,
      location,
      type,
      remote,
      salaryLabel: salary || "Not disclosed",
      salary: salaryNum,
      description,
      tags: [],
      initials: company.slice(0, 2).toUpperCase(),
      color: "#6C5CE7",
      postedAt: Date.now(),
    });
    toast(`"${title}" is now live`);
    setTitle("");
    setLocation("");
    setSalary("");
    setDescription("");
    setTab("postings");
  };

  return (
    <div>
      <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.navy2})`, borderRadius: 24, padding: "36px 40px", marginBottom: 28 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: "#fff" }}>Hiring dashboard</div>
        <div style={{ fontSize: 14, color: "#B9B9D6", marginTop: 6 }}>
          {jobs.length} listings live · {applications.length} applications received
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
        {[
          ["post", "Post a job"],
          ["postings", `My postings (${jobs.length})`],
        ].map(([key, label]) => (
          <button
            key={key}
            className="jh-tab"
            onClick={() => setTab(key)}
            style={{ fontSize: 13.5, fontWeight: 600, padding: "10px 18px", background: tab === key ? C.navy : "transparent", color: tab === key ? "#fff" : C.muted, border: `1px solid ${tab === key ? C.navy : C.border}`, borderRadius: 999, cursor: "pointer" }}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "post" && (
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: 28, maxWidth: 480 }}>
          <Field label="Job title" value={title} onChange={setTitle} placeholder="Senior Backend Engineer" required />
          <Field label="Company" value={company} onChange={setCompany} placeholder="Nimbus Cloud" />
          <Field label="Location" value={location} onChange={setLocation} placeholder="Pune, IN" required />
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <Select label="Type" value={type} onChange={setType} options={["Full-time", "Part-time", "Contract", "Internship"]} />
            </div>
            <div style={{ flex: 1 }}>
              <Select label="Work mode" value={remote} onChange={setRemote} options={["On-site", "Hybrid", "Remote"]} />
            </div>
          </div>
          <Field label="Salary range" value={salary} onChange={setSalary} placeholder="₹18–24 LPA" />
          <Field label="Description" value={description} onChange={setDescription} placeholder="Responsibilities and what a strong candidate looks like" textarea required />
          {error && <div style={{ fontSize: 13, color: C.danger, marginBottom: 12 }}>{error}</div>}
          <Button onClick={publish} full>
            Publish listing
          </Button>
        </div>
      )}

      {tab === "postings" && (
        <div style={{ display: "grid", gap: 14 }}>
          {jobs.length === 0 && <p style={{ color: C.muted }}>No listings yet.</p>}
          {jobs.map((job) => {
            const jobApps = applications.filter((a) => a.jobId === job.id);
            const expanded = expandedId === job.id;
            return (
              <div key={job.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "18px 22px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ cursor: "pointer", flex: 1 }} onClick={() => setExpandedId(expanded ? null : job.id)}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>{job.title}</div>
                    <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>
                      {job.location} · {job.type} · posted {timeAgo(job.postedAt)}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <Badge>
                      {jobApps.length} applicant{jobApps.length === 1 ? "" : "s"}
                    </Badge>
                    <Button
                      variant="danger"
                      small
                      onClick={() => {
                        onDelete(job.id);
                        toast(`"${job.title}" removed`, "danger");
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
                {expanded && (
                  <div style={{ marginTop: 16, borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
                    {jobApps.length === 0 ? (
                      <p style={{ fontSize: 13, color: C.muted }}>No one has applied yet.</p>
                    ) : (
                      jobApps.map((a, i) => (
                        <div key={i} style={{ padding: "12px 0", borderTop: i === 0 ? "none" : `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{a.name}</div>
                            <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>{a.email}</div>
                            {a.note && <div style={{ fontSize: 13, color: C.text, marginTop: 6, lineHeight: 1.6, maxWidth: 340 }}>{a.note}</div>}
                          </div>
                          <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
                            <select
                              className="jh-select"
                              value={a.status}
                              onChange={(e) => onUpdateStatus(job.id, a.email, e.target.value)}
                              style={{ fontSize: 12.5, fontWeight: 600, padding: "6px 10px", borderRadius: 8, border: `1px solid ${C.border}`, color: C.text, background: "#FAFAFE" }}
                            >
                              <option value="Submitted">Submitted</option>
                              <option value="Shortlisted">Shortlisted</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------- app ---------- */
export default function JobHookApp() {
  const [role, setRole] = useState("seeker");
  const [jobs, setJobs] = useState(STARTER_JOBS);
  const [applications, setApplications] = useState([]);
  const [savedIds, setSavedIds] = useState(new Set());
  const nextId = useRef(STARTER_JOBS.length + 1);
  const { toasts, push } = useToasts();

  const handleApply = (jobId, details) => {
    setApplications((prev) => [...prev, { jobId, status: "Submitted", ...details }]);
  };

  const handleWithdraw = (jobId) => {
    setApplications((prev) => prev.filter((a) => a.jobId !== jobId));
    push("Application withdrawn", "danger");
  };

  const handleToggleSave = (jobId) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(jobId)) {
        next.delete(jobId);
        push("Removed from saved");
      } else {
        next.add(jobId);
        push("Saved for later");
      }
      return next;
    });
  };

  const handlePost = (job) => {
    const id = nextId.current++;
    setJobs((prev) => [...prev, { id, ...job }]);
  };

  const handleDelete = (jobId) => {
    setJobs((prev) => prev.filter((j) => j.id !== jobId));
    setApplications((prev) => prev.filter((a) => a.jobId !== jobId));
  };

  const handleUpdateStatus = (jobId, email, status) => {
    setApplications((prev) => prev.map((a) => (a.jobId === jobId && a.email === email ? { ...a, status } : a)));
    push(`Marked as ${status}`);
  };

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: C.bg, minHeight: "100vh" }}>
      <style>{STYLE}</style>
      <ToastStack toasts={toasts} />

      <div style={{ background: C.navy, padding: "18px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})` }} />
          <span style={{ fontSize: 19, fontWeight: 800, color: "#fff" }}>JobHook</span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {[
            ["seeker", "Job seeker"],
            ["recruiter", "Recruiter"],
          ].map(([key, label]) => (
            <button
              key={key}
              className="jh-btn"
              onClick={() => setRole(key)}
              style={{ fontSize: 13.5, fontWeight: 600, padding: "9px 18px", borderRadius: 999, cursor: "pointer", border: "1px solid rgba(255,255,255,0.18)", background: role === key ? `linear-gradient(135deg, ${C.accent}, ${C.accentDeep})` : "transparent", color: "#fff" }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "36px 24px 60px" }}>
        {role === "seeker" ? (
          <SeekerView jobs={jobs} applications={applications} savedIds={savedIds} onApply={handleApply} onWithdraw={handleWithdraw} onToggleSave={handleToggleSave} toast={push} />
        ) : (
          <RecruiterView jobs={jobs} applications={applications} onPost={handlePost} onDelete={handleDelete} onUpdateStatus={handleUpdateStatus} toast={push} />
        )}
      </div>
    </div>
  );
}
