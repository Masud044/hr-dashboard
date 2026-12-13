// src/features/setting/pages/statement-upload-four/modals/DeleteBankingRowModal.jsx
import React, { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";

export default function DeleteBankingRowModal({
  target,
  onCancel,
  onConfirm,
  isPending,
}) {
  const [confirmText, setConfirmText] = useState("");

  useEffect(() => {
    setConfirmText("");
  }, [target]);

  const isConfirmed = confirmText.trim().toUpperCase() === "DELETE";

  return (
    <AlertDialog open={!!target} onOpenChange={(open) => !open && onCancel()}>
      <AlertDialogContent className="bg-card border-border rounded-xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-foreground">
            Delete banking entry?
          </AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                This will permanently delete this banking statement row
                {target?.description ? ` ("${target.description}")` : ""}, along
                with any attached invoice files. This action cannot be undone.
              </p>
              <div>
                <label
                  htmlFor="delete-banking-confirm"
                  className="text-xs text-muted-foreground mb-1 block"
                >
                  Type DELETE to confirm
                </label>
                <Input
                  id="delete-banking-confirm"
                  placeholder="DELETE"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  disabled={isPending}
                  autoFocus
                />
              </div>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending} className="border-border">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              onConfirm(target.stagingId);
            }}
            disabled={isPending || !isConfirmed}
            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground focus:ring-destructive disabled:opacity-50 disabled:pointer-events-none"
          >
            {isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
