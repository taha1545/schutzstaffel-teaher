"use client";

import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, Save, StickyNote, X, Sparkles } from "lucide-react";
import { format } from "date-fns";

const COOKIE_NAME = "vault_notes_v3";

export default function NotePage() {
    //
    const [notes, setNotes] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [isClient, setIsClient] = useState(false);
    //
    useEffect(() => {
        setIsClient(true);
        const saved = Cookies.get(COOKIE_NAME);
        if (saved) setNotes(JSON.parse(saved));
    }, []);
    //
    useEffect(() => {
        if (isClient) Cookies.set(COOKIE_NAME, JSON.stringify(notes), { expires: 365 });
    }, [notes, isClient]);

    const handleSave = () => {
        if (!inputValue.trim()) return;
        if (editingId) {
            setNotes(prev => prev.map(n => n.id === editingId ? { ...n, content: inputValue } : n));
            setEditingId(null);
        } else {
            const newNote = {
                id: crypto.randomUUID(),
                content: inputValue,
                createdAt: Date.now(),
            };
            setNotes(prev => [newNote, ...prev]);
        }
        setInputValue("");
    };

    const deleteNote = (id) => setNotes(prev => prev.filter(n => n.id !== id));

    if (!isClient) return null;

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
            {/* Background Aesthetic Glow */}
            <div className="bg-glow" />

            <div className="max-w-6xl mx-auto px-6 pb-20">

                {/* 1. Header Section - Left Aligned for "App" Feel */}
                <header className="py-12 flex justify-between items-end" style={{ animation: 'fadeInLeft 0.6s ease-out' }}>
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs">
                            <Sparkles size={14} /> Secure Vault
                        </div>
                        <h1 className="text-5xl font-black tracking-tight bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
                            Notes
                        </h1>
                    </div>
                    <div className="text-right hidden sm:block">
                        <p className="text-sm text-muted-foreground font-medium">Local Client Storage</p>
                        <p className="text-xs text-primary/60 font-mono">{notes.length} Active Fragments</p>
                    </div>
                </header>

                {/* 2. Floating Command Bar */}
                <div className="mb-16" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
                    <div className="command-bar">
                        <div className="flex items-center pl-3 text-muted-foreground">
                            {editingId ? <Edit2 size={20} className="text-primary" /> : <StickyNote size={20} />}
                        </div>
                        <input
                            className="flex-1 bg-transparent py-3 px-2 outline-none text-lg placeholder:text-muted-foreground/50"
                            placeholder={editingId ? "Modify your note..." : "Type something brilliant..."}
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                        />
                        <div className="flex items-center gap-2 pr-1">
                            {editingId && (
                                <button onClick={() => { setEditingId(null); setInputValue(""); }} className="action-btn">
                                    <X size={20} />
                                </button>
                            )}
                            <button onClick={handleSave} className="primary-btn">
                                {editingId ? <><Save size={18} /> Update</> : <><Plus size={18} /> Add</>}
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3. Notes Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {notes.map((note) => (
                            <motion.div
                                key={note.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                className="note-card group"
                            >
                                <div className="flex-1">
                                    <p className="note-content whitespace-pre-wrap">{note.content}</p>
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-tighter">
                                        {format(note.createdAt, "MMMM dd • HH:mm")}
                                    </span>

                                    <div className="flex gap-1 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        <button
                                            onClick={() => { setEditingId(note.id); setInputValue(note.content); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                            className="action-btn !p-2"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => deleteNote(note.id)}
                                            className="action-btn !p-2 hover:!text-destructive hover:!bg-destructive/10"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* 4. Refined Empty State */}
                {notes.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-border/20 rounded-3xl"
                    >
                        <div className="bg-muted p-4 rounded-full mb-4">
                            <StickyNote size={32} className="text-muted-foreground/40" />
                        </div>
                        <h3 className="text-muted-foreground font-medium italic">No notes found in the vault.</h3>
                        <p className="text-xs text-muted-foreground/50 mt-1">Start by adding one in the command bar above.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}