import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../client";

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("creators")
        .select("*")
        .order("id", { ascending: false });
      if (error) console.error(error);
      setCreators(data || []);
      setLoading(false);
    })();
  }, []);

  return (
    <div style={{maxWidth:800, margin:"24px auto", padding:"0 16px"}}>
      <h1>💫 Creatorverse</h1>
      <p><Link to="/add">➕ Add Creator</Link></p>

      {loading ? <p>Loading…</p> :
        creators.length === 0 ? <p>No creators yet</p> :
        creators.map(c => (
          <div key={c.id} style={{border:"1px solid #333", borderRadius:12, padding:16, marginBottom:12}}>
            <h3>{c.name}</h3>
            <p>{c.description}</p>
            <p><a href={c.url} target="_blank" rel="noreferrer">Visit channel</a></p>
            <p>
              <Link to={`/creator/${c.id}`}>View</Link>{" • "}
              <Link to={`/edit/${c.id}`}>Edit</Link>
            </p>
          </div>
        ))
      }
    </div>
  );
}
