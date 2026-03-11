import Link from "next/link";
import JobCard from "./JobCard";

interface JobSectionProps {
  title: string;
  linkText: string;
  promoted?: boolean;
  rows?: number;
}

export default function JobSection({
  title,
  linkText,
  promoted = false,
  rows = 1,
}: JobSectionProps) {
  const totalCards = 5 * rows;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <h2 className="text-base sm:text-lg font-bold text-text-main">{title}</h2>
        <Link
          href="#"
          className="text-xs sm:text-sm font-medium text-primary hover:underline"
        >
          {linkText}
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {Array.from({ length: totalCards }).map((_, i) => (
          <JobCard key={i} promoted={promoted} />
        ))}
      </div>
    </section>
  );
}
