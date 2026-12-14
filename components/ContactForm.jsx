"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Send } from "lucide-react";

const empty = { name: "", email: "", message: "" };
const field =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground/60 transition focus:border-accent focus:outline-none";

const ContactForm = () => {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  const handleChange = ({ target: { name, value } }) =>
    setForm((f) => ({ ...f, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_SERVICE_ID,
        process.env.NEXT_PUBLIC_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "shankar",
          from_email: form.email,
          to_email: "shanks@raone.com",
          message: form.message,
        },
        process.env.NEXT_PUBLIC_KEY
      );
      toast.success("Message sent", { description: "Thanks! I'll get back to you soon." });
      setForm(empty);
    } catch (error) {
      console.error(error);
      // Keep what they typed so nothing is lost on failure.
      toast.error("Couldn't send your message", { description: "Please try again or email me directly." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2 text-sm">
          <span className="text-muted-foreground">Name</span>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={field} required />
        </label>
        <label className="block space-y-2 text-sm">
          <span className="text-muted-foreground">Email</span>
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={field} required />
        </label>
      </div>
      <label className="block space-y-2 text-sm">
        <span className="text-muted-foreground">Message</span>
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about the role or project…" rows={5} className={field} required />
      </label>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition hover:brightness-110 disabled:opacity-60"
      >
        {loading ? "Sending…" : (<>Send message <Send className="size-4" /></>)}
      </button>
    </form>
  );
};

export default ContactForm;
