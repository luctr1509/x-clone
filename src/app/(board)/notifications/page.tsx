"use client";

import { useEffect, useState } from "react";
import { socket } from "@/socket";
import Link from "next/link";
import Image from "@/components/Image"; 
import { getNotifications } from "@/utils/actions";

type NotificationType = {
  id: string;
  type: string; // 'LIKE' | 'COMMENT' | 'REPOST' | 'FOLLOW'
  read: boolean;
  createdAt?: Date;
  sender: {
    username: string;
    displayName: string | null;
    img: string | null;
  };
  post?: {
    desc: string | null;
  } | null;
  link?: string; 
};

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
        try {
            const history = await getNotifications();
            setNotifications(history as unknown as NotificationType[]); 
        } catch (err) {
            console.error("Failed to load notifications", err);
        } finally {
            setLoading(false);
        }
    };
    fetchHistory();

    const handleNewNotification = (data: any) => {
        const newNotif: NotificationType = {
            id: crypto.randomUUID(), 
            read: false,
            type: data.type.toUpperCase(), 
            sender: {
                username: data.senderUsername,
                displayName: data.senderDisplayName || data.senderUsername,
                img: data.senderImg,
            },
            post: data.postDesc ? { desc: data.postDesc } : null,
            link: data.link 
        };
        
        setNotifications((prev) => [newNotif, ...prev]);
    };

    socket.on("getNotification", handleNewNotification);

    return () => {
        socket.off("getNotification", handleNewNotification);
    };
  }, []);

  if (loading) return <div className="p-4 flex justify-center">Loading...</div>;

  return (
    <div className="border-r border-borderGray min-h-screen pb-20">
      <div className="sticky top-0 bg-black/80 backdrop-blur-md p-4 border-b border-borderGray z-10">
        <h1 className="text-xl font-bold">Notifications</h1>
      </div>
      
      <div className="flex flex-col">
        {notifications.length === 0 ? (
            <div className="p-4 text-textGray text-center">No notifications yet.</div>
        ) : (
            notifications.map((n) => {
                let icon = "";
                let text = "";
                let href = n.link || "";

                if (!href) {
                     if (n.type === "FOLLOW") href = `/${n.sender.username}`;
                     else href = `/`; 
                }

                switch(n.type) {
                    case "LIKE": 
                        icon = "svg/like.svg";
                        text = "liked your post";
                        break;
                    case "REPOST":
                        icon = "svg/repost.svg";
                        text = "reposted your post";
                        break;
                    case "COMMENT":
                        icon = "svg/comment.svg";
                        text = "replied to your post";
                        break;
                    case "FOLLOW":
                        icon = "icons/profile.svg";
                        text = "followed you";
                        break;
                }

                return (
                    <Link
                        href={href}
                        key={n.id}
                        className={`p-4 border-b border-borderGray hover:bg-white/5 cursor-pointer flex gap-4 ${!n.read ? 'bg-white/5' : ''}`}
                    >
                        {/* ICON INDICATOR */}
                        <div className="min-w-[30px] flex justify-end">
                             {n.type === "LIKE" && <span className="text-iconPink text-2xl"><Image path={icon} alt="like" w={24} h={24} /></span>}
                             {n.type === "REPOST" && <span className="text-iconGreen text-2xl"><Image path={icon} alt="repost" w={24} h={24} /></span>}
                             {n.type === "COMMENT" && <span className="text-iconBlue text-2xl"><Image path={icon} alt="comment" w={24} h={24} /></span>}
                             {n.type === "FOLLOW" && <span className="text-iconBlue text-2xl"><Image path={icon} alt="follow" w={24} h={24} /></span>}
                        </div>

                        <div className="flex items-start gap-6">
                             {/* USER AVATAR */}
                             <div className="w-8 h-8 relative rounded-full overflow-hidden">
                                <Image src={n.sender.img || "general/noAvatar.png"} alt="user" w={32} h={32} tr={true} />
                             </div>
                             
                            <div className="flex flex-col gap-1">
                               <div className="text-[15px]">
                                  <span className="font-bold mr-1">{n.sender.displayName || n.sender.username}</span>
                                  <span className="text-textGray">{text}</span>
                               </div>
  
                               {n.post?.desc && (
                                  <p className="text-textGray text-sm line-clamp-2">
                                      {n.post.desc}
                                  </p>
                               )}
                            </div>
                        </div>
                    </Link>
                );
            })
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;