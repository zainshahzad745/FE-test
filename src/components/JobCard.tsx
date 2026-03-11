import { FiMapPin, FiClock } from "react-icons/fi";
import { BsBookmark } from "react-icons/bs";
import Image from "next/image";

interface JobCardProps {
  promoted?: boolean;
}

export default function JobCard({ promoted = false }: JobCardProps) {
  return (
    <div className="bg-white rounded-xl border border-border-light p-4 hover:shadow-md transition-shadow">
      {promoted && (
        <span className="text-[11px] text-text-muted mb-3 block">
          Promoted
        </span>
      )}

      <div className="flex items-start gap-3 mb-3">
        <Image
          src="/teams-icon.png"
          alt="Teams"
          width={32}
          height={32}
          sizes="32px"
          loading="lazy"
          className="flex-shrink-0 rounded-lg"
        />
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold text-text-main leading-tight">
            UI/UX Designer
          </h3>
          <p className="text-[12px] text-text-secondary mt-0.5">Teams</p>
        </div>
      </div>

      <div className="space-y-1 mb-4">
        <div className="flex items-center gap-1.5">
          <FiMapPin className="w-3 h-3 text-text-muted flex-shrink-0" />
          <span className="text-[11px] text-text-secondary">
            Seattle, USA (Remote)
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <FiClock className="w-3 h-3 text-text-muted flex-shrink-0" />
          <span className="text-[11px] text-text-secondary">
            1 day ago |{" "}
            <span className="text-primary font-medium">22 applicants</span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="px-4 py-[7px] text-[12px] font-medium text-white bg-primary rounded-md hover:bg-primary-dark transition-colors">
          Apply Now
        </button>
        <button className="p-1.5 text-text-muted hover:text-primary transition-colors">
          <BsBookmark className="w-[18px] h-[18px]" />
        </button>
      </div>
    </div>
  );
}
