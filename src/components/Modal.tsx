import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Size = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";

const sizeClasses: Record<Size, string> = {
  xs: "sm:max-w-xs",
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  '2xl': 'sm:max-w-2xl',
  '3xl': 'sm:max-w-3xl',
  '4xl': 'sm:max-w-4xl',
  '5xl': 'sm:max-w-5xl',
};

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: Size;
  footer?: React.ReactNode;
  defaultFooter?: boolean;
  contentClassName?: string;
  titleClassName?: string;
};

export const ModalComponent = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  footer,
  defaultFooter = false,
  contentClassName,
  titleClassName,
}: ModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()} aria-describedby={undefined}>
      <DialogContent className={`${sizeClasses[size]} flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden`}>
        <DialogHeader>
          {title && <DialogTitle className={titleClassName}>{title}</DialogTitle>}
        </DialogHeader>
        
        <div className={cn("min-h-0 flex-1 overflow-y-auto", contentClassName)}>
          {children}
        </div>
        
        {(footer || defaultFooter) && (
          <DialogFooter className="justify-start sm:justify-end">
            {footer || (
              <>
                <Button variant="outline" onClick={onClose}>
                  Cerrar
                </Button>
              </>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};