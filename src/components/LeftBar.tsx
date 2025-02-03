import Image from "next/image";
import Link from "next/link";

const menuList = [
  {
    id: 1,
    name: "Home",
    link: "/",
    icon: "home.svg",
  },
  {
    id: 2,
    name: "Explore",
    link: "/",
    icon: "explore.svg",
  },
  {
    id: 3,
    name: "Notifications",
    link: "/",
    icon: "notifications.svg",
  },
  {
    id: 4,
    name: "Messages",
    link: "/",
    icon: "message.svg",
  },
  {
    id: 5,
    name: "Jobs",
    link: "/",
    icon: "job.svg",
  },
  {
    id: 6,
    name: "Bookmarks",
    link: "/",
    icon: "bookmark.svg",
  },
  {
    id: 7,
    name: "Communities",
    link: "/",
    icon: "community.svg",
  },
  {
    id: 8,
    name: "Premium",
    link: "/",
    icon: "logo.svg",
  },
  {
    id: 9,
    name: "Profile",
    link: "/",
    icon: "profile.svg",
  },
  {
    id: 10,
    name: "More",
    link: "/",
    icon: "more.svg",
  },
];

const LeftBar = () => {
  return (
    <div className="h-screen sticky top-0 flex flex-col justify-between pt-2 pb-8 sm:mx-2.5 lg:mx-0 gap-2">
      {/* NAVIGATE SECTION */}
      <div className="flex flex-col gap-2 text-xl/6 items-center xxl:items-start py-1.5">
        {/* LOGO */}
        <Link href="/" className="py-2 px-3 rounded-full hover:bg-[#181818]">
          <Image src="icons/logo.svg" alt="logo" width={26} height={26} />
        </Link>
        {/* MENU */}
        <div className="flex flex-col">
          {menuList.map((item) => (
            <Link
              className="p-3 rounded-full hover:bg-[#181818] flex items-center gap-5"
              href={item.link}
              key={item.id}
            >
              <Image
                src={`icons/${item.icon}`}
                alt={item.name}
                width={26}
                height={26}
              />
              <span className="hidden xxl:inline"> {item.name} </span>
            </Link>
          ))}
        </div>
        {/* BUTTON */}
        <Link href="/" className="bg-white text-black rounded-full flex items-center justify-center min-h-[52px] min-w-[52px]">
          <Image src="icons/post.svg" alt="new_post" width={24} height={24} className="xxl:hidden"/>
          <p className="hidden xxl:flex px-24 text-lg font-[700]">Post</p>
        </Link>
      </div>
      {/* USER SECTION */}
      <div className="flex items-center justify-between xxl:min-w-[259px] p-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 relative rounded-full overflow-hidden">
            <Image src="/general/avatar.jpg" alt="avatar" width={100} height={100} />
          </div>
          <div className="hidden xxl:flex flex-col">
            <span className="font-bold">Yexiu</span>
            <span className="text-sm text-textGray">@yexiu</span>
          </div>
        </div>
        <div className="hidden xxl:block cursor-pointer font-bold">...</div>
      </div>
    </div>
  );
};

export default LeftBar;
