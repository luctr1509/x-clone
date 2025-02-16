import Link from "next/link";
import TrendingTags from "./TrendingTags";
import Recommendations from "./Recommendations";
import Search from "./Search";

const RightBar = () => {
  return (
    <div className="pt-1.5 flex flex-col gap-4 sticky top-0 h-max scroll-smooth">
      <Search />
      <TrendingTags />
      <Recommendations />
      <div className="text-textGray text-xs flex gap-x-2 flex-wrap">
        <Link className="my-1 border-r pr-2 border-textGray" href="/">Terms of Service</Link>
        <Link className="my-1 border-r pr-2 border-textGray" href="/">Privacy Policy</Link>
        <Link className="my-1 border-r pr-2 border-textGray" href="/">Cookie Policy</Link>
        <Link className="my-1 border-r pr-2 border-textGray" href="/">Accessibility</Link>
        <Link className="my-1 border-r pr-2 border-textGray" href="/">Ads Info</Link>
        <Link className="my-1" href="/">More...</Link>
        <span className="my-1">© 2025 L Corp.</span>
      </div>
    </div>
  );
};


export default RightBar;
