"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface MoveArtworkDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (artistId: string, movementId: string) => Promise<void>;
  artists: any[];
  movements: any[];
  selectedCount: number;
}

export function MoveArtworkDialog({ isOpen, onClose, onConfirm, artists, movements, selectedCount }: MoveArtworkDialogProps) {
  const [targetArtistId, setTargetArtistId] = useState("");
  const [targetMovementId, setTargetMovementId] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    if (!targetArtistId && !targetMovementId) return; // Nothing to change
    
    setLoading(true);
    await onConfirm(targetArtistId, targetMovementId);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-neutral-800 p-6 rounded-lg w-full max-w-md shadow-lg border border-neutral-200 dark:border-neutral-700">
        <h2 className="text-xl font-bold mb-4">Move Artworks</h2>
        <p className="text-sm text-neutral-500 mb-6">
          You are about to move <span className="font-semibold text-black dark:text-white">{selectedCount}</span> artwork{selectedCount !== 1 ? 's' : ''}. 
          Select the new Artist or Movement below. Leave blank if you don't want to change that field.
        </p>

        <div className="space-y-4 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">New Artist</label>
            <select
              className="w-full p-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700"
              value={targetArtistId}
              onChange={(e) => setTargetArtistId(e.target.value)}
            >
              <option value="">(No Change)</option>
              {artists.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">New Movement</label>
            <select
              className="w-full p-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700"
              value={targetMovementId}
              onChange={(e) => setTargetMovementId(e.target.value)}
            >
              <option value="">(No Change)</option>
              {movements.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleConfirm} disabled={loading || (!targetArtistId && !targetMovementId)}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Move Artworks
          </Button>
        </div>
      </div>
    </div>
  );
}
