import React from "react";
import Layout from "@/components/layout/Layout";
import { Mail, BookOpen, Download, FileText } from "lucide-react";
import { motion } from "framer-motion";

const newsletters = [
    {
        id: 1,
        title: "1st Edition Newsletter 2026",
        description:
            "Inaugural CGSI newsletter — society highlights, clinical updates, and news from our community.",
        file: "/CGSI -1st Edition Newsletter 2026.pdf",
        fileName: "CGSI - 1st Edition Newsletter 2026.pdf",
    },
];

const Newsletter = () => {
    return (
        <Layout>
            <section className="py-24 bg-background relative overflow-hidden">
                <div className="absolute w-[420px] h-[420px] bg-accent/10 -bottom-40 -left-40 rounded-full blur-3xl" />
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
                            <Mail className="w-4 h-4" />
                            Stay Updated
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
                            CGSI <span className="text-primary">Newsletter</span>
                        </h1>
                        <p className="text-lg text-black font-semibold">
                            Download our latest newsletters and keep yourself informed about society activities and medical updates.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto grid gap-8 mt-12">
                        {newsletters.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                className="bg-card p-8 md:p-12 rounded-[2.5rem] border border-border/50 shadow-xl bg-white flex flex-col sm:flex-row gap-8 items-center sm:items-start"
                            >
                                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-primary/10 rounded-2xl flex items-center justify-center">
                                    <BookOpen className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
                                </div>
                                <div className="flex-1 text-center sm:text-left">
                                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-3">
                                        <FileText className="w-4 h-4" />
                                        PDF
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
                                        {item.title}
                                    </h2>
                                    <p className="text-slate-600 text-base leading-relaxed mb-8 font-medium">
                                        {item.description}
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-3 justify-center sm:justify-start">
                                        <a
                                            href={item.file}
                                            download={item.fileName}
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors shadow-md"
                                        >
                                            <Download className="w-4 h-4" />
                                            Download
                                        </a>
                                        <a
                                            href={item.file}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-bold text-sm hover:bg-primary/5 transition-colors"
                                        >
                                            View in browser
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Newsletter;
