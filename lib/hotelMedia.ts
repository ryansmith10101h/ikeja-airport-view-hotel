import * as THREE from "three";

export const HOTEL_IMAGES = {
  exterior: "/images/hotel/exterior.jpg",
  lobby: "/images/hotel/lobby.webp",
  apartment: "/images/hotel/apartment.jpg",
  airportViewRoom: "/images/hotel/airport-view-room.jpg",
  duluxRoom: "/images/hotel/dulux-room.jpg",
  bedroom: "/images/hotel/bedroom.jpg",
  rooftop: "/images/hotel/rooftop.jpg",
  conference: "/images/hotel/conference.jpg",
  airportView: "/images/hotel/airport-view.jpg",
} as const;

export const HOTEL_IMAGE_FALLBACKS: Record<string, string> = {
  [HOTEL_IMAGES.exterior]:
    "https://ikejaairportviewapartment.com/wp-content/uploads/2023/06/DSC00370-1536x865.jpg",
  [HOTEL_IMAGES.lobby]:
    "https://ikeja-airport-view.lagoshotelsnigeria.com/u/36b5c7bb-82e1-419d-874a-e5927c1ba360.webp",
  [HOTEL_IMAGES.apartment]:
    "https://ikejaairportviewapartment.com/wp-content/uploads/2023/06/DSC00435-1-1024x576.jpg",
  [HOTEL_IMAGES.airportViewRoom]:
    "https://ikejaairportviewapartment.com/wp-content/uploads/2023/06/DSC00240-1024x576.jpg",
  [HOTEL_IMAGES.duluxRoom]:
    "https://ikejaairportviewapartment.com/wp-content/uploads/2023/06/dulux8-1024x576.jpg",
  [HOTEL_IMAGES.bedroom]:
    "https://ikejaairportviewapartment.com/wp-content/uploads/2023/06/DSC00204-1-1536x865.jpg",
  [HOTEL_IMAGES.rooftop]:
    "https://ikejaairportviewapartment.com/wp-content/uploads/2023/06/rooftop-1024x576.jpg",
  [HOTEL_IMAGES.conference]:
    "https://ikejaairportviewapartment.com/wp-content/uploads/2023/06/DSC00298-1024x576.jpg",
  [HOTEL_IMAGES.airportView]:
    "https://www.instagram.com/p/CtRAX1bsDW9/?cnvx=MWNqdDl4dGJteTNxcw%3D%3D",
};

export function getHotelImageFallback(src: string): string {
  return HOTEL_IMAGE_FALLBACKS[src] || src;
}

export function loadHotelTextureWithFallback(
  imagePath: string,
  createFallbackCanvas: () => HTMLCanvasElement | null
): THREE.Texture {
  const fallbackCanvas =
    createFallbackCanvas() ??
    (typeof document !== "undefined"
      ? document.createElement("canvas")
      : (null as unknown as HTMLCanvasElement));

  const texture = new THREE.CanvasTexture(fallbackCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  if (typeof window === "undefined") return texture;

  const fallbackUrl = HOTEL_IMAGE_FALLBACKS[imagePath];
  let triedFallbackUrl = false;

  const applyImageToTexture = (img: HTMLImageElement) => {
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || 1024;
    canvas.height = img.naturalHeight || 576;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      texture.image = canvas;
      texture.needsUpdate = true;
    }
  };

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => applyImageToTexture(img);
  img.onerror = () => {
    if (!triedFallbackUrl && fallbackUrl && fallbackUrl !== imagePath) {
      triedFallbackUrl = true;
      img.src = fallbackUrl;
    }
  };
  img.src = imagePath;

  return texture;
}
