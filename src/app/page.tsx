import Feed from "@/components/Feed";
import Image from "@/components/Image";
import Share from "@/components/Share";
import Link from "next/link";

const Homepage = () => {
  return (
   <div>
      <div className="flex justify-around text-textGray font-bold border-b-[1px] border-borderGray text-center ">
        <Link className="flex-1 flex justify-center  hover:bg-[#181818]" href="/">
          <div className="w-fit flex flex-col">
            <span className="flex-1 flex items-center justify-center text-white">
              For you
            </span>
            <div className="h-[4px] bg-iconBlue rounded-full" />
          </div>
        </Link>
        <Link className="flex-1 py-3.5 hover:bg-[#181818]" href="/">
          Following
        </Link>
      </div>
      <Share/>
      <Feed/>
   </div>
  );
};

export default Homepage;
