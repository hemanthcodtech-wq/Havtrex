import { Link } from 'react-router-dom';
import { Briefcase, Search } from 'lucide-react';

export default function MobileActionBar() {
  return (
    <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#DCE4ED] bg-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3 font-nav">
        <Link
          to="/employers#request-talent"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#175CD3] px-4 py-2.5 text-xs font-semibold text-white shadow-xs active:scale-[0.98]"
        >
          <Briefcase className="h-3.5 w-3.5" />
          Hire Talent
        </Link>
        <Link
          to="/jobs"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0B1F35] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F35] active:scale-[0.98]"
        >
          <Search className="h-3.5 w-3.5" />
          Find Jobs
        </Link>
      </div>
    </div>
  );
}
