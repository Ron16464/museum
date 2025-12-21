
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Trash2, Save, Loader2, RefreshCw, CheckSquare } from "lucide-react";
import Link from "next/link";
import { AdminFeaturedImageControl } from "@/components/admin/AdminFeaturedImageControl";

export default function EditArtworkPage() {
    const params = useParams();
    const router = useRouter();
    const id = params?.id as string;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        artist_name: '',
        movement_name: '',
        year: '',
        description: '',
        provenance: '',
        medium: '',
        dimensions: '',
        location: '',
        seo_title: '',
        seo_description: '',
        image_alt: '',
        // Internal fields for featured image control
        artist_id: '',
        movement_id: '',
        image_url: ''
    });

    const [analyzing, setAnalyzing] = useState(false);
    const [tidying, setTidying] = useState(false);

    useEffect(() => {
        if (!id) return;
        fetch(`/api/artworks/${id}`)
            .then(res => res.json())
            .then(data => {
                setFormData({
                    title: data.title || '',
                    artist_name: data.artists?.name || '',
                    movement_name: data.movements?.name || '',
                    year: data.year || '',
                    description: data.description || '',
                    provenance: data.provenance || '',
                    medium: data.medium || '',
                    dimensions: data.dimensions || '',
                    location: data.location || '',
                    seo_title: data.seo_title || '',
                    seo_description: data.seo_description || '',
                    image_alt: data.image_alt || '',
                    artist_id: data.artist_id || '',
                    movement_id: data.movement_id || '',
                    image_url: data.image_url || ''
                });
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load", err);
                setLoading(false);
            });
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch(`/api/artworks/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (!res.ok) {
                const errData = await res.json();
                console.error("Update failed details:", errData);
                throw new Error(errData.details || "Failed to update");
            }
            const data = await res.json();
            if (data.artists?.slug && data.slug) {
                router.push(`/${data.artists.slug}/${data.slug}`);
            } else {
                router.push('/Admin4Museum/ingest');
            }
            router.refresh();
        } catch (error: any) {
            console.error(error);
            alert(`Failed to save changes: ${error.message || 'Unknown error'}`);
        } finally {
            setSaving(false);
        }
    };

    const handleFillWithAI = async () => {
        setAnalyzing(true);
        try {
            const res = await fetch(`/api/artworks/${id}/analyze`, { method: 'POST' });
            if (!res.ok) throw new Error("Failed to analyze");
            const data = await res.json();
            
            setFormData(prev => ({
                ...prev,
                artist_name: data.artist || prev.artist_name,
                movement_name: data.movement || prev.movement_name,
                year: data.year || prev.year,
                description: data.description || prev.description,
                provenance: data.provenance || prev.provenance,
                medium: data.medium || prev.medium,
                dimensions: data.dimensions || prev.dimensions,
                location: data.location || prev.location,
                seo_title: data.seo_title || prev.seo_title,
                seo_description: data.seo_description || prev.seo_description,
                image_alt: data.image_alt || prev.image_alt
            }));
        } catch (error) {
            console.error(error);
            alert("AI Analysis failed");
        } finally {
            setAnalyzing(false);
        }
    };

    const handleTidyWithAI = async () => {
        setTidying(true);
        try {
            const res = await fetch(`/api/artworks/${id}/tidy`, { 
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ input: formData.title })
            });
            if (!res.ok) throw new Error("Failed to tidy");
            const data = await res.json();
            
            setFormData(prev => ({
                ...prev,
                title: data.title || prev.title,
                artist_name: data.artist || prev.artist_name,
                year: data.year || prev.year,
                location: data.location || prev.location,
                medium: data.medium || prev.medium
            }));
        } catch (error) {
            console.error(error);
            alert("AI Tidy failed");
        } finally {
            setTidying(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this artwork? This cannot be undone.")) return;
        try {
            const res = await fetch(`/api/artworks/${id}`, {
                method: 'DELETE'
            });
            if (!res.ok) throw new Error("Failed to delete");
            router.push('/Admin4Museum/ingest'); // Or generic admin
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Failed to delete");
        }
    };

    if (loading) return <div className="p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 p-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link href="/Admin4Museum/ingest">
                            <Button variant="outline" size="icon"><ArrowLeft className="w-4 h-4" /></Button>
                        </Link>
                        <h1 className="text-2xl font-bold">Edit Artwork</h1>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleFillWithAI} disabled={analyzing}>
                            {analyzing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <RefreshCw className="w-4 h-4 mr-2" />}
                            Fill with AI
                        </Button>
                        <Button variant="outline" onClick={handleTidyWithAI} disabled={tidying}>
                            {tidying ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckSquare className="w-4 h-4 mr-2" />}
                            Tidy with AI
                        </Button>
                        <Button variant="destructive" onClick={handleDelete}>
                            <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </Button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="bg-white dark:bg-neutral-800 p-8 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 space-y-6">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Title</label>
                            <Input
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Year</label>
                            <Input
                                type="number"
                                value={formData.year}
                                onChange={e => setFormData({ ...formData, year: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Artist</label>
                            <Input
                                value={formData.artist_name}
                                onChange={e => setFormData({ ...formData, artist_name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Movement</label>
                            <Input
                                value={formData.movement_name}
                                onChange={e => setFormData({ ...formData, movement_name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Medium</label>
                            <Input
                                value={formData.medium}
                                onChange={e => setFormData({ ...formData, medium: e.target.value })}
                                placeholder="e.g. Oil on canvas"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Dimensions</label>
                            <Input
                                value={formData.dimensions}
                                onChange={e => setFormData({ ...formData, dimensions: e.target.value })}
                                placeholder="e.g. 50 x 70 cm"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Location</label>
                            <Input
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                                placeholder="e.g. Louvre Museum"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                            className="w-full min-h-[150px] p-3 rounded-md border border-neutral-200 dark:border-neutral-700 bg-transparent"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Provenance</label>
                        <textarea
                            className="w-full min-h-[100px] p-3 rounded-md border border-neutral-200 dark:border-neutral-700 bg-transparent"
                            value={formData.provenance}
                            onChange={e => setFormData({ ...formData, provenance: e.target.value })}
                            placeholder="History of ownership..."
                        />
                    </div>

                    <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700 space-y-4">
                        <h3 className="font-semibold">SEO & Metadata</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">SEO Title (max 60)</label>
                                <Input
                                    maxLength={60}
                                    value={formData.seo_title}
                                    onChange={e => setFormData({ ...formData, seo_title: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Image Alt Text</label>
                                <Input
                                    value={formData.image_alt}
                                    onChange={e => setFormData({ ...formData, image_alt: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">SEO Description (max 160)</label>
                            <textarea
                                className="w-full h-24 p-3 rounded-md border border-neutral-200 dark:border-neutral-700 bg-transparent"
                                maxLength={160}
                                value={formData.seo_description}
                                onChange={e => setFormData({ ...formData, seo_description: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <Button type="submit" disabled={saving} className="bg-black text-white hover:bg-neutral-800">
                            {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                            Save Changes
                        </Button>
                    </div>

                </form>

                <AdminFeaturedImageControl 
                    artistId={formData.artist_id}
                    artistName={formData.artist_name}
                    movementId={formData.movement_id}
                    movementName={formData.movement_name}
                    imageUrl={formData.image_url}
                />
            </div>
        </div>
    );
}
