import { FiSearch, FiChevronDown } from "react-icons/fi";

const similarTags = ["Frontend", "Backend", "Graphic Designer"];

export default function SearchBar() {
  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Job Title, Company, or Keywords"
            className="w-full px-4 py-[10px] text-[13px] border border-border-light rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-text-muted"
          />
        </div>

        <div className="flex gap-2 sm:gap-3">
          <button className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-[10px] text-[13px] text-text-secondary border border-border-light rounded-lg bg-white hover:border-gray-300 transition-colors whitespace-nowrap">
            Select Location
            <FiChevronDown className="w-4 h-4" />
          </button>

          <button className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-[10px] text-[13px] text-text-secondary border border-border-light rounded-lg bg-white hover:border-gray-300 transition-colors whitespace-nowrap">
            Job Type
            <FiChevronDown className="w-4 h-4" />
          </button>
        </div>

        <button className="flex items-center justify-center gap-2 px-6 py-[10px] text-[13px] font-semibold text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors">
          <FiSearch className="w-4 h-4" />
          Search
        </button>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[13px] text-text-secondary">Similar:</span>
        {similarTags.map((tag) => (
          <button
            key={tag}
            className="px-3 py-1.5 text-[12px] font-medium text-text-main border border-border-light rounded-md hover:bg-gray-50 transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
