import f1 from "../assets/heroimg.png";

export default function LaundryHero() {
  return (
    <>
      <div className="relative min-h-screen flex items-center justify-center bg-[#fb820f] overflow-hidden">
        {/* Main Content */}
        <div className="relative flex flex-col md:flex-row items-center max-w-6xl mx-auto px-6">
          {/* Text Box */}
          <div className="bg-orange-400/90 text-white rounded-full h-auto -mx-10  w-[990px] px-20 py-10 items-center text-center shadow-xl ">
            <h1 className="text-3xl font-bold text-start ">
              You <span className="text-green-600">feel better</span> when <br />
              Your clothes <span className="text-green-600">look better</span>
            </h1>
            <p className="text-lg mt-3 opacity-90 text-start">
              Don’t worry we are here to do doorstep pickup and delivery
            </p>
            <button className="mt-6 bg-green-600 hover:bg-green-700 transition text-white px-6 py-2 rounded-full font-medium">
              Book Now
            </button>
          </div>


          {/* Image */}
          <div className="mt-8 md:mt-0 md:ml-8">
            <img
              src={f1}
              alt="Happy customer holding clean clothes"
              className=" mb-10 max-h-[990px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}
