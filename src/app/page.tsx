import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import JobSection from "@/components/JobSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-light">
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
          <Sidebar />

          <div className="flex-1 space-y-6 sm:space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-text-main">
                Find your Dream Job,{" "}
                <span className="text-primary">Albert!</span>
              </h1>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">
                Explore the latest job openings and apply for the best
                opportunities available today!
              </p>
            </div>

            <SearchBar />

            <JobSection
              title="Featured Jobs"
              linkText="See Featured Jobs"
              promoted
              rows={1}
            />

            <JobSection
              title="Recommended Jobs"
              linkText="See Recommended Jobs"
              rows={2}
            />

            <JobSection
              title="Latest Jobs"
              linkText="See Latest Jobs"
              rows={2}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
