"use client";

export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";

export default function AdminMovementsPage() {
    const [movements, setMovements] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchMovements = () => {
        fetch('/api/movements')
            .then(res => res.json())
            .then(data => {
                setMovements(data || []);
                setLoading(false);
            })
            .catch(console.error);
    };

    useEffect(() => {
        fetchMovements();
    }, []);

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Delete ${name}?`)) return;
        await fetch(`/api/movements/${id}`, { method: 'DELETE' });
        fetchMovements();
    };

    if (loading) return <div className="p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Movements</h1>
                <Link href="/Admin4Museum/movements/new">
                    <Button><Plus className="w-4 h-4 mr-2" /> Add Movement</Button>
                </Link>
            </div>

            <div className="bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-700">
                        <tr>
                            <th className="p-4 font-medium">Name</th>
                            <th className="p-4 font-medium">Artworks</th>
                            <th className="p-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
                        {movements.map((move) => (
                            <tr key={move.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                                <td className="p-4 font-medium flex items-center gap-3">
                                     {move.image_url && (
                                        <img src={move.image_url} className="w-8 h-8 rounded-full object-cover" />
                                    )}
                                    {move.name}
                                </td>
                                <td className="p-4 text-neutral-500">{move.artwork_count}</td>
                                <td className="p-4 text-right space-x-2">
                                    <Link href={`/Admin4Museum/movements/${move.id}/edit`}>
                                        <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                                    </Link>
                                    <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600" onClick={() => handleDelete(move.id, move.name)}>
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {movements.length === 0 && (
                    <div className="p-8 text-center text-neutral-500">No movements found.</div>
                )}
            </div>
        </div>
    );
}
