"use client";

import Image from "@/components/Image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const PostModal = () => {
  const router = useRouter();

  const closeModal = () => {
    router.back();
  };

  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <div className="fixed w-screen h-screen top-0 left-0 z-20 bg-[#2a3139a6] flex justify-center">
      <div className="p-3 rounded-xl bg-black w-[600px] h-max mt-12 ">
        {/* TOP */}
        <div className="flex items-center justify-between">
          <div className="cursor-pointer rounded-full w-9 h-9 flex items-center justify-center hover:bg-textGray/20" onClick={closeModal}>
            <svg width={20} viewBox="0 0 24 24">
              <path
                fill="#ffffff"
                d="M10.59 12L4.54 5.96l1.42-1.42L12 10.59l6.04-6.05 1.42 1.42L13.41 12l6.05 6.04-1.42 1.42L12 13.41l-6.04 6.05-1.42-1.42L10.59 12z"
              />
            </svg>
          </div>
          <div className="text-iconBlue font-bold mr-4">Drafts</div>
        </div>
        {/* CENTER */}
        <div className="py-6 flex gap-4 px-2">
          <div className="relative w-10 h-10 rounded-full overflow-hidden">
            <Image
              path="general/avatar.jpg"
              alt="Yexiu"
              w={100}
              h={100}
              tr={true}
            />
          </div>
          <textarea
            className="flex-1 bg-transparent outline-none text-lg mt-1 resize-none"
            rows={4}
            placeholder="What's happening?"
          />
        </div>
        {/* BOTTOM */}
        <div className="flex items-center justify-between gap-4 flex-wrap border-t border-borderGray pt-3 px-2">
          <div className="flex gap-4 flex-wrap">
            <Image
              path="icons/image.svg"
              alt=""
              w={20}
              h={20}
              className="cursor-pointer"
            />
            <Image
              path="icons/gif.svg"
              alt=""
              w={20}
              h={20}
              className="cursor-pointer"
            />
            <Image
              path="icons/poll.svg"
              alt=""
              w={20}
              h={20}
              className="cursor-pointer"
            />
            <Image
              path="icons/emoji.svg"
              alt=""
              w={20}
              h={20}
              className="cursor-pointer"
            />
            <Image
              path="icons/schedule.svg"
              alt=""
              w={20}
              h={20}
              className="cursor-pointer"
            />
            <Image
              path="icons/location.svg"
              alt=""
              w={20}
              h={20}
              className="cursor-pointer"
            />
          </div>
          <button className="py-2 px-5 text-black bg-white rounded-full font-bold">
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
