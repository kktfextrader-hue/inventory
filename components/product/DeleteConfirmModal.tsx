'use client';

import { Loader2, Trash2, AlertTriangle } from 'lucide-react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter, DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface DeleteConfirmModalProps {
  open:        boolean;
  productName: string;
  isDeleting:  boolean;
  onConfirm:   () => void;
  onClose:     () => void;
}

export function DeleteConfirmModal({
  open, productName, isDeleting, onConfirm, onClose,
}: DeleteConfirmModalProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 mx-auto mb-2">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
          <DialogTitle className="text-center">ยืนยันการลบสินค้า</DialogTitle>
          <DialogDescription className="text-center">
            คุณต้องการลบ <span className="font-semibold text-foreground">"{productName}"</span> ใช่หรือไม่?
            <br />
            <span className="text-destructive text-xs mt-1 block">การกระทำนี้ไม่สามารถยกเลิกได้</span>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="gap-2 sm:gap-2">
          <DialogClose asChild>
            <Button variant="outline" className="flex-1" disabled={isDeleting} onClick={onClose}>
              ยกเลิก
            </Button>
          </DialogClose>
          <Button
            variant="destructive"
            className="flex-1"
            disabled={isDeleting}
            onClick={onConfirm}
          >
            {isDeleting
              ? <><Loader2 className="h-4 w-4 animate-spin" /> กำลังลบ...</>
              : <><Trash2 className="h-4 w-4" /> ลบสินค้า</>
            }
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
