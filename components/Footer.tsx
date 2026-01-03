"use client";

export default function Footer() {
  return (
    <div
      className="relative h-[800px]"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <div className="fixed bottom-0 h-[800px] w-full">
        <div className="bg-[#1C1D20] py-20 px-12 h-full w-full flex flex-col justify-between">
          {/* Top Section */}
          <div className="flex justify-between items-start">
            <h2 className="text-[14vw] font-black uppercase leading-[0.8] text-white/20">
              Lazaar
            </h2>
          </div>

          {/* Middle Content */}
          <div className="flex flex-col md:flex-row gap-20">
            <div className="flex flex-col gap-4">
              <span className="text-gray-400 uppercase text-xs">Socials</span>
              <a
                href="#"
                className="text-2xl text-white hover:text-accent transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/anlazaar"
                className="text-2xl text-white hover:text-accent transition-colors"
              >
                Github
              </a>
              <a
                href="#"
                className="text-2xl text-white hover:text-accent transition-colors"
              >
                Instagram
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-gray-400 uppercase text-xs">Location</span>
              <p className="text-2xl text-white">
                Oujda, Morocco
                <br />
                GMT+1
              </p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex justify-between items-end border-t border-white/10 pt-10">
            <p className="text-white/40 text-sm">
              © 2026 Anass Lazaar. All rights reserved.
            </p>
            <a
              href="mailto:anasslazaar9@gmail.com"
              className="text-6xl md:text-8xl font-bold text-white hover:text-accent transition-colors"
            >
              SAY HELLO
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
