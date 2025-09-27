import dynamic from 'next/dynamic';
import Link from 'next/link';
const UploadForm = dynamic(()=>import('../components/UploadForm'), { ssr:false });

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Welcome to DocShare</h2>
      <div className="bg-white p-4 rounded shadow mb-6">
        <UploadForm />
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">Latest Documents</h3>
        <p>Implement listing page later (we will add a server fetch to /api/documents)</p>
      </div>
    </div>
  )
}