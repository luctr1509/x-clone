"use server";

import { auth } from "@clerk/nextjs/server";
import { prisma } from "../prisma";
import { UploadResponse } from "imagekit/dist/libs/interfaces";
import { imagekit } from "@/utils/imagekitProps";
import { z } from "zod";
import { revalidatePath } from "next/cache";

// --- HELPERS ---

export const getNotifications = async () => {
  const { userId } = await auth();
  if (!userId) return [];

  const notifications = await prisma.notification.findMany({
    where: { userId },
    include: {
      sender: {
        select: {
          username: true,
          displayName: true,
          img: true,
        },
      },
      post: {
        select: {
          desc: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  await prisma.notification.updateMany({
    where: { 
      userId,
      read: false
    },
    data: { read: true }
  });

  return notifications;
};


// --- ACTIONS ---

export const likePost = async (postId: number) => {
  const { userId } = await auth();
  if (!userId) return;

  try {
    const existingLike = await prisma.like.findFirst({
      where: { userId, postId },
    });

    if (existingLike) {
      await prisma.like.delete({
        where: { id: existingLike.id },
      });
    } else {
      await prisma.like.create({
        data: { userId, postId },
      });

      const post = await prisma.post.findUnique({
        where: { id: postId },
        select: { userId: true },
      });

      if (post && post.userId !== userId) {
        await prisma.notification.create({
          data: {
            type: "LIKE",
            userId: post.userId, 
            senderId: userId,    
            postId: postId,
            read: false,
          },
        });
      }
    }
  } catch (err) {
    console.error(err);
  }
};

export const rePost = async (postId: number) => {
  const { userId } = await auth();
  if (!userId) return;

  try {
    const existingRePost = await prisma.post.findFirst({
      where: { userId, rePostId: postId },
    });

    if (existingRePost) {
      await prisma.post.delete({
        where: { id: existingRePost.id },
      });
    } else {
      await prisma.post.create({
        data: { userId, rePostId: postId },
      });

      const post = await prisma.post.findUnique({
        where: { id: postId },
        select: { userId: true },
      });

      if (post && post.userId !== userId) {
        await prisma.notification.create({
          data: {
            type: "REPOST",
            userId: post.userId,
            senderId: userId,
            postId: postId,
            read: false,
          },
        });
      }
    }
  } catch (err) {
    console.error(err);
  }
};

export const savePost = async (postId: number) => {
  const { userId } = await auth();
  if (!userId) return;

  try {
    const existingSavedPost = await prisma.savedPosts.findFirst({
      where: { userId, postId },
    });

    if (existingSavedPost) {
      await prisma.savedPosts.delete({
        where: { id: existingSavedPost.id },
      });
    } else {
      await prisma.savedPosts.create({
        data: { userId, postId },
      });
    }
  } catch (err) {
    console.error(err);
  }
};

export const addComment = async (
  prevState: { success: boolean; error: boolean },
  formData: FormData
) => {
  const { userId } = await auth();
  if (!userId) return { success: false, error: true };

  const postId = formData.get("postId");
  const username = formData.get("username");
  const desc = formData.get("desc");

  const Comment = z.object({
    parentPostId: z.number(),
    desc: z.string().max(140),
  });

  const validatedFields = Comment.safeParse({
    parentPostId: Number(postId),
    desc,
  });

  if (!validatedFields.success) {
    return { success: false, error: true };
  }

  try {
    await prisma.post.create({
      data: {
        ...validatedFields.data,
        userId,
      },
    });

    const originalPost = await prisma.post.findUnique({
        where: { id: Number(postId) },
        select: { userId: true }
    });

    if(originalPost && originalPost.userId !== userId) {
        await prisma.notification.create({
            data: {
                type: "COMMENT",
                userId: originalPost.userId,
                senderId: userId,
                postId: Number(postId),
                read: false
            }
        })
    }

    revalidatePath(`/${username}/status/${postId}`);
    return { success: true, error: false };
  } catch (err) {
    console.log(err);
    return { success: false, error: true };
  }
};

export const followUser = async (targetUserId: string) => {
  const { userId } = await auth();
  if (!userId) return;

  try {
    const existingFollow = await prisma.follow.findFirst({
      where: {
        followerId: userId,
        followingId: targetUserId,
      },
    });

    if (existingFollow) {
      await prisma.follow.delete({
        where: { id: existingFollow.id },
      });
    } else {
      await prisma.follow.create({
        data: { followerId: userId, followingId: targetUserId },
      });

      if (userId !== targetUserId) {
        await prisma.notification.create({
            data: {
                type: "FOLLOW",
                userId: targetUserId,
                senderId: userId,
                read: false
            }
        });
      }
    }
  } catch (err) {
    console.error(err);
  }
};

export const addPost = async (
  prevState: { success: boolean; error: boolean },
  formData: FormData
) => {
  const { userId } = await auth();

  if (!userId) return { success: false, error: true };

  const desc = formData.get("desc");
  const file = formData.get("file") as File;
  const isSensitive = formData.get("isSensitive") as string;
  const imgType = formData.get("imgType");

  const uploadFile = async (file: File): Promise<UploadResponse> => {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const transformation = `w-600,${
      imgType === "square" ? "ar-1-1" : imgType === "wide" ? "ar-16-9" : ""
    }`;

    return new Promise((resolve, reject) => {
      imagekit.upload(
        {
          file: buffer,
          fileName: file.name,
          folder: "/posts",
          ...(file.type.includes("image") && {
            transformation: {
              pre: transformation,
            },
          }),
        },
        function (error, result) {
          if (error) reject(error);
          else resolve(result as UploadResponse);
        }
      );
    });
  };

  const Post = z.object({
    desc: z.string().max(140),
    isSensitive: z.boolean().optional(),
  });

  const validatedFields = Post.safeParse({
    desc,
    isSensitive: JSON.parse(isSensitive),
  });

  if (!validatedFields.success) {
    return { success: false, error: true };
  }

  let img = "";
  let imgHeight = 0;
  let video = "";

  if (file.size) {
    const result: UploadResponse = await uploadFile(file);
    if (result.fileType === "image") {
      img = result.filePath;
      imgHeight = result.height;
    } else {
      video = result.filePath;
    }
  }

  try {
    await prisma.post.create({
      data: {
        ...validatedFields.data,
        userId,
        img,
        imgHeight,
        video,
      },
    });
    revalidatePath(`/`);
    return { success: true, error: false };
  } catch (err) {
    console.log(err);
    return { success: false, error: true };
  }
};