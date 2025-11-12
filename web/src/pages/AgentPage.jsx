import React, { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db, storage } from '../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function AgentPage(){
  const [form,setForm] = useState({address:'',price:'',beds:3,baths:2,sqft:1200});
  const [file,setFile] = useState(null);

  async function handleCreate(e){
    e.preventDefault();
    let imageUrl = '';
    if(file){
      const r = ref(storage, `listings/${Date.now()}_${file.name}`);
      await uploadBytes(r, file);
      imageUrl = await getDownloadURL(r);
    }
    await addDoc(collection(db,'listings'),{...form, images: imageUrl ? [imageUrl] : []});
    alert('Listing created');
  }

  return (
    <div>
      <h2>Agent Dashboard</h2>
      <form onSubmit={handleCreate} style={{display:'grid',gap:8,maxWidth:540}}>
        <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
        <input placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} />
        <input type="number" placeholder="Beds" value={form.beds} onChange={e=>setForm({...form,beds:Number(e.target.value)})} />
        <input type="number" placeholder="Baths" value={form.baths} onChange={e=>setForm({...form,baths:Number(e.target.value)})} />
        <input type="number" placeholder="Sqft" value={form.sqft} onChange={e=>setForm({...form,sqft:Number(e.target.value)})} />
        <input type="file" onChange={e=>setFile(e.target.files[0])} />
        <button type="submit">Create Listing</button>
      </form>
    </div>
  );
}
