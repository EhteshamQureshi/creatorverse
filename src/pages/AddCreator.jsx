import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../client";

export default function AddCreator() {
  const [form, setForm] = useState({ name:"", url:"", description:"", imageURL:"" });
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from("creators").insert([form]);
    setSaving(false);
    if (!error) navigate("/");
  }

  return (
    <div style={{maxWidth:720, margin:"24px auto", padding:"0 16px"}}>
      <Link to="/">{`← Back`}</Link>
      <h2 style={{marginTop:12}}>Add Creator</h2>
      <form onSubmit={handleSubmit} style={{display:"grid", gap:12}}>
        <input required placeholder="Name" value={form.name} onChange={set("name")} />
        <input required placeholder="URL" value={form.url} onChange={set("url")} />
        <textarea required placeholder="Description" value={form.description} onChange={set("description")} />
        <input placeholder="Image URL (optional)" value={form.imageURL} onChange={set("imageURL")} />
        <button disabled={saving}>{saving ? "Saving…" : "Add"}</button>
      </form>
    </div>
  );
}
