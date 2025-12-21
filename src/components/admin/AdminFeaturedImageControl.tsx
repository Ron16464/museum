"use client";

import { useState } from "react";
import { Check, Loader2, Image as ImageIcon } from "lucide-react";

interface AdminFeaturedImageControlProps {
    artistId: string;
    artistName: string;
    movementId: string;
    movementName: string;
    imageUrl: string;
}

export function AdminFeaturedImageControl({ artistId, artistName, movementId, movementName, imageUrl }: AdminFeaturedImageControlProps) {
    const [loadingArtist, setLoadingArtist] = useState(false);
    const [loadingMovement, setLoadingMovement] = useState(false);
    const [successArtist, setSuccessArtist] = useState(false);
    const [successMovement, setSuccessMovement] = useState(false);

    const setFeatured = async (type: 'artist' | 'movement') => {
        const setLoading = type === 'artist' ? setLoadingArtist : setLoadingMovement;
        const setSuccess = type === 'artist' ? setSuccessArtist : setSuccessMovement;
        const id = type === 'artist' ? artistId : movementId;

        setLoading(true);
        try {
            const res = await fetch('/api/set-featured-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type, id, imageUrl })
            });
            
            if (res.ok) {
                setSuccess(true);
                setTimeout(() => setSuccess(false), 3000); // Reset success check after 3s
            } else {
                alert("Failed to update image");
            }
        } catch (e) {
            console.error(e);
            alert("Error updating image");
        } finally {
            setLoading(false);
        }
    };

    if (!imageUrl) return null;

    return (
        <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-700">
            <h4 className="text-sm font-medium text-neutral-500 mb-3 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Set as Featured Image
            </h4>
            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    onClick={() => setFeatured('artist')}
                    disabled={loadingArtist || successArtist}
                    className={`flex-1 flex items-center justify-center px-4 py-2 border rounded-md text-sm transition-colors ${
                        successArtist 
                            ? "bg-green-50 border-green-200 text-green-700" 
                            : "bg-white border-neutral-200 hover:bg-neutral-50 text-neutral-700"
                    }`}
                >
                    {loadingArtist ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : successArtist ? <Check className="w-4 h-4 mr-2" /> : null}
                     {artistName}'s Cover
                </button>
                <button
                    onClick={() => setFeatured('movement')}
                    disabled={loadingMovement || successMovement}
                    className={`flex-1 flex items-center justify-center px-4 py-2 border rounded-md text-sm transition-colors ${
                        successMovement 
                            ? "bg-green-50 border-green-200 text-green-700" 
                            : "bg-white border-neutral-200 hover:bg-neutral-50 text-neutral-700"
                    }`}
                >
                    {loadingMovement ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : successMovement ? <Check className="w-4 h-4 mr-2" /> : null}
                     {movementName}'s Cover
                </button>
            </div>
        </div>
    );
}
