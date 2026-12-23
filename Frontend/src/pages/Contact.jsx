import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with your API / email handler
    console.log("Inquiry submitted:", formData);
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      subject: "General Inquiry",
      message: "",
    });

    return (
      <main className="min-h-screen w-full bg-[#EAE0CC] px-6 py-16 text-[#141D33] transition-colors duration-300 dark:bg-[#1B2845] dark:text-[#F4EFE6]">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <header className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9436] dark:text-[#F5E6CC]">
              Get in Touch
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Contact Grand Rivera
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#4A5568] dark:text-[#CBD5E1]">
              Questions about your reservation, private events, or suite
              amenities? Our concierge team is available 24/7.
            </p>
          </header>

          {/* Main Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Contact Info Card */}
            <section className="flex flex-col justify-between rounded-2xl border border-[#1B2845]/25 p-8 dark:border-[#F5E6CC]/35 lg:col-span-5">
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-semibold">Hotel Concierge</h2>
                  <p className="mt-1 text-sm text-[#4A5568] dark:text-[#CBD5E1]">
                    Reach out directly for immediate booking assistance or special
                    requests.
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#FF9436] dark:text-[#F5E6CC]">
                      Address
                    </span>
                    <p className="mt-1 text-[#141D33] dark:text-[#F4EFE6]">
                      120 Rivera Boulevard, Victoria Island
                    </p>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#FF9436] dark:text-[#F5E6CC]">
                      Phone
                    </span>
                    <p className="mt-1 text-[#141D33] dark:text-[#F4EFE6]">
                      +1 (555) 234-5678
                    </p>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#FF9436] dark:text-[#F5E6CC]">
                      Email
                    </span>
                    <p className="mt-1 text-[#141D33] dark:text-[#F4EFE6]">
                      concierge@grandrivera.com
                    </p>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#FF9436] dark:text-[#F5E6CC]">
                      Reception Hours
                    </span>
                    <p className="mt-1 text-[#141D33] dark:text-[#F4EFE6]">
                      Open 24 hours, 7 days a week
                    </p>
                  </div>
                </div>
              </div>

              {/* Subtle Check-in/out pill */}
              <div className="mt-10 flex items-center justify-between rounded-full border border-[#1B2845]/30 px-5 py-2.5 text-xs font-medium dark:border-[#F5E6CC]/35">
                <span>Check-in: 3:00 PM</span>
                <span className="opacity-40">|</span>
                <span>Check-out: 12:00 PM</span>
              </div>
            </section>

            {/* Right: Contact Form */}
            <section className="rounded-2xl border border-[#1B2845]/25 p-8 dark:border-[#F5E6CC]/35 lg:col-span-7">
              <h2 className="mb-6 text-lg font-semibold">Send a Message</h2>

              {submitted ? (
                <div className="rounded-xl border border-[#FF9436]/50 bg-[#FF9436]/10 p-6 text-center dark:border-[#F5E6CC]/40 dark:bg-[#F5E6CC]/10">
                  <p className="text-base font-semibold">Message Received</p>
                  <p className="mt-2 text-sm text-[#4A5568] dark:text-[#CBD5E1]">
                    Thank you for contacting Grand Rivera. Our team will reply
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-md bg-[#FF9436] px-6 py-2.5 text-sm font-semibold text-[#141D33] transition hover:brightness-105 dark:bg-[#F5E6CC] dark:text-[#1B2845]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#4A5568] dark:text-[#CBD5E1]"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full rounded-md border border-[#1B2845]/30 bg-transparent px-4 py-2.5 text-sm outline-none transition placeholder:text-[#4A5568]/60 focus:border-[#FF9436] dark:border-[#F5E6CC]/35 dark:placeholder:text-[#CBD5E1]/50 dark:focus:border-[#F5E6CC]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#4A5568] dark:text-[#CBD5E1]"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full rounded-md border border-[#1B2845]/30 bg-transparent px-4 py-2.5 text-sm outline-none transition placeholder:text-[#4A5568]/60 focus:border-[#FF9436] dark:border-[#F5E6CC]/35 dark:placeholder:text-[#CBD5E1]/50 dark:focus:border-[#F5E6CC]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#4A5568] dark:text-[#CBD5E1]"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full rounded-md border border-[#1B2845]/30 bg-[#EAE0CC] px-4 py-2.5 text-sm outline-none transition focus:border-[#FF9436] dark:border-[#F5E6CC]/35 dark:bg-[#1B2845] dark:focus:border-[#F5E6CC]"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Room Reservation">Room Reservation</option>
                      <option value="Executive & Presidential Suites">
                        Executive & Presidential Suites
                      </option>
                      <option value="Manage Existing Booking">
                        Manage Existing Booking
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#4A5568] dark:text-[#CBD5E1]"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      className="w-full resize-none rounded-md border border-[#1B2845]/30 bg-transparent px-4 py-2.5 text-sm outline-none transition placeholder:text-[#4A5568]/60 focus:border-[#FF9436] dark:border-[#F5E6CC]/35 dark:placeholder:text-[#CBD5E1]/50 dark:focus:border-[#F5E6CC]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#FF9436] py-3 text-sm font-semibold text-[#141D33] transition hover:brightness-105 active:scale-[0.99] dark:bg-[#F5E6CC] dark:text-[#1B2845]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </main>
    )
  }
}

export default Contact