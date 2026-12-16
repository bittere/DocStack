import { Link } from "react-router-dom";

type RepositoryCardProps = {
  id?: string;
  name: string;
  description: string;
  fileCount: number;
};

export default function RepositoryCard({
  id,
  name,
  description,
  fileCount,
}: RepositoryCardProps) {
  const content = (
    <>
      <h2 className="text-2xl font-bold text-black">
        {name}
      </h2>

      <p className="mt-4 text-lg text-slate-500">
        {description}
      </p>

      <span className="mt-5 inline-block rounded-full bg-blue-100 px-4 py-2 text-blue-700">
        {fileCount} {fileCount === 1 ? "file" : "files"}
      </span>
    </>
  );

  const cardClasses =
    "block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm";

  if (!id) {
    return <div className={cardClasses}>{content}</div>;
  }

  return (
    <Link
      to={`/repositories/${id}`}
      className={`${cardClasses} transition hover:border-blue-400 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
    >
      {content}
    </Link>
  );
}
