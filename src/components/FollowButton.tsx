"use client";

import { followUser } from "@/utils/actions";
import { useUser } from "@clerk/nextjs";
import { useOptimistic, useState } from "react";
import { socket } from "@/socket";

const FollowButton = ({
  userId,
  isFollowed,
  username,
}: {
  userId: string;
  isFollowed: boolean;
  username: string;
}) => {
  const [state, setState] = useState(isFollowed);
  const { user } = useUser();

  const [optimisticFollow, switchOptimisticFollow] = useOptimistic(
    state,
    (prev) => !prev
  );

  if (!user || user.id === userId) return null;

  const followAction = async () => {
    switchOptimisticFollow("");
    try {
      await followUser(userId);
      setState((prev) => !prev);
      if (!optimisticFollow) {
        socket.emit("sendNotification", {
          receiverUsername: username,
          data: {
            senderUsername: user.username,
            senderDisplayName: user.fullName,
            senderImg: user.imageUrl,
            type: "follow",
            link: `/${user.username}`,
          },
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form action={followAction}>
      <button
        className={`
            py-2 px-4 rounded-full text-[15px] font-bold transition-colors duration-200 border
          ${
            optimisticFollow
              ? "w-28 bg-black text-white border-gray-600 hover:border-red-600 hover:text-red-600 hover:bg-red-600/10 group"
              : "w-28 bg-white text-black border-white hover:bg-gray-200"
          }
        `}
      >
        {optimisticFollow ? (
          <>
            <span className="group-hover:hidden">Following</span>
            <span className="hidden group-hover:inline">Unfollow</span>
          </>
        ) : (
          "Follow"
        )}
      </button>
    </form>
  );
};

export default FollowButton;