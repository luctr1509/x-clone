"use client";

import { IKImage } from "imagekitio-next";

interface ImageComponentProps {
  path: string;
  w?: number;
  h?: number;
  tr?: boolean;
  alt: string;
  className?: string;
}

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

if (!urlEndpoint) {
  throw new Error("NEXT_PUBLIC_URL_ENDPOINT is not defined");
}

const Image = ({ path, w, h, tr, alt, className }: ImageComponentProps) => {
  const sizeProps = { width: w, height: h };

  const transformationProps = tr
    ? { transformation: [{ width: w, height: h }] }
    : sizeProps; 

  const lqipProps = { lqip: { active: true, quality: 80 } };

  return (
    <IKImage
      urlEndpoint={urlEndpoint}
      path={path}
      alt={alt}
      className={className}
      {...lqipProps}
      {...transformationProps}
    />
  );
};

export default Image;