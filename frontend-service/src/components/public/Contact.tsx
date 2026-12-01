import { useState } from 'react';
import api from '../../api/axiosInstance';
import { Send, Loader2, Github, Linkedin, Mail } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/notifications/contact', formData);
            toast.success("Message sent! I'll get back to you soon.");
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            toast.error("Failed to send message. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-28 md:py-36 relative">
            <div className="container-width max-w-5xl mx-auto">
                <div className="text-center mb-14">
                    <span className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-4 block">Get In Touch</span>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Let's Connect</h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg">
                        Open to full-time opportunities, freelance work, or just a good engineering conversation.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    {/* Contact info panel */}
                    <div className="md:col-span-2 space-y-4">
                        <a
                            href="mailto:aviralgoel9th@gmail.com"
                            className="flex items-center gap-4 p-5 bg-[#0a0a0a] border border-white/5 rounded-2xl hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                                <Mail size={18} className="text-indigo-400" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-0.5">Email</p>
                                <p className="text-sm text-white font-medium group-hover:text-indigo-300 transition-colors">aviralgoel9th@gmail.com</p>
                            </div>
                        </a>
                        <a
                            href="https://linkedin.com/in/aviralgoel26/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-5 bg-[#0a0a0a] border border-white/5 rounded-2xl hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                                <Linkedin size={18} className="text-blue-400" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-0.5">LinkedIn</p>
                                <p className="text-sm text-white font-medium group-hover:text-blue-300 transition-colors">aviralgoel26</p>
                            </div>
                        </a>
                        <a
                            href="https://github.com/aviralgoel26"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-5 bg-[#0a0a0a] border border-white/5 rounded-2xl hover:border-white/15 hover:bg-white/5 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                                <Github size={18} className="text-gray-300" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-0.5">GitHub</p>
                                <p className="text-sm text-white font-medium group-hover:text-gray-100 transition-colors">aviralgoel26</p>
                            </div>
                        </a>

                        <div className="p-5 bg-[#0a0a0a] border border-white/5 rounded-2xl">
                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Response Time</p>
                            <p className="text-sm text-gray-300">Usually within <span className="text-indigo-400 font-medium">24–48 hours</span></p>
                        </div>
                    </div>

                    {/* Contact form */}
                    <div className="md:col-span-3 bg-[#0a0a0a] border border-white/5 rounded-2xl p-7 md:p-8">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                        className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-colors text-sm"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                    <input
                                        required
                                        type="email"
                                        value={formData.email}
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                        className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-colors text-sm"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.subject}
                                    onChange={e => setFormData({...formData, subject: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-colors text-sm"
                                    placeholder="Opportunity, collaboration, or just saying hi"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={e => setFormData({...formData, message: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-colors resize-none text-sm"
                                    placeholder="Hello, I'd like to discuss..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white hover:bg-gray-100 text-black font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-60 text-sm"
                            >
                                {loading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>Send Message <Send size={15} /></>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
