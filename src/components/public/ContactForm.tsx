"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Loader2 } from "lucide-react";

export function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setLoading(false);
        setSent(true);
    };

    if (sent) {
        return (
            <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 p-6 rounded-lg text-center">
                <h3 className="text-green-800 dark:text-green-300 font-medium text-lg mb-2">Message Sent!</h3>
                <p className="text-green-600 dark:text-green-400">Thank you for contacting us. We will get back to you shortly.</p>
                <Button variant="outline" onClick={() => setSent(false)} className="mt-4">Send Another</Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-sm border border-neutral-200">
            <h3 className="font-serif text-2xl mb-2">Send us a message</h3>
            <p className="text-neutral-600 mb-6">
                (Note: This is a demo form. Messages are not actually sent.)
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input required placeholder="Your name" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input required type="email" placeholder="your@email.com" />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <Input required placeholder="How can we help?" />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea 
                    className="flex min-h-[120px] w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-950 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Tell us more..."
                    required
                />
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-neutral-900 text-white hover:bg-neutral-800">
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
                Send Message
            </Button>
        </form>
    );
}
