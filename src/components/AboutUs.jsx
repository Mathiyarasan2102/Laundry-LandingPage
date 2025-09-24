import aboutImg from "../assets/about.png"
export default function AboutUs() {
  const photoSrc = aboutImg;

  return (
    <div className="relative min-h-screen bg-white text-gray-800 overflow-hidden">
      {/* Google fonts (optional, keep/remove as you like) */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&family=Great+Vibes&display=swap'); body { font-family: 'Poppins', sans-serif; }`}</style>

      {/* thin top orange bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#f58200] z-40" />

      {/* Main content container - center horizontally */}
      <div className="max-w-[1350px] mx-auto px-8 py-10 flex items-center justify-center relative" style={{ height: 640 }}>
        {/* Left circular photo */}
        <div className="relative z-30 mr-8">
          <div className="w-[520px] h-[520px] rounded-full overflow-hidden border-[10px] border-white shadow-[0_25px_40px_rgba(0,0,0,0.12)]">
            <img src={photoSrc} alt="team" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Right content circle (overlapping) */}
        <div className="relative z-20 -ml-28 flex items-center justify-center">
          <div className="w-[560px] h-[560px] rounded-full flex items-center justify-center p-12" style={{ background: '#eaf5ff', border: '6px solid rgba(176,214,255,0.6)', boxShadow: '0 22px 40px rgba(0,0,0,0.08)' }}>
            {/* subtle blurred blue spots to match sample */}
            <div style={{ position: 'absolute', left: 30, top: 140, width: 110, height: 110, borderRadius: 9999, background: '#2b8cff', opacity: 0.07, filter: 'blur(34px)' }} />
            <div style={{ position: 'absolute', left: 220, top: 360, width: 100, height: 100, borderRadius: 9999, background: '#2b8cff', opacity: 0.07, filter: 'blur(34px)' }} />

            <div className="relative text-center px-6">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#f36c00] mb-6">Who we are ?</h2>

              <div className="max-w-[380px] mx-auto text-[16px] leading-relaxed text-gray-700">
                <p className="mb-4">Welcome to <strong>City Wash</strong>, your trusted laundry partner in town. We’re here to make laundry day simple, convenient, and worry-free.</p>
                <p className="mb-0">Founded with a mission to bring professional care to everyday clothing, City Wash combines modern technology with expert handling to deliver premium laundry services right to your doorstep.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative pastel bubbles on left */}
        <div style={{ position: 'absolute', left: 24, top: 200 }}>
          <div className="rounded-full" style={{ width: 120, height: 120, background: 'radial-gradient(circle at 30% 30%, rgba(180,245,235,0.95), rgba(255,245,240,0.6))', boxShadow: '0 6px 20px rgba(0,0,0,0.03)' }} />
          <div className="rounded-full" style={{ width: 90, height: 90, marginTop: -30, marginLeft: 40, background: 'radial-gradient(circle at 20% 30%, rgba(190,245,240,0.9), rgba(255,245,240,0.55))' }} />
        </div>

        {/* Decorative pastel bubbles on right */}
        <div style={{ position: 'absolute', right: 60, top: 80 }}>
          <div className="rounded-full" style={{ width: 110, height: 110, background: 'radial-gradient(circle at 40% 30%, rgba(205,250,245,0.95), rgba(255,250,245,0.6))', boxShadow: '0 6px 20px rgba(0,0,0,0.03)' }} />
          <div className="rounded-full" style={{ width: 70, height: 70, marginTop: 10, marginLeft: 60, background: 'radial-gradient(circle at 40% 30%, rgba(210,250,245,0.9), rgba(255,250,245,0.55))' }} />
        </div>

      </div>

      {/* bottom orange splatter bar with white circles to mimic sample */}
      <div className="absolute left-0 right-0 bottom-0 h-[120px] overflow-visible">
        <div className="absolute left-0 right-0 bottom-0 h-[120px] bg-[#f79b00]" style={{ clipPath: 'ellipse(100% 55% at 50% 30%)' }} />

        {/* white bubbles on top of orange to create splatter look */}
        <div style={{ position: 'absolute', bottom: 0, left: 60 }}>
          <div style={{ width: 42, height: 42, borderRadius: 9999, background: 'white', marginBottom: -12 }} />
          <div style={{ width: 84, height: 84, borderRadius: 9999, background: 'white', marginLeft: 30, marginBottom: -36 }} />
        </div>

        <div style={{ position: 'absolute', bottom: 6, left: 320 }}>
          <div style={{ width: 60, height: 60, borderRadius: 9999, background: 'white', marginBottom: -6 }} />
          <div style={{ width: 28, height: 28, borderRadius: 9999, background: 'white', marginLeft: 50, marginTop: -20 }} />
        </div>

        <div style={{ position: 'absolute', bottom: -6, right: 120 }}>
          <div style={{ width: 100, height: 100, borderRadius: 9999, background: 'white' }} />
        </div>
      </div>
    </div>
  );
}
