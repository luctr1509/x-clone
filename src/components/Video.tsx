"use client";
import { IKVideo } from "imagekitio-next";

interface VideoComponentProps {
  path: string;
  className?: string;
};

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

if (!urlEndpoint) {
  throw new Error("NEXT_PUBLIC_URL_ENDPOINT is not defined");
}

const Video = ({ path, className }: VideoComponentProps) => {
  return (
    <IKVideo
      urlEndpoint={urlEndpoint}
      path={path}
      className={className}
      controls
      transformation={[
        { width: "1920", height: "1080", quality: 90 },
        { raw: "l-text,i-LamaDev,fs-100,co-white,l-end" },
      ]}
    />
  );
};

export default Video;