"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

type Props = {
  src: string;
  alt: string;
  thumbMaxHeight?: number;
  thumbWidth?: string;
  thumbClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export function ImageLightbox({
  src,
  alt,
  thumbMaxHeight = 280,
  thumbWidth = "100%",
  thumbClassName = "",
  sizes = "(max-width: 768px) 80vw, 320px",
  priority,
}: Props) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`Ampliar: ${alt}`}
        className={`group relative block overflow-hidden cursor-zoom-in rounded-2xl focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${thumbClassName}`}
        style={{ height: thumbMaxHeight, width: thumbWidth }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />
        <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none backdrop-blur-sm">
          Ampliar
        </span>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-black/85 backdrop-blur-sm"
        className="image-lightbox-content max-w-[95vw] w-auto sm:max-w-[95vw] bg-transparent border-0 shadow-none ring-0 p-0 gap-0"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <DialogPrimitive.Close
          aria-label="Cerrar"
          className="fixed top-4 right-4 z-[60] w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl leading-none backdrop-blur-md border border-white/20 transition-colors flex items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
        >
          ×
        </DialogPrimitive.Close>
        <div className="relative w-[95vw] h-[90vh]">
          <Image src={src} alt={alt} fill sizes="100vw" quality={95} className="object-contain" priority />
        </div>
      </DialogContent>
    </Dialog>
  );
}