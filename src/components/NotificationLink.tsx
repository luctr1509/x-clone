"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "@/components/Image"; // Adjust path to your Image component
import { socket } from "@/socket";

type NotificationLinkProps = {
  icon: string;
  name: string;
  link: string;
};

const NotificationLink = ({ icon, name, link }: NotificationLinkProps) => {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const handleNotification = () => {
      setUnreadCount((prev) => prev + 1);
    };

    socket.on("getNotification", handleNotification);

    return () => {
      socket.off("getNotification", handleNotification);
    };
  }, []);

  return (
    <Link
      href={link}
      className="p-3 rounded-full hover:bg-[#181818] flex items-center gap-5 w-fit xxl:pr-6 group"
      onClick={() => setUnreadCount(0)}
    >
      <div className="relative">
        <Image path={`icons/${icon}`} alt={name} w={26} h={26} />
        
        {/* The Badge */}
        {unreadCount > 0 && (
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-iconBlue text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </div>
        )}
      </div>
      <span className="hidden xxl:inline">{name}</span>
    </Link>
  );
};

export default NotificationLink;