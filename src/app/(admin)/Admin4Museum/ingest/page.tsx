"use client";

export const dynamic = 'force-dynamic';

import Link from "next/link";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Loader2, RefreshCw, ArrowRightLeft, CheckSquare, Star } from "lucide-react";
import { MoveArtworkDialog } from "@/components/admin/MoveArtworkDialog";

export default function Home() {
    const [uploading, setUploading] = useState(false);
    const [results, setResults] = useState<any[]>([]);
    const [artworks, setArtworks] = useState<any[]>([]);
    const [files, setFiles] = useState<FileList | null>(null);
    const [provider, setProvider] = useState<string>('openai');

    // Filters
    const [artists, setArtists] = useState<any[]>([]);
    const [movements, setMovements] = useState<any[]>([]);
    const [selectedArtist, setSelectedArtist] = useState<string>('');
    const [selectedMovement, setSelectedMovement] = useState<string>('');

    // Bulk Mode
    const [isBulkMode, setIsBulkMode] = useState(false);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [moveDialogOpen, setMoveDialogOpen] = useState(false);
    const [idsToMove, setIdsToMove] = useState<string[]>([]);

    useEffect(() => {
        fetchArtworks();
        fetchFilters();
    }, []);

    const fetchFilters = async () => {
        try {
            const [artistsRes, movementsRes] = await Promise.all([
                fetch('/api/artists'),
                fetch('/api/movements')
            ]);
            if (artistsRes.ok) setArtists(await artistsRes.json());
            if (movementsRes.ok) setMovements(await movementsRes.json());
        } catch (e) { console.error("Filter fetch failed", e); }
    };

    const fetchArtworks = async () => {
        try {
            const res = await fetch('/api/artworks');
            if (res.ok) {
                const data = await res.json();
                setArtworks(data);
            }
        } catch (error) {
            console.error("Failed to fetch artworks", error);
        }
    };

    const handleUpload = async (e: React.FormEvent) => {
        // e.preventDefault(); // Not needed since no form
        console.log("Button Clicked!");

        if (!files) {
            console.log("No files selected");
            return;
        }
        console.log("Files found:", files.length, files);

        setUploading(true);
        const formData = new FormData();
        Array.from(files).forEach((file) => {
            formData.append('files', file);
        });
        formData.append('provider', provider);

        try {
            console.log("Sending request to /api/upload...");
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });
            console.log("Response status:", res.status);
            const data = await res.json();
            console.log("Response data:", data);

            setResults(data.results || []);
            fetchArtworks(); // Refresh gallery
        } catch (error) {
            console.error("Upload failed", error);
        } finally {
            setUploading(false);
            setFiles(null);
            // Reset file input manually if needed, or let state handle it
        }
    };

    const filteredArtworks = artworks.filter(art => {
        if (selectedArtist && art.artists?.name !== selectedArtist) return false;
        if (selectedMovement && art.movements?.name !== selectedMovement) return false;
        return true;
    });

    const toggleSelection = (id: string) => {
        const newSet = new Set(selectedIds);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedIds(newSet);
    };

    const handleBulkMove = async (artistId: string, movementId: string) => {
        try {
            const res = await fetch('/api/artworks', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ids: idsToMove,
                    artist_id: artistId,
                    movement_id: movementId
                })
            });
            
            if (!res.ok) throw new Error("Move failed");
            
            // Success
            setMoveDialogOpen(false);
            setIdsToMove([]);
            setSelectedIds(new Set()); // Clear selection
            setIsBulkMode(false); // Exit bulk mode optionally, or keep it. User implied "then the same popup will open" - maybe keep it. Let's keep it but clear selection.
            fetchArtworks(); // Refresh
        } catch (error) {
            console.error(error);
            alert("Failed to move artworks");
        }
    };

    const openMoveDialog = (ids: string[]) => {
        setIdsToMove(ids);
        setMoveDialogOpen(true);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Ingest Artworks</h1>
                    <p className="text-neutral-500">Upload images to automatically extract metadata using AI.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upload Section */}
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Upload</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Select Images</label>
                                <div className="flex items-center justify-center w-full">
                                    <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-neutral-300 border-dashed rounded-lg cursor-pointer bg-neutral-50 dark:hover:bg-bray-800 dark:bg-neutral-700 hover:bg-neutral-100 dark:border-neutral-600 dark:hover:border-neutral-500 dark:hover:bg-neutral-600">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <Upload className="w-8 h-8 mb-4 text-neutral-500 dark:text-neutral-400" />
                                            <p className="text-sm text-neutral-500 dark:text-neutral-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                        </div>
                                        <input 
                                            id="file-upload" 
                                            type="file" 
                                            className="hidden" 
                                            multiple 
                                            accept="image/*"
                                            onChange={(e) => {
                                                console.log("Files selected:", e.target.files?.length);
                                                setFiles(e.target.files);
                                            }}
                                        />
                                    </label>
                                </div>
                                {files && (
                                    <p className="text-sm text-center text-blue-600 font-medium">
                                        {files.length} file(s) selected
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">AI Model</label>
                                <select
                                    value={provider}
                                    onChange={(e) => setProvider(e.target.value)}
                                    className="block w-full p-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-background"
                                >
                                    <option value="openai">OpenAI (GPT-4o Mini)</option>
                                    <option value="anthropic">Anthropic (Claude 3.5 Sonnet)</option>
                                </select>
                            </div>

                            <Button 
                                onClick={handleUpload} 
                                className="w-full" 
                                disabled={uploading || !files}
                            >
                                {uploading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
                                    </>
                                ) : (
                                    'Start Ingestion'
                                )}
                            </Button>
                        </CardContent>
                    </Card>

                    {results.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Recent Results</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {results.map((res, i) => (
                                        <div key={i} className="text-sm border-b border-neutral-100 dark:border-neutral-700 last:border-0 pb-2 last:pb-0">
                                            <p className="font-medium truncate">{res.file}</p>
                                            <p className={`text-xs ${res.status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                                                {res.status === 'success' ? 'Analyzed & Saved' : 'Failed'}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Collection Preview Section */}
                <div className="lg:col-span-2">
                    <div className="flex flex-col space-y-4 mb-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold">Recent Uploads</h2>
                            <Button variant="outline" size="sm" onClick={fetchArtworks}>
                                <RefreshCw className="w-4 h-4 mr-2" /> Refresh
                            </Button>
                        </div>
                        
                        {/* Filters */}
                        <div className="flex gap-4 items-center">
                            <div className="flex items-center space-x-2">
                                <label className="flex items-center space-x-2 cursor-pointer text-sm font-medium">
                                    <input 
                                        type="checkbox" 
                                        checked={isBulkMode} 
                                        onChange={(e) => {
                                            setIsBulkMode(e.target.checked);
                                            if (!e.target.checked) setSelectedIds(new Set());
                                        }}
                                        className="w-4 h-4 rounded border-neutral-300 text-black focus:ring-black" 
                                    />
                                    <span>Bulk Mode</span>
                                </label>
                            </div>

                            {isBulkMode && selectedIds.size > 0 && (
                                <Button size="sm" onClick={() => openMoveDialog(Array.from(selectedIds))}>
                                    <ArrowRightLeft className="w-4 h-4 mr-2" />
                                    Move Selected ({selectedIds.size})
                                </Button>
                            )}

                             <select
                                value={selectedArtist}
                                onChange={(e) => setSelectedArtist(e.target.value)}
                                className="block w-full p-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white"
                            >
                                <option value="">All Artists</option>
                                {artists.map((a: any) => (
                                    <option key={a.id} value={a.name}>{a.name}</option>
                                ))}
                            </select>
                             <select
                                value={selectedMovement}
                                onChange={(e) => setSelectedMovement(e.target.value)}
                                className="block w-full p-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white"
                            >
                                <option value="">All Movements</option>
                                {movements.map((m: any) => (
                                    <option key={m.id} value={m.name}>{m.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {filteredArtworks.length === 0 ? (
                        <div className="text-center py-12 bg-neutral-50 dark:bg-neutral-800 rounded-lg border border-dashed border-neutral-300">
                            <p className="text-neutral-500">No artworks found.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredArtworks.map((art) => (
                                <Card 
                                    key={art.id} 
                                    className={`overflow-hidden bg-white dark:bg-neutral-800 hover:shadow-md transition-shadow relative flex flex-col ${selectedIds.has(art.id) ? 'ring-2 ring-black dark:ring-white' : ''}`}
                                    onClick={() => {
                                        if (isBulkMode) toggleSelection(art.id);
                                    }}
                                >
                                    {isBulkMode && (
                                        <div className="absolute top-2 left-2 z-10">
                                            <input 
                                                type="checkbox" 
                                                checked={selectedIds.has(art.id)} 
                                                onChange={() => {}} // Handled by Card onClick
                                                className="w-5 h-5 rounded border-neutral-300 text-black focus:ring-black shadow-sm"
                                            />
                                        </div>
                                    )}
                                    {/* Thumbnail - Clickable as Edit */}
                                    <Link 
                                        href={`/Admin4Museum/artworks/${art.id}/edit`}
                                        className="aspect-square bg-neutral-100 dark:bg-neutral-900 relative block group"
                                        onClick={(e) => isBulkMode && e.preventDefault()} // Prevent nav in bulk mode? Or allow? User said "thumbnail clickable as edit".
                                    >
                                        {art.image_url ? (
                                            <img
                                                src={art.image_url}
                                                alt={art.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center w-full h-full text-neutral-400">
                                                <span className="text-xs">No Image</span>
                                            </div>
                                        )}
                                        {/* Hover Overlay hint? */}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                        
                                        {/* Featured Indicator */}
                                        {art.featured && (
                                            <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 p-1 rounded-full shadow-sm z-10" title="Featured on Homepage">
                                                <Star className="w-3 h-3 fill-current" />
                                            </div>
                                        )}
                                    </Link>

                                    <div className="p-3 flex flex-col gap-2 flex-1">
                                        <div>
                                            <h3 className="font-medium truncate text-sm" title={art.title}>{art.title}</h3>
                                            <p className="text-xs text-neutral-500 truncate">{art.artists?.name || 'Unknown Artist'}</p>
                                        </div>
                                        
                                        <div className="mt-auto flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-700">
                                            {/* Move Button under thumbnail (in flow) */}
                                            <button 
                                                className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 flex items-center bg-neutral-100 px-2 py-1 rounded hover:bg-neutral-200 transition-colors"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openMoveDialog([art.id]);
                                                }}
                                            >
                                                <ArrowRightLeft className="w-3 h-3 mr-1" /> Move
                                            </button>

                                            <span className="text-xs font-mono text-neutral-400">
                                                {art.year || 'N/A'}
                                            </span>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <MoveArtworkDialog 
                isOpen={moveDialogOpen}
                onClose={() => setMoveDialogOpen(false)}
                onConfirm={handleBulkMove}
                artists={artists}
                movements={movements}
                selectedCount={idsToMove.length}
            />
        </div>
    );
}
