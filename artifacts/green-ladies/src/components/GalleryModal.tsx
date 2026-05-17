import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type Props = {
  image: { id: string; title: string; src: string } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function GalleryModal({ image, open, onOpenChange }: Props) {
  if (!image) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0">
        <span className="sr-only">
          <DialogTitle>{image.title}</DialogTitle>
          <DialogDescription>Full screen view of {image.title}</DialogDescription>
        </span>
        <div className="relative w-full rounded-lg overflow-hidden flex items-center justify-center bg-black/50">
          <img
            src={image.src}
            alt={image.title}
            className="w-full max-h-[85vh] object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
