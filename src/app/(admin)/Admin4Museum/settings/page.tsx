"use client";

export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Loader2, Globe } from "lucide-react";
import { publishWebsite } from "./actions";

export default function SiteSettingsPage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [publishing, setPublishing] = useState(false);
    const [formData, setFormData] = useState({
        hero_title: '',
        hero_description: '',
        contact_email: ''
    });

    useEffect(() => {
        fetch('/api/settings')
            .then(res => res.json())
            .then(data => {
                if (data) {
                    setFormData({
                        hero_title: data.hero_title || '',
                        hero_description: data.hero_description || '',
                        contact_email: data.contact_email || ''
                    });
                }
                setLoading(false);
            })
            .catch(console.error);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch('/api/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!res.ok) throw new Error("Failed to save");
            alert("Settings saved successfully!");
        } catch (error) {
            console.error(error);
            alert("Failed to save settings");
        } finally {
            setSaving(false);
        }
    };

    const handlePublish = async () => {
        if (!confirm("Are you sure you want to rebuild the public website? This will generate static HTML files in the 'out' directory.")) return;
        setPublishing(true);
        try {
            const result = await publishWebsite();
            if (result.success) {
                alert("Website build started! Check the server terminal for progress.");
            } else {
                alert("Build failed: " + result.message);
            }
        } catch (err) {
            console.error(err);
            alert("Failed to start build process.");
        } finally {
            setPublishing(false);
        }
    };

    if (loading) return <div className="p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="max-w-2xl mx-auto space-y-8 p-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Site Settings</h1>
                <Button 
                    onClick={handlePublish} 
                    disabled={publishing} 
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-50"
                >
                    {publishing ? <Loader2 className="animate-spin mr-2" /> : <Globe className="w-4 h-4 mr-2" />}
                    Publish Website
                </Button>
            </div>

            <form onSubmit={handleSubmit} className="bg-white dark:bg-neutral-800 p-8 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 space-y-6">
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Hero Section</h2>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Hero Title</label>
                        <Input
                            value={formData.hero_title}
                            onChange={e => setFormData({ ...formData, hero_title: e.target.value })}
                            placeholder="Experience Art"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Hero Description</label>
                        <textarea
                            className="w-full h-32 p-3 rounded-md border border-neutral-200 dark:border-neutral-700 bg-transparent"
                            value={formData.hero_description}
                            onChange={e => setFormData({ ...formData, hero_description: e.target.value })}
                        />
                    </div>
                </div>

                <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700 space-y-4">
                    <h2 className="text-xl font-semibold">General</h2>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Contact Email</label>
                        <Input
                            type="email"
                            value={formData.contact_email}
                            onChange={e => setFormData({ ...formData, contact_email: e.target.value })}
                        />
                    </div>
                </div>

                <div className="pt-4 flex justify-end">
                    <Button type="submit" disabled={saving} className="bg-black text-white hover:bg-neutral-800">
                        {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                        Save Settings
                    </Button>
                </div>
            </form>
        </div>
    );
}
