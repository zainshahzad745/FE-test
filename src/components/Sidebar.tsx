import Image from "next/image";
import { FiChevronDown } from "react-icons/fi";

const stats = [
  { label: "Profile Visitors", value: 140 },
  { label: "Resume Viewers", value: 20 },
  { label: "My Jobs", value: 88 },
];

export default function Sidebar() {
  return (
    <aside className="w-full lg:w-[280px] flex-shrink-0 space-y-4">
      <div className="bg-white rounded-xl overflow-hidden border border-border-light">
        <div className="relative">
          <div className="h-[100px] overflow-hidden">
            <Image
              src="/cover.jpg"
              alt="Cover"
              width={280}
              height={100}
              sizes="(max-width: 1023px) 100vw, 280px"
              priority
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
            <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden">
              <Image
                src="/avatar.jpg"
                alt="Albert Flores"
                width={80}
                height={80}
                sizes="80px"
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="pt-12 pb-5 px-4 text-center">
          <h2 className="text-[14px] font-semibold text-text-main">
            Albert Flores
          </h2>
          <p className="text-[11px] text-text-secondary mt-1 leading-relaxed">
            Senior Product Designer | UI/UX
            <br />
            Designer | Graphic Designer | Web...
          </p>
          <p className="text-[11px] text-text-muted mt-1">Clinton, Maryland</p>
        </div>
      </div>

      {/* Stats — horizontal on mobile, stacked on desktop */}
      <div className="bg-white rounded-xl border border-border-light">
        <div className="flex lg:flex-col divide-x lg:divide-x-0 lg:divide-y divide-border-light">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex-1 lg:flex-initial flex items-center justify-between px-4 py-3"
            >
              <span className="text-[12px] lg:text-[13px] text-text-main">{stat.label}</span>
              <span className="text-[12px] lg:text-[13px] font-semibold text-primary ml-2 lg:ml-0">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border-light">
        <button className="w-full flex items-center justify-between px-4 py-3">
          <div className="text-left">
            <p className="text-[13px] font-semibold text-text-main">
              My calendar
            </p>
            <p className="text-[11px] text-text-muted">Upcoming Interviews</p>
          </div>
          <FiChevronDown className="w-5 h-5 text-primary" />
        </button>
      </div>
    </aside>
  );
}
