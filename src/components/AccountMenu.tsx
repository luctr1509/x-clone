"use client";

import { useClerk, useUser } from "@clerk/nextjs";
import { useState } from "react";
import Image from "./Image";

const AccountMenu = () => {
  const [open, setOpen] = useState(false);
  const { signOut } = useClerk();
  const { user } = useUser();

  return (
    <div
      onClick={() => setOpen((prev) => !prev)}
      className="flex items-center justify-between xxl:min-w-[259px] p-3 cursor-pointer hover:bg-[#181818] transition-colors rounded-full relative"
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 relative rounded-full overflow-hidden">
          <Image
            src={user?.imageUrl || "general/noAvatar.png"}
            alt="avatar"
            w={100}
            h={100}
            tr={true}
          />
        </div>
        <div className="hidden xxl:flex flex-col">
          <span className="font-bold leading-tight">{user?.fullName}</span>
          <span className="text-sm text-textGray">@{user?.username}</span>
        </div>
      </div>
      <div className="hidden xxl:block cursor-pointer tracking-wide font-bold">
        •••
      </div>

      {/* POPUP MENU */}
      {open && (
        <div
          className="absolute bottom-[calc(100%+12px)] left-0 xxl:left-1/2 xxl:-translate-x-1/2 w-max min-w-[260px] bg-black rounded-2xl flex flex-col overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.2)] py-3 z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="px-4 py-3 text-left hover:bg-[#181818] transition-colors font-bold text-[15px] text-white"
            onClick={() => console.log("Add account")}
          >
            Add an existing account
          </button>
          <button
            className="px-4 py-3 text-left hover:bg-[#181818] transition-colors font-bold text-[15px] text-white"
            onClick={() => signOut()}
          >
            Log out @{user?.username}
          </button>
        </div>
      )}
    </div>
  );
};

export default AccountMenu;