import React from 'react';

function Contacts() {
  return (
    <div className="min-h-screen relative text-white">
      {/* Background image using public/Assets/image.png, with fixed position and opacity-80 */}
      <div className="fixed inset-0 z-0">
        <img
          src="/Assets/image.png"
          alt="bg"
          className="w-full h-full object-cover opacity-80"
          style={{ zIndex: -1 }}
        />
      </div>
      <div className="relative z-10">
        <div className="max-w-2xl mx-auto px-5 py-12">
          <div className="text-center text-5xl font-bold text-red-400 mb-12">Contact Us</div>
          <div className="text-lg font-medium mb-8">
            Let’s Start Planning Your Next Adventure ✈️
            <br /><br />
            We’d love to hear from you! Whether you’re ready to book your dream vacation, need help customizing an
            itinerary, or just want some travel inspiration, our team is here to help.
          </div>
          <hr className="opacity-30 mb-8" />
          <div className="text-center text-3xl font-bold text-yellow-200 mb-3">Get in Touch</div>
          <div className="text-base mb-8 space-y-2">
            <div><b>📍 Office Address:</b><br />Xtravels.Pvt.LTD,<br />123 Wander Avenue, Suite 456<br />Coimbatore,641001</div>
            <div><b>📞 Phone:</b><br />+91 9876543210</div>
            <div><b>📧 Email:</b><br />info@Xtravels.com</div>
            <div><b>🕒 Office Hours:</b><br />Monday–Friday: 9:00 AM – 7:00 PM<br />Saturday: 10:00 AM – 4:00 PM<br />Sunday: Closed</div>
          </div>
          <hr className="opacity-30 mb-8" />
          <div className="text-center text-3xl font-bold text-green-300 mb-3">Quick Contact Form</div>
          <div className="mb-8 text-base">
            Fill out the form below and our travel experts will get back to you within 24 hours.<br />
            {/* Primitive, simple form styling */}
            <form className="bg-transparent p-0 rounded-none mt-5">
              <label className="block mb-2">Name:</label>
              <input
                type="text"
                placeholder="ajay"
                required
                className="mb-4 px-2 py-1 text-black rounded border border-gray-400 w-full"
              />

              <label className="block mb-2">Email:</label>
              <input
                type="email"
                placeholder="ajay@yahoo.com"
                required
                className="mb-4 px-2 py-1 text-black rounded border border-gray-400 w-full"
              />

              <label className="block mb-2">Phone (optional):</label>
              <input
                type="tel"
                pattern="[0-9]{10}"
                title="Please enter a 10-digit phone number"
                placeholder="9876543210"
                className="mb-4 px-2 py-1 text-black rounded border border-gray-400 w-full"
              />

              <label className="block mb-2">Message / Travel Inquiry:</label>
              <textarea
                placeholder="Enter your inquiries here"
                className="mb-4 px-2 py-1 text-black rounded border border-gray-400 w-full min-h-[100px]"
              />

              <button
                type="submit"
                className="bg-gray-300 text-black px-6 py-2 rounded font-bold border border-gray-400"
              >
                Submit
              </button>
            </form>
          </div>
          <hr className="opacity-30 mb-8" />
          <div className="text-center text-3xl font-bold text-blue-300 mb-2">Connect With Us</div>
          <div className="text-base mb-8 space-y-2">
            <div>Follow us on social media for travel tips, destination highlights, and exclusive deals:</div>
            <div className="mt-3 flex flex-wrap gap-4 justify-center text-lg">
              <span>🌍 Facebook: @Xtravels</span>
              <span>📸 Instagram: @Xtravels</span>
              <span>🐦 Twitter: @Xtravels</span>
              <span>🎥 YouTube: @Xtravels</span>
            </div>
          </div>
          <hr className="opacity-30 mb-8" />
          <div className="text-center text-3xl font-bold text-pink-400 mb-2">
            Emergency Travel Support 🌐
          </div>
          <div className="text-base mb-10">
            If you’re currently traveling with us and need urgent assistance, please call our 24/7 helpline:<br />
            <span className="font-bold text-yellow-300">+91 98765 01234</span>
            <br /><br />We’re always here to make sure your journey is smooth and stress-free.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacts;
