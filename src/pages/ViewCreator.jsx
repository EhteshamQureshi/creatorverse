import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../client";

export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("creators")
        .select("*")
        .eq("id", id)
        .single();
      if (!error) setCreator(data);
    })();
  }, [id]);

  if (!creator) return <div style={{padding:24}}>Loading…</div>;

  return (
    <div style={{maxWidth:800, margin:"24px auto", padding:"0 16px"}}>
      <Link to="/">{`← Back`}</Link>
      <h2 style={{marginTop:12}}>{creator.name}</h2>
      {creator.imageURL && (
        <img src={creator.imageURL} alt={creator.name}
             style={{width:"100%", maxWidth:500, borderRadius:12}} />
      )}
      <p style={{marginTop:12}}>{creator.description}</p>
      <p><a href={creator.url} target="_blank" rel="noreferrer">Open channel</a></p>
      <p><Link to={`/edit/${creator.id}`}>Edit</Link></p>
    </div>
  );
}
