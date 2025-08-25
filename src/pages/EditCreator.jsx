import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { supabase } from "../client";

export default function EditCreator() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:"", url:"", description:"", imageURL:"" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("creators").select("*").eq("id", id).single();
      if (!error && data) {
        setForm({
          name: data.name ?? "",
          url: data.url ?? "",
          description: data.description ?? "",
          imageURL: data.imageURL ?? ""
        });
      }
      setLoading(false);
    })();
  }, [id]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function handleUpdate(e) {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from("creators").update(form).eq("id", id);
    setSaving(false);
    if (!error) navigate(`/creator/${id}`);
  }

  async function handleDelete() {
    if (!confirm("Delete this creator?")) return;
    setDeleting(true);
    const { error } = await supabase.from("creators").delete().eq("id", id);
    setDeleting(false);
    if (!error) navigate("/");
  }

  if (loading) return <div style={{padding:24}}>Loading…</div>;

  return (
    <div style={{maxWidth:720, margin:"24px auto", padding:"0 16px"}}>
      <Link to="/">{`← Back`}</Link>
      <h2 style={{marginTop:12}}>Edit Creator</h2>
      <form onSubmit={handleUpdate} style={{display:"grid", gap:12}}>
        <input required value={form.name} onChange={set("name")} placeholder="Name" />
        <input required value={form.url} onChange={set("url")} placeholder="URL" />
        <textarea required value={form.description} onChange={set("description")} placeholder="Description" />
        <input value={form.imageURL} onChange={set("imageURL")} placeholder="Image URL (optional)" />
        <div style={{display:"flex", gap:12}}>
          <button type="submit" disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
          <button type="button" onClick={handleDelete} disabled={deleting} style={{background:"#b00020", color:"#fff"}}>
            {deleting ? "Deleting…" : "Delete"}
          </button>
        </div>
      </form>
    </div>
  );
}
