import Link from "next/link";
import { Upload, Users, Palette, Settings } from "lucide-react";

export const dynamic = 'force-dynamic';

export default function AdminDashboard() {
    // Quick Stats could go here later (fetch count of artworks, etc)

    const cards = [
        {
            title: "Ingest Artwork",
            desc: "Upload and analyze new pieces.",
            icon: Upload,
            href: "/Admin4Museum/ingest",
            color: "bg-blue-500"
        },
        {
            title: "Manage Artists",
            desc: "Edit bios, images, and SEO.",
            icon: Users,
            href: "/Admin4Museum/artists",
             color: "bg-purple-500"
        },
        {
            title: "Manage Movements",
            desc: "Edit movement details.",
            icon: Palette,
            href: "/Admin4Museum/movements",
             color: "bg-pink-500"
        },
        {
            title: "Site Settings",
            desc: "Update homepage and contact info.",
            icon: Settings,
            href: "/Admin4Museum/settings",
             color: "bg-neutral-500"
        }
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card) => (
                    <Link href={card.href} key={card.title} className="group">
                        <div className="bg-white dark:bg-neutral-800 p-6 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm hover:shadow-md transition-all">
                            <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center text-white mb-4 shadow-sm group-hover:scale-110 transition-transform`}>
                                <card.icon className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold text-lg">{card.title}</h3>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                                {card.desc}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
