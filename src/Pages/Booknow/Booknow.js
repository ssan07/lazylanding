import React from 'react';
import img1 from '../../Assets/email.png'
import img2 from '../../Assets/instagram.png'
import img3 from '../../Assets/youtube.png'

function Booknow() {
  return (
    <div className="relative min-h-screen">
      {/* Fixed background (imgclassdi) */}
      <div
        className="fixed inset-0 -z-10 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: "url('/Assets/img.png')"
        }}
      />
      {/* Overlay blur layer if you want it (optional): <div className="absolute inset-0 bg-black/20 -z-10" /> */}
      <div className="pt-10">
        <div className="text-center text-[60px] font-bold text-red-600 mb-8">booking</div>
        <form className="mx-auto my-10 bg-white/20 rounded-xl py-10 px-8 w-fit text-center text-[40px]">
          <div className="formdiv space-y-6">
            <div>
              <label className="block mb-1">Enter your name:</label>
              <input
                className="w-[300px] h-[30px] rounded-full bg-black/50 text-white text-xl px-4 py-1 mb-2"
                type="text" placeholder="ajay"
              />
            </div>
            <div>
              <label className="block mb-1">Enter your email:</label>
              <input
                className="w-[300px] h-[30px] rounded-full bg-black/50 text-white text-xl px-4 py-1 mb-2"
                type="email" placeholder="ajay@example.com"
              />
            </div>
            <div>
              <label className="block mb-1">Enter the Destination:</label>
              <input
                className="w-[300px] h-[30px] rounded-full bg-black/50 text-white text-xl px-4 py-1 mb-2"
                type="text" placeholder="eg:grand canyon"
              />
            </div>
            <div>
              <label className="block mb-1">Enter the day of your visit:</label>
              <input
                className="w-[300px] h-[30px] rounded-full bg-black/50 text-white text-xl px-4 py-1 mb-2"
                type="date"
              />
            </div>
            <button
              type="submit"
              className="w-[150px] h-[30px] rounded-full bg-gray-200 text-black text-xl font-bold mt-5 cursor-pointer"
            >
              submit
            </button>
          </div>
        </form>
        <table className="table w-full mt-8">
          <tbody>
            <tr>
              <td className="td text-end text-[25px] pr-10">
                <div id="contacts" className="flex items-center justify-end gap-3">
                  +91 9876543210
                  <a href="mailto:naturetravels@nature.com">
                    <img className="conticon w-[35px] h-[35px] inline" src={img1} alt="mail" />
                  </a>
                  <a href="http://instagram.com">
                    <img className="conticon w-[35px] h-[35px] inline" src={img2} alt="insta" />
                  </a>
                  <a href="http://m.youtube.com">
                    <img className="conticon w-[35px] h-[35px] inline" src={img3} alt="yt" />
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Booknow;
