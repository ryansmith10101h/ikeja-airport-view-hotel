"use client";

import React, { useEffect, useState } from "react";
import Image, { ImageProps } from "next/image";
import { getHotelImageFallback } from "@/lib/hotelMedia";

interface HotelImageProps extends Omit<ImageProps, "src"> {
  src: string;
  fallbackSrc?: string;
}

export default function HotelImage({
  src,
  fallbackSrc,
  alt,
  ...props
}: HotelImageProps) {
  const resolvedFallback = fallbackSrc || getHotelImageFallback(src);
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      unoptimized
      onError={() => {
        if (imgSrc !== resolvedFallback) {
          setImgSrc(resolvedFallback);
        }
      }}
    />
  );
}
