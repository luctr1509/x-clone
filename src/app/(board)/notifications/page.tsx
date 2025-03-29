"use client";

import { useEffect, useState } from "react";
import { socket } from "@/socket";
import Link from "next/link";

type NotificationType = {
  id: string;
  senderUsername: string;
  type: "like" | "comment" | "rePost" | "follow";
  link: string;
};

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);

  useEffect(() => {
    // fetch('/api/notifications').then(...) 

    socket.on("getNotification", (data: NotificationType) => {
      setNotifications((prev) => [data, ...prev]); // Add new ones to top
    });

    return () => {
        socket.off("getNotification");
    }
  }, []);

  return (
    <div className="border-r border-borderGray min-h-screen">
      <div className="sticky top-0 bg-black/80 backdrop-blur-md p-4 border-b border-borderGray z-10">
        <h1 className="text-xl font-bold">Notifications</h1>
      </div>
      
      <div className="flex flex-col">
        {notifications.length === 0 ? (
            <div className="p-4 text-textGray">No notifications yet.</div>
        ) : (
            notifications.map((n) => (
            <Link
                href={n.link}
                key={n.id}
                className="p-4 border-b border-borderGray hover:bg-white/5 cursor-pointer flex gap-4"
            >
                <div className="flex flex-col">
                    <span className="font-bold">{n.senderUsername}</span>
                    <span className="text-textGray">
                      {n.type === "like" && "liked your post."}
                      {n.type === "comment" && "commented on your post."}
                      {n.type === "rePost" && "reposted your post."}
                      {n.type === "follow" && "started following you."}
                    </span>
                </div>
            </Link>
            ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;