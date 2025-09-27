'use client';
import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useUser } from '@clerk/nextjs';

export default function UploadForm() {
  const { user } = useUser();
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [docType, setDocType] = useState('Notes');

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return alert('Choose a file');
    if (!user) return alert('Sign in first');

    const filePath = `${user.id}/${Date.now()}_${file.name}`;
    // upload to supabase storage
    const { data, error } = await supabase.storage.from('documents').upload(filePath, file, { cacheControl: '3600', upsert: false });
    if (error) return alert('Upload failed: ' + error.message);

    // insert metadata using Supabase client (note: this uses anon key; for final production use server-side function)
    const insertRes = await supabase.from('documents').insert([{
      owner_clerk_id: user.id,
      title,
      filename: file.name,
      storage_path: data.path,
      file_type: file.type,
      file_size: file.size,
      doc_type: docType,
      status: 'pending'
    }]);
    if (insertRes.error) return alert('Save metadata failed: ' + insertRes.error.message);

    alert('Uploaded & metadata saved — pending approval');
    setFile(null);
    setTitle('');
  }

  return (
    <form onSubmit={handleUpload} className="space-y-4">
      <input type="text" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} className="border p-2 w-full" />
      <select value={docType} onChange={(e)=>setDocType(e.target.value)} className="border p-2">
        <option>Notes</option><option>Mid1</option><option>Mid2</option><option>Lab</option><option>Assignment</option><option>Semester</option>
      </select>
      <input type="file" onChange={(e)=> setFile(e.target.files[0])} />
      <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white">Upload</button>
    </form>
  );
}