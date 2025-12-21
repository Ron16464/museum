"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, ArrowLeft, Loader2, RefreshCw } from "lucide-react";
import Link from "next/link";
import { slugify } from "@/lib/utils";


export default function EditArtistPage() {
    const params = useParams();
    const router = useRouter();
    const id = params?.id as string;
    const isNew = !id; // This component handles both new and edit if mounted distinct

    const [loading, setLoading] = useState(!isNew); // Loading only if edit
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        bio: '',
        birth_year: '',
        death_year: '',
        image_url: '',
        seo_title: '',
        seo_description: ''
    });

    useEffect(() => {
        if (!id) return;
        fetch(`/api/artists/${id}`)
            .then(res => res.json())
            .then(data => {
                setFormData({
                    name: data.name || '',
                    slug: data.slug || '',
                    bio: data.bio || '',
                    birth_year: data.birth_year || '',
                    death_year: data.death_year || '',
                    image_url: data.image_url || '',
                    seo_title: data.seo_title || '',
                    seo_description: data.seo_description || ''
                });
                setLoading(false);
            })
            .catch(console.error);
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const url = isNew ? '/api/artists' : `/api/artists/${id}`;
            const method = isNew ? 'POST' : 'PATCH';
            
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            
            if (!res.ok) throw new Error("Failed to save");
            router.push('/Admin4Museum/artists');
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Failed to save");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Link href="/Admin4Museum/artists"><Button variant="outline" size="icon"><ArrowLeft className="w-4 h-4" /></Button></Link>
                <h1 className="text-2xl font-bold">{isNew ? 'New Artist' : 'Edit Artist'}</h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-white dark:bg-neutral-800 p-8 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Name</label>
                        <Input 
                            value={formData.name} 
                            onChange={e => {
                                const newName = e.target.value;
                                // Auto-slugify if new or slug is empty/matching
                                const shouldUpdateSlug = isNew || !formData.slug || formData.slug === slugify(formData.name);
                                setFormData(prev => ({
                                    ...prev, 
                                    name: newName,
                                    slug: shouldUpdateSlug ? slugify(newName) : prev.slug
                                }));
                            }} 
                            required 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Slug</label>
                        <div className="flex gap-2">
                            <Input 
                                value={formData.slug} 
                                onChange={e => setFormData({...formData, slug: slugify(e.target.value)})} 
                                placeholder="seo-friendly-url" 
                                required 
                            />
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => setFormData(prev => ({ ...prev, slug: slugify(prev.name) }))}
                                title="Regenerate from Name"
                            >
                                <RefreshCw className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Birth Year</label>
                        <Input type="number" value={formData.birth_year} onChange={e => setFormData({...formData, birth_year: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Death Year</label>
                        <Input type="number" value={formData.death_year} onChange={e => setFormData({...formData, death_year: e.target.value})} />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Artist Image URL (Optional)</label>
                    <Input value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})} placeholder="https://..." />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Bio</label>
                    <textarea 
                        className="w-full h-32 p-3 rounded-md border border-neutral-200 dark:border-neutral-700 bg-transparent"
                        value={formData.bio}
                        onChange={e => setFormData({...formData, bio: e.target.value})}
                    />
                </div>

                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700 space-y-4">
                    <h3 className="font-semibold">SEO</h3>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">SEO Title</label>
                        <Input value={formData.seo_title} onChange={e => setFormData({...formData, seo_title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">SEO Description</label>
                        <textarea 
                             className="w-full h-20 p-3 rounded-md border border-neutral-200 dark:border-neutral-700 bg-transparent"
                            value={formData.seo_description}
                            onChange={e => setFormData({...formData, seo_description: e.target.value})}
                        />
                    </div>
                </div>

                <div className="pt-4 flex justify-between items-center">
                    <Button 
                        type="button" 
                        variant="secondary"
                        onClick={async () => {
                            if (!formData.name) {
                                alert("Please enter a name first");
                                return;
                            }
                            setSaving(true);
                            try {
                                const res = await fetch('/api/ai/generate-info', {
                                    method: 'POST',
                                    body: JSON.stringify({ subject: formData.name, type: 'artist' })
                                });
                                const data = await res.json();
                                setFormData(prev => ({
                                    ...prev,
                                    bio: data.bio || prev.bio,
                                    birth_year: data.birth_year || prev.birth_year,
                                    death_year: data.death_year || prev.death_year,
                                    seo_title: data.seo_title || prev.seo_title,
                                    seo_description: data.seo_description || prev.seo_description
                                }));
                            } catch (e) {
                                console.error(e);
                                alert("Failed to generate info");
                            } finally {
                                setSaving(false);
                            }
                        }}
                    >
                         ✨ Fill with AI
                    </Button>

                    <Button type="submit" disabled={saving} className="bg-black text-white hover:bg-neutral-800">
                        {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                        Save Artist
                    </Button>
                </div>
            </form>
        </div>
    );
}
