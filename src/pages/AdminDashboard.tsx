import { useEffect, useState } from "react";
import type { ChangeEvent, Dispatch, FormEvent, ReactNode, SetStateAction } from "react";
import { ExternalLink, LogOut, Plus, Save, Trash2, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { profile as fallbackProfile, projects as fallbackProjects } from "../data/portfolio";
import { loadProjects, uploadPortfolioImage, type PortfolioProject } from "../lib/portfolioService";
import { supabase } from "../lib/supabase";

type Tab = "profile" | "projects" | "skills" | "hobbies" | "experience";
type AdminRow = Record<string, unknown> & { id?: number | string };
type ProjectDraft = { id?: number; title: string; description: string; detail: string; features: string; image_url: string; tech: string; status: string; repo: string; demo: string; featured: boolean };
type ExperienceDraft = { id?: number; position: string; organization: string; location: string; start_date: string; end_date: string; description: string; sort_order: string; published: boolean };

const emptyProject: ProjectDraft = { title: "", description: "", detail: "", features: "", image_url: "", tech: "", status: "Project Latihan", repo: "", demo: "", featured: false };
const emptyExperience: ExperienceDraft = { position: "", organization: "", location: "", start_date: "", end_date: "", description: "", sort_order: "0", published: true };
const tabs: { key: Tab; label: string }[] = [{ key: "profile", label: "Profile" }, { key: "projects", label: "Projects" }, { key: "skills", label: "Skills" }, { key: "hobbies", label: "Hobbies" }, { key: "experience", label: "Pengalaman" }];
const asString = (value: unknown) => typeof value === "string" ? value : "";
const toList = (value: unknown) => Array.isArray(value) ? value.join(", ") : asString(value);

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("profile");
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [profileId, setProfileId] = useState<number | string>();
  const [profileForm, setProfileForm] = useState({ name: fallbackProfile.name, role: fallbackProfile.role, description: fallbackProfile.description, about: fallbackProfile.about.join("\n"), avatar_url: "" });
  const [profileFile, setProfileFile] = useState<File>();
  const [projects, setProjects] = useState<PortfolioProject[]>(fallbackProjects);
  const [projectDraft, setProjectDraft] = useState<ProjectDraft>(emptyProject);
  const [skills, setSkills] = useState<AdminRow[]>([]);
  const [hobbies, setHobbies] = useState<AdminRow[]>([]);
  const [experiences, setExperiences] = useState<AdminRow[]>([]);
  const [experienceDraft, setExperienceDraft] = useState<ExperienceDraft>(emptyExperience);
  const [skillForm, setSkillForm] = useState({ name: "", category: "Frontend", level: "Currently Learning", icon: "" });
  const [hobbyForm, setHobbyForm] = useState({ title: "", description: "", image_url: "" });

  useEffect(() => {
    if (!supabase) return;
    void supabase.auth.getSession().then(({ data }) => {
      if (!data.session) navigate("/admin/login", { replace: true });
      else setEmail(data.session.user.email ?? "");
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate("/admin/login", { replace: true });
    });
    return () => listener.subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!supabase) return;
    void Promise.all([
      supabase.from("profile").select("*").limit(1).maybeSingle(),
      loadProjects(),
      supabase.from("skills").select("*").order("name"),
      supabase.from("hobbies").select("*").order("title"),
      supabase.from("experiences").select("*").order("sort_order")
    ]).then(([profileResult, projectRows, skillsResult, hobbiesResult, experiencesResult]) => {
      const row = profileResult.data as AdminRow | null;
      if (row) {
        setProfileId(row.id);
        setProfileForm({ name: asString(row.name) || fallbackProfile.name, role: asString(row.role) || fallbackProfile.role, description: asString(row.description) || fallbackProfile.description, about: toList(row.about) || fallbackProfile.about.join("\n"), avatar_url: asString(row.avatar_url ?? row.avatar) });
      }
      setProjects(projectRows);
      setSkills((skillsResult.data ?? []) as AdminRow[]);
      setHobbies((hobbiesResult.data ?? []) as AdminRow[]);
      setExperiences((experiencesResult.data ?? []) as AdminRow[]);
    });
  }, []);

  function showMessage(message: string) { setNotice(message); setError(""); window.setTimeout(() => setNotice(""), 3500); }
  function showError(message: string) { setError(message); setNotice(""); }

  async function upload(file: File | undefined) {
    return file ? uploadPortfolioImage(file) : undefined;
  }

  async function saveProfile(event: FormEvent) {
    event.preventDefault();
    if (!supabase) return showError("Supabase belum dikonfigurasi.");
    try {
      const avatar = await upload(profileFile);
      const payload = { ...profileForm, about: profileForm.about.split("\n").filter(Boolean), ...(avatar ? { avatar_url: avatar } : {}) };
      const result = profileId ? await supabase.from("profile").update(payload).eq("id", profileId) : await supabase.from("profile").insert(payload);
      if (result.error) throw result.error;
      if (avatar) setProfileForm((current) => ({ ...current, avatar_url: avatar }));
      setProfileFile(undefined);
      showMessage("Profile berhasil disimpan.");
    } catch (saveError) { showError(saveError instanceof Error ? saveError.message : "Gagal menyimpan profile."); }
  }

  async function saveProject(event: FormEvent) {
    event.preventDefault();
    if (!supabase) return showError("Supabase belum dikonfigurasi.");
    try {
      const input = document.getElementById("project-image") as HTMLInputElement | null;
      const image = await upload(input?.files?.[0]);
      const payload = { title: projectDraft.title, description: projectDraft.description, detail: projectDraft.detail, features: projectDraft.features.split(",").map((item) => item.trim()).filter(Boolean), image_url: image ?? projectDraft.image_url, tech: projectDraft.tech.split(",").map((item) => item.trim()).filter(Boolean), status: projectDraft.status, repo: projectDraft.repo, demo: projectDraft.demo, featured: projectDraft.featured };
      const result = projectDraft.id ? await supabase.from("projects").update(payload).eq("id", projectDraft.id) : await supabase.from("projects").insert(payload);
      if (result.error) throw result.error;
      setProjects(await loadProjects());
      setProjectDraft(emptyProject);
      showMessage("Project berhasil disimpan.");
    } catch (saveError) { showError(saveError instanceof Error ? saveError.message : "Gagal menyimpan project."); }
  }

  async function deleteRow(table: "projects" | "skills" | "hobbies" | "experiences", id: number | string | undefined, name?: string) {
    if (!supabase || (id === undefined && !name)) return;
    const query = id !== undefined ? supabase.from(table).delete().eq("id", id) : supabase.from(table).delete().eq(table === "hobbies" ? "title" : "name", name);
    const result = await query;
    if (result.error) showError(result.error.message);
    else { showMessage("Data berhasil dihapus."); if (table === "projects") setProjects(await loadProjects()); if (table === "skills") setSkills((await supabase.from("skills").select("*").order("name")).data as AdminRow[] ?? []); if (table === "hobbies") setHobbies((await supabase.from("hobbies").select("*").order("title")).data as AdminRow[] ?? []); if (table === "experiences") setExperiences((await supabase.from("experiences").select("*").order("sort_order")).data as AdminRow[] ?? []); }
  }

  async function addSkill(event: FormEvent) { event.preventDefault(); if (!supabase) return showError("Supabase belum dikonfigurasi."); const result = await supabase.from("skills").insert(skillForm); if (result.error) showError(result.error.message); else { setSkillForm({ name: "", category: "Frontend", level: "Currently Learning", icon: "" }); setSkills((await supabase.from("skills").select("*").order("name")).data as AdminRow[] ?? []); showMessage("Skill berhasil ditambahkan."); } }
  async function addHobby(event: FormEvent) { event.preventDefault(); if (!supabase) return showError("Supabase belum dikonfigurasi."); const input = document.getElementById("hobby-image") as HTMLInputElement | null; try { const image_url = await upload(input?.files?.[0]); const result = await supabase.from("hobbies").insert({ ...hobbyForm, image_url: image_url ?? hobbyForm.image_url }); if (result.error) throw result.error; setHobbyForm({ title: "", description: "", image_url: "" }); setHobbies((await supabase.from("hobbies").select("*").order("title")).data as AdminRow[] ?? []); showMessage("Hobi berhasil ditambahkan."); } catch (saveError) { showError(saveError instanceof Error ? saveError.message : "Gagal menambahkan hobi."); } }
  async function saveExperience(event: FormEvent) { event.preventDefault(); if (!supabase) return showError("Supabase belum dikonfigurasi."); const payload = { ...experienceDraft, sort_order: Number(experienceDraft.sort_order) || 0 }; const result = experienceDraft.id ? await supabase.from("experiences").update(payload).eq("id", experienceDraft.id) : await supabase.from("experiences").insert(payload); if (result.error) showError(result.error.message); else { setExperienceDraft(emptyExperience); setExperiences((await supabase.from("experiences").select("*").order("sort_order")).data as AdminRow[] ?? []); showMessage("Pengalaman berhasil disimpan."); } }

  async function logout() { await supabase?.auth.signOut(); navigate("/admin/login", { replace: true }); }
  function editProject(project: PortfolioProject) { setProjectDraft({ id: project.id, title: project.title, description: project.description, detail: project.detail, features: project.features.join(", "), image_url: project.image, tech: project.tech.join(", "), status: project.status, repo: project.repo, demo: project.demo, featured: project.featured }); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function setProjectField(field: keyof ProjectDraft, value: string | boolean) { setProjectDraft((current) => ({ ...current, [field]: value })); }
  function setExperienceField(field: keyof ExperienceDraft, value: string | boolean) { setExperienceDraft((current) => ({ ...current, [field]: value })); }
  function editExperience(row: AdminRow) { setExperienceDraft({ id: typeof row.id === "number" ? row.id : Number(row.id), position: asString(row.position), organization: asString(row.organization), location: asString(row.location), start_date: asString(row.start_date), end_date: asString(row.end_date), description: asString(row.description), sort_order: String(row.sort_order ?? 0), published: row.published !== false }); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function handleImagePreview(event: ChangeEvent<HTMLInputElement>, setter: (file: File | undefined) => void) { setter(event.target.files?.[0]); }

  return (
    <main className="admin-shell admin-dashboard-shell min-h-screen px-4 py-6 md:px-[5vw] md:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="admin-dashboard-header mb-8"><div className="admin-brand-lockup"><div><p className="admin-kicker">PORTFOLIO CONTROL ROOM</p><h1>Admin Dashboard.</h1><p>Login sebagai {email || "admin"}</p></div></div><div className="flex flex-wrap gap-2 self-start"><Link to="/" className="admin-secondary"><ExternalLink size={15} /> Lihat Portfolio</Link><button type="button" onClick={logout} className="admin-secondary"><LogOut size={15} /> Logout</button></div></header>
        {notice && <p className="mb-5 border border-[#f6d45a]/40 bg-[#f6d45a]/10 p-3 text-sm text-[#f6d45a]">{notice}</p>}
        {error && <p className="mb-5 border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
        <div className="admin-metric-grid mb-7"><Metric label="Projects" value={projects.length} /><Metric label="Skills" value={skills.length} /><Metric label="Hobbies" value={hobbies.length} /><Metric label="Pengalaman" value={experiences.length} /></div>
        <nav className="admin-tabs mb-7" aria-label="Admin modules">{tabs.map((item, index) => <button type="button" className={`admin-tab ${tab === item.key ? "is-active" : ""}`} onClick={() => setTab(item.key)} key={item.key}><span>0{index + 1}</span>{item.label}</button>)}</nav>
        {tab === "profile" && <ProfilePanel form={profileForm} setForm={setProfileForm} onSubmit={saveProfile} onFile={(event) => handleImagePreview(event, setProfileFile)} />}
        {tab === "projects" && <ProjectsPanel projects={projects} draft={projectDraft} setField={setProjectField} onSubmit={saveProject} onEdit={editProject} onDelete={(id) => void deleteRow("projects", id)} />}
        {tab === "skills" && <SkillsPanel skills={skills} form={skillForm} setForm={setSkillForm} onSubmit={addSkill} onDelete={(row) => void deleteRow("skills", row.id, asString(row.name))} />}
        {tab === "hobbies" && <HobbiesPanel hobbies={hobbies} form={hobbyForm} setForm={setHobbyForm} onSubmit={addHobby} onDelete={(row) => void deleteRow("hobbies", row.id, asString(row.title))} />}
        {tab === "experience" && <ExperiencePanel experiences={experiences} draft={experienceDraft} setField={setExperienceField} onSubmit={saveExperience} onEdit={editExperience} onDelete={(row) => void deleteRow("experiences", row.id)} />}
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: number | string }) { return <div className="admin-metric"><span>{label}</span><strong>{value}</strong></div>; }

function Panel({ title, children }: { title: string; children: ReactNode }) { return <section className="admin-panel p-5 md:p-7"><div className="mb-6 flex items-center justify-between"><h2 className="text-2xl font-bold text-[#f5f5f5]">{title}</h2><span className="admin-kicker">CRUD MODULE</span></div>{children}</section>; }
function ProfilePanel({ form, setForm, onSubmit, onFile }: { form: { name: string; role: string; description: string; about: string; avatar_url: string }; setForm: Dispatch<SetStateAction<{ name: string; role: string; description: string; about: string; avatar_url: string }>>; onSubmit: (event: FormEvent) => void; onFile: (event: ChangeEvent<HTMLInputElement>) => void }) { return <Panel title="Profile"><form className="grid gap-5 md:grid-cols-2" onSubmit={onSubmit}><Field label="Nama" value={form.name} onChange={(value) => setForm((current) => ({ ...current, name: value }))} /><Field label="Role" value={form.role} onChange={(value) => setForm((current) => ({ ...current, role: value }))} /><Field label="Avatar URL" value={form.avatar_url} onChange={(value) => setForm((current) => ({ ...current, avatar_url: value }))} /><label className="admin-field"><span>Upload avatar</span><input type="file" accept="image/*" onChange={onFile} /></label><Field label="Deskripsi singkat" value={form.description} onChange={(value) => setForm((current) => ({ ...current, description: value }))} area /><Field label="Tentang (satu paragraf per baris)" value={form.about} onChange={(value) => setForm((current) => ({ ...current, about: value }))} area /><button className="admin-primary md:col-span-2" type="submit"><Save size={16} /> Simpan Profile</button></form></Panel> }
function ProjectsPanel({ projects, draft, setField, onSubmit, onEdit, onDelete }: { projects: PortfolioProject[]; draft: ProjectDraft; setField: (field: keyof ProjectDraft, value: string | boolean) => void; onSubmit: (event: FormEvent) => void; onEdit: (project: PortfolioProject) => void; onDelete: (id: number) => void }) { return <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"><Panel title={draft.id ? "Edit Project" : "Tambah Project"}><form className="space-y-4" onSubmit={onSubmit}><Field label="Judul" value={draft.title} onChange={(value) => setField("title", value)} /><Field label="Deskripsi" value={draft.description} onChange={(value) => setField("description", value)} area /><Field label="Detail" value={draft.detail} onChange={(value) => setField("detail", value)} area /><Field label="Fitur (pisahkan dengan koma)" value={draft.features} onChange={(value) => setField("features", value)} /><Field label="Teknologi (pisahkan dengan koma)" value={draft.tech} onChange={(value) => setField("tech", value)} /><Field label="Status" value={draft.status} onChange={(value) => setField("status", value)} /><Field label="URL gambar saat ini" value={draft.image_url} onChange={(value) => setField("image_url", value)} /><label className="admin-field"><span>Upload gambar</span><input id="project-image" type="file" accept="image/*" /></label><Field label="Repository" value={draft.repo} onChange={(value) => setField("repo", value)} /><Field label="Demo" value={draft.demo} onChange={(value) => setField("demo", value)} /><label className="flex items-center gap-3 text-sm text-[#a5a39b]"><input type="checkbox" checked={draft.featured} onChange={(event) => setField("featured", event.target.checked)} /> Featured project</label><div className="flex gap-2"><button className="admin-primary" type="submit"><Save size={16} /> Simpan</button>{draft.id && <button className="admin-secondary" type="button" onClick={() => onEdit({ ...draft, features: draft.features.split(","), tech: draft.tech.split(","), image: draft.image_url } as PortfolioProject)}><X size={16} /> Batal</button>}</div></form></Panel><Panel title="Daftar Projects"><div className="space-y-3">{projects.map((project) => <div className="admin-list-row" key={project.id}><div className="min-w-0"><strong>{project.title}</strong><span>{project.tech.join(" · ")}</span></div><div className="flex shrink-0 gap-2"><button type="button" className="admin-icon-button" onClick={() => onEdit(project)} aria-label={`Edit ${project.title}`}><Save size={15} /></button><button type="button" className="admin-icon-button danger" onClick={() => onDelete(project.id)} aria-label={`Hapus ${project.title}`}><Trash2 size={15} /></button></div></div>)}</div></Panel></div> }
function SkillsPanel({ skills, form, setForm, onSubmit, onDelete }: { skills: AdminRow[]; form: { name: string; category: string; level: string; icon: string }; setForm: Dispatch<SetStateAction<{ name: string; category: string; level: string; icon: string }>>; onSubmit: (event: FormEvent) => void; onDelete: (row: AdminRow) => void }) { return <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]"><Panel title="Tambah Skill"><form className="space-y-4" onSubmit={onSubmit}><Field label="Nama" value={form.name} onChange={(value) => setForm((current) => ({ ...current, name: value }))} /><Field label="Kategori" value={form.category} onChange={(value) => setForm((current) => ({ ...current, category: value }))} /><Field label="Level" value={form.level} onChange={(value) => setForm((current) => ({ ...current, level: value }))} /><Field label="Icon URL" value={form.icon} onChange={(value) => setForm((current) => ({ ...current, icon: value }))} /><button className="admin-primary w-full" type="submit"><Plus size={16} /> Tambah Skill</button></form></Panel><Panel title="Kelola Skills"><div className="space-y-3">{skills.map((skill) => <div className="admin-list-row" key={String(skill.id ?? skill.name)}><div><strong>{asString(skill.name)}</strong><span>{asString(skill.category)} · {asString(skill.level)}</span></div><button type="button" className="admin-icon-button danger" onClick={() => onDelete(skill)} aria-label={`Hapus ${asString(skill.name)}`}><Trash2 size={15} /></button></div>)}</div></Panel></div> }
function HobbiesPanel({ hobbies, form, setForm, onSubmit, onDelete }: { hobbies: AdminRow[]; form: { title: string; description: string; image_url: string }; setForm: Dispatch<SetStateAction<{ title: string; description: string; image_url: string }>>; onSubmit: (event: FormEvent) => void; onDelete: (row: AdminRow) => void }) { return <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]"><Panel title="Tambah Hobi"><form className="space-y-4" onSubmit={onSubmit}><Field label="Judul" value={form.title} onChange={(value) => setForm((current) => ({ ...current, title: value }))} /><Field label="Deskripsi" value={form.description} onChange={(value) => setForm((current) => ({ ...current, description: value }))} area /><Field label="Image URL" value={form.image_url} onChange={(value) => setForm((current) => ({ ...current, image_url: value }))} /><label className="admin-field"><span>Upload gambar</span><input id="hobby-image" type="file" accept="image/*" /></label><button className="admin-primary w-full" type="submit"><Plus size={16} /> Tambah Hobi</button></form></Panel><Panel title="Kelola Hobi"><div className="space-y-3">{hobbies.map((hobby) => <div className="admin-list-row" key={String(hobby.id ?? hobby.title)}><div><strong>{asString(hobby.title)}</strong><span>{asString(hobby.description)}</span></div><button type="button" className="admin-icon-button danger" onClick={() => onDelete(hobby)} aria-label={`Hapus ${asString(hobby.title)}`}><Trash2 size={15} /></button></div>)}</div></Panel></div> }
function ExperiencePanel({ experiences, draft, setField, onSubmit, onEdit, onDelete }: { experiences: AdminRow[]; draft: ExperienceDraft; setField: (field: keyof ExperienceDraft, value: string | boolean) => void; onSubmit: (event: FormEvent) => void; onEdit: (row: AdminRow) => void; onDelete: (row: AdminRow) => void }) { return <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"><Panel title={draft.id ? "Edit Pengalaman" : "Tambah Pengalaman"}><form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}><Field label="Posisi" value={draft.position} onChange={(value) => setField("position", value)} /><Field label="Organisasi / Perusahaan" value={draft.organization} onChange={(value) => setField("organization", value)} /><Field label="Lokasi" value={draft.location} onChange={(value) => setField("location", value)} /><Field label="Mulai" value={draft.start_date} onChange={(value) => setField("start_date", value)} /><Field label="Selesai (kosongkan jika masih berlangsung)" value={draft.end_date} onChange={(value) => setField("end_date", value)} /><Field label="Urutan" value={draft.sort_order} onChange={(value) => setField("sort_order", value)} /><Field label="Deskripsi" value={draft.description} onChange={(value) => setField("description", value)} area /><label className="flex items-center gap-3 text-sm text-[#a5a39b] md:col-span-2"><input type="checkbox" checked={draft.published} onChange={(event) => setField("published", event.target.checked)} /> Terbitkan di portfolio</label><div className="flex gap-2 md:col-span-2"><button className="admin-primary" type="submit"><Save size={16} /> Simpan</button>{draft.id && <button className="admin-secondary" type="button" onClick={() => setField("id", undefined as never)}><X size={16} /> Batal</button>}</div></form></Panel><Panel title="Daftar Pengalaman"><div className="space-y-3">{experiences.map((row) => <div className="admin-list-row" key={String(row.id)}><div className="min-w-0"><strong>{asString(row.position)}</strong><span>{asString(row.organization)} · {asString(row.start_date)}{row.end_date ? ` — ${asString(row.end_date)}` : " — Sekarang"}{row.published === false ? " · Draft" : ""}</span></div><div className="flex shrink-0 gap-2"><button type="button" className="admin-icon-button" onClick={() => onEdit(row)} aria-label={`Edit ${asString(row.position)}`}><Save size={15} /></button><button type="button" className="admin-icon-button danger" onClick={() => onDelete(row)} aria-label={`Hapus ${asString(row.position)}`}><Trash2 size={15} /></button></div></div>)}</div></Panel></div> }
function Field({ label, value, onChange, area = false }: { label: string; value: string; onChange: (value: string) => void; area?: boolean }) { return <label className="admin-field"><span>{label}</span>{area ? <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={4} /> : <input value={value} onChange={(event) => onChange(event.target.value)} />}</label> }
