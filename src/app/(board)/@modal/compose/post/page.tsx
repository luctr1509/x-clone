"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { addPost } from "@/utils/actions"; 
import Image from "@/components/Image"; 
import NextImage from "next/image"; 
import ImageEditor from "@/components/ImageEditor"; 

const PostModal = () => {
  const router = useRouter();
  const { user } = useUser(); 

  const [media, setMedia] = useState<File | null>(null);
  const [desc, setDesc] = useState("");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [settings, setSettings] = useState<{
    type: "original" | "wide" | "square";
    sensitive: boolean;
  }>({
    type: "original",
    sensitive: false,
  });

  const [state, formAction, isPending] = useActionState(addPost, {
    success: false,
    error: false,
  });

  const formRef = useRef<HTMLFormElement | null>(null);

  const closeModal = () => {
    router.back();
  };

  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  useEffect(() => {
    if (state.success) {
      setMedia(null);
      setSettings({ type: "original", sensitive: false });
      closeModal(); 
    }
  }, [state]);

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setMedia(e.target.files[0]);
    }
  };

  const previewURL = media ? URL.createObjectURL(media) : null;

  const isButtonDisabled = isPending || (!media && !desc.trim());

  return (
    <div className="fixed w-screen h-screen top-0 left-0 z-50 bg-[#2a3139a6] flex justify-center items-start pt-12">
      <div className="absolute inset-0" onClick={closeModal}></div>

      <div className="relative p-4 rounded-xl bg-black w-[600px] max-h-[90vh] overflow-y-auto z-10">
        <form ref={formRef} action={formAction}>
          {/* TOP */}
          <div className="flex items-center justify-between mb-4">
            <div
              className="cursor-pointer rounded-full w-9 h-9 flex items-center justify-center hover:bg-white/10 transition-colors"
              onClick={closeModal}
            >
              <svg width={20} viewBox="0 0 24 24">
                <path
                  fill="#ffffff"
                  d="M10.59 12L4.54 5.96l1.42-1.42L12 10.59l6.04-6.05 1.42 1.42L13.41 12l6.05 6.04-1.42 1.42L12 13.41l-6.04 6.05-1.42-1.42L10.59 12z"
                />
              </svg>
            </div>
            <div className="text-iconBlue font-bold mr-4 cursor-pointer">
              Drafts
            </div>
          </div>

          {/* CENTER: Input & Preview */}
          <div className="flex gap-4">
            <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src={user?.imageUrl}
                alt={user?.username || "Avatar"}
                w={100}
                h={100}
                tr={true}
              />
            </div>

            <div className="flex-1 flex flex-col gap-4">
              <input
                type="text"
                name="imgType"
                value={settings.type}
                hidden
                readOnly
              />
              <input
                type="text"
                name="isSensitive"
                value={settings.sensitive ? "true" : "false"}
                hidden
                readOnly
              />

              <textarea
                name="desc"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full bg-transparent outline-none text-xl placeholder:text-textGray resize-none min-h-[100px]"
                rows={4}
                placeholder="What is happening?!"
              />

              {media?.type.includes("image") && previewURL && (
                <div className="relative rounded-xl overflow-hidden border border-borderGray/20">
                  <NextImage
                    src={previewURL}
                    alt="preview"
                    width={600}
                    height={600}
                    className={`w-full ${
                      settings.type === "original"
                        ? "h-full object-contain"
                        : settings.type === "square"
                        ? "aspect-square object-cover"
                        : "aspect-video object-cover"
                    }`}
                  />
                  <div
                    className="absolute top-2 left-2 bg-black/70 hover:bg-black/90 text-white py-1 px-4 rounded-full font-bold text-sm cursor-pointer transition-colors"
                    onClick={() => setIsEditorOpen(true)}
                  >
                    Edit
                  </div>
                  <div
                    className="absolute top-2 right-2 bg-black/70 hover:bg-black/90 text-white h-8 w-8 flex items-center justify-center rounded-full cursor-pointer font-bold text-sm transition-colors"
                    onClick={() => setMedia(null)}
                  >
                    X
                  </div>
                </div>
              )}

              {media?.type.includes("video") && previewURL && (
                <div className="relative rounded-xl overflow-hidden">
                  <video src={previewURL} controls className="w-full" />
                  <div
                    className="absolute top-2 right-2 bg-black/70 text-white h-8 w-8 flex items-center justify-center rounded-full cursor-pointer font-bold text-sm"
                    onClick={() => setMedia(null)}
                  >
                    X
                  </div>
                </div>
              )}
              
              {isEditorOpen && previewURL && (
                <ImageEditor
                    onClose={() => setIsEditorOpen(false)}
                    previewURL={previewURL}
                    settings={settings}
                    setSettings={setSettings}
                />
               )}
            </div>
          </div>

          {/* BOTTOM: Actions & Submit */}
          <div className="flex items-center justify-between gap-4 flex-wrap border-t border-borderGray pt-4 mt-4">
            <div className="flex gap-4 text-iconBlue">
              <input
                type="file"
                name="file"
                onChange={handleMediaChange}
                className="hidden"
                id="modalFile"
                accept="image/*,video/*"
              />
              <label htmlFor="modalFile" className="cursor-pointer p-2 hover:bg-iconBlue/10 rounded-full transition-colors">
                <Image
                  path="icons/image.svg"
                  alt=""
                  w={20}
                  h={20}
                />
              </label>
              <div className="cursor-pointer p-2 hover:bg-iconBlue/10 rounded-full transition-colors">
                <Image path="icons/gif.svg" alt="" w={20} h={20} />
              </div>
              <div className="cursor-pointer p-2 hover:bg-iconBlue/10 rounded-full transition-colors">
                 <Image path="icons/poll.svg" alt="" w={20} h={20} />
              </div>
              <div className="cursor-pointer p-2 hover:bg-iconBlue/10 rounded-full transition-colors">
                <Image path="icons/emoji.svg" alt="" w={20} h={20} />
              </div>
              <div className="cursor-pointer p-2 hover:bg-iconBlue/10 rounded-full transition-colors">
                <Image path="icons/schedule.svg" alt="" w={20} h={20} />
              </div>
              <div className="cursor-pointer p-2 hover:bg-iconBlue/10 rounded-full transition-colors">
                <Image path="icons/location.svg" alt="" w={20} h={20} />
              </div>
            </div>

            <button
              disabled={isButtonDisabled}
              className="bg-white hover:bg-gray-200 text-black font-bold rounded-full py-2 px-5 disabled:opacity-50 transition-colors"
            >
              {isPending ? "Posting..." : "Post"}
            </button>
            
            {state.error && (
                <div className="w-full text-red-500 text-sm mt-2">
                    Something went wrong, please try again.
                </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostModal;