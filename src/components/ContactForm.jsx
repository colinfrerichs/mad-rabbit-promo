import React from "react";
// info@madrabbitcreative.com

const ContactForm = () => {
  const onSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    const subject = encodeURIComponent(
      `Inquiry from ${data.name || "Unknown"}`
    );
    const body = encodeURIComponent(
      Object.entries(data)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n")
    );

    window.location.href = `mailto:info@madrabbitcreative.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="bg-black min-h-screen flex flex-col items-center justify-center space-y-8">
        <div className="flex items-center justify-center">
          <h1 className="text-white text-3xl font-bold">Contact Us</h1>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 w-full max-w-md p-6">
          <input
            name="name"
            placeholder="Your name"
            required
            className="w-full p-2 rounded bg-white text-black"
          />
          <input
            name="email"
            type="email"
            placeholder="Your email"
            required
            className="w-full p-2 rounded bg-white text-black"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows={5}
            className="w-full p-2 rounded bg-white text-black"
          />
          <button
            type="submit"
            className="w-full bg-white text-black py-2 rounded hover:bg-gray-200 transition"
          >
            Send
          </button>
        </form>
      </section>
    </>
  );
};

export default ContactForm;
