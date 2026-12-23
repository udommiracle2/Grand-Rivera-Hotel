import { useState } from "react";
import { api } from "../api";

const HOTEL = {
    address: "12 Example Street, Lagos, Nigeria",
    phone: "+234 800 000 0000",
    whatsapp: "2348000000000", // digits only, with country code
    email: "reservations@yourdomain.com",
    hours: "Front desk open 24 hours",
};

const inputClass =
    "w-full bg-transparent border border-(--text)/40 rounded-lg px-4 py-3 outline-none focus:border-[#FF8C2B]";

const emptyForm = { name: "", email: "", phone: "", message: "", website: "" };

function Contact() {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        if (!form.name.trim() || !form.email.trim() || !form.message.trim())
            return setError("Please fill in your name, email and message.");

        setLoading(true);
        try {
            await api("/contact", { method: "POST", body: form });
            setSent(true);
            setForm(emptyForm);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const details = [
        ["Address", HOTEL.address],
        ["Phone", <a key="p" href={`tel:${HOTEL.phone.replace(/\s/g, "")}`} className="underline">{HOTEL.phone}</a>],
        ["WhatsApp", <a key="w" href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" rel="noreferrer" className="underline">Chat with us</a>],
        ["Email", <a key="e" href={`mailto:${HOTEL.email}`} className="underline">{HOTEL.email}</a>],
        ["Hours", HOTEL.hours],
    ];

    return (
        <div className="text-(--text) bg-(--bg) px-5 py-12">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold">Contact us</h1>
                    <p className="mt-2 opacity-80">
                        Questions about a stay, an event or your booking? We'd love to help.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Hotel details */}
                    <div className="border border-(--text)/40 rounded-2xl p-6 flex flex-col gap-4 self-start">
                        <h2 className="text-2xl font-bold">Get in touch</h2>
                        <dl className="flex flex-col gap-3">
                            {details.map(([label, value]) => (
                                <div key={label}>
                                    <dt className="text-sm opacity-70">{label}</dt>
                                    <dd className="font-medium">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* Form */}
                    {sent ? (
                        <div className="border border-(--text)/40 rounded-2xl p-8 text-center self-start">
                            <h2 className="text-2xl font-bold">Message sent</h2>
                            <p className="mt-2 opacity-80">
                                Thank you. We'll reply to your email as soon as we can.
                            </p>
                            <button
                                onClick={() => setSent(false)}
                                className="mt-6 underline font-semibold cursor-pointer"
                            >
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSubmit}
                            className="border border-(--text)/40 rounded-2xl p-6 flex flex-col gap-4"
                        >
                            <h2 className="text-2xl font-bold">Send a message</h2>

                            {error && <p className="text-sm text-red-500">{error}</p>}

                            {/* Spam trap: hidden from people, bots fill it in */}
                            <input
                                name="website"
                                value={form.website}
                                onChange={handleChange}
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="hidden"
                            />

                            <label className="flex flex-col gap-1">
                                <span className="font-medium">Full name</span>
                                <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                            </label>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <label className="flex flex-col gap-1">
                                    <span className="font-medium">Email</span>
                                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                                </label>
                                <label className="flex flex-col gap-1">
                                    <span className="font-medium">Phone (optional)</span>
                                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="0801 234 5678" className={inputClass} />
                                </label>
                            </div>

                            <label className="flex flex-col gap-1">
                                <span className="font-medium">Message</span>
                                <textarea
                                    name="message"
                                    rows={5}
                                    maxLength={3000}
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="How can we help?"
                                    className={`${inputClass} resize-y`}
                                />
                            </label>

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-(--btn-bg) text-(--btn-text) font-semibold py-3 rounded-lg hover:opacity-85 transition disabled:opacity-50 cursor-pointer"
                            >
                                {loading ? "Sending..." : "Send message"}
                            </button>
                        </form>
                    )}
                </div>

                {/* Map: replace the src with your hotel's embed link (see below) */}
                <div className="mt-10 rounded-2xl overflow-hidden border border-(--text)/40">
                    <iframe
                        title="Grand Rivera location"
                        src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
                        className="w-full h-80"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </div>
    );
}

export default Contact;