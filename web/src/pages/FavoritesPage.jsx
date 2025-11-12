import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../auth/AuthProvider';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { motion } from "framer-motion";

export default function FavoritesPage(){
  const { user } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);

  useEffect(()=>{
    async function load(){
      if(!user) return;
      const snaps = await getDocs(collection(db, `users/${user.uid}/favorites`));
      setFavorites(snaps.docs.map(d=>({id:d.id,...d.data()})));
    }
    load();
  },[user]);

  if(!user) return <div>Please sign in to see favorites.</div>;
  if(!favorites.length) return <div>No saved homes.</div>;

  return (
    <div>
      <h2>Saved Homes</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:12}}>
        {favorites.map(f=>(
          <div key={f.id} style={{background:'#fff',padding:8,borderRadius:8}}>
            <img src={f.images?.[0]} style={{width:'100%',height:140,objectFit:'cover',borderRadius:6}} alt="" />
            <div style={{fontWeight:700,marginTop:8}}>{f.price}</div>
            <div style={{color:'#666'}}>{f.address}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
