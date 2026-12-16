import { useState } from "react";
import { Link } from "react-router-dom";

type WorkshopFile = {
  name: string;
  version: number;
};

const files: WorkshopFile[] = [
  { name: "Event Proposal.txt", version: 2 },
  { name: "Agenda.pdf", version: 1 },
];

export default function WorkshopPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const query = searchTerm.trim().toLowerCase();
  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(query)
  );

  return (
    <main className="min-h-screen bg-slate-50 px-8 py-10">
      <Link
        to="/"
        className="mb-6 inline-block text-blue-600 hover:underline"
      >
        ← Back to repositories
      </Link>

      <h1 className="mb-6 text-4xl font-bold text-slate-900">Workshop</h1>

      <input
        type="text"
        placeholder="Search files..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="mb-8 w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
      />

      {filteredFiles.length > 0 ? (
        <ul className="max-w-2xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
          {filteredFiles.map((file) => (
            <li
              key={file.name}
              className="flex items-center justify-between px-6 py-4"
            >
              <span className="text-lg text-slate-900">{file.name}</span>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                v{file.version}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-lg text-slate-500">No files found</p>
      )}
    </main>
  );
}
