import imgGroup from "../../src/assets/imgGroup1.png"
import imgGroup2 from "../../src/assets/imgGroup2.png"
import google from "../../src/assets/google.svg.png"
import apple from "../../src/assets/apple.svg.png"
import logo2 from "../../src/assets/logo2.png"

function HeroSection() {
  return (
    <div className="
      flex justify-between items-center
      border-b border-white
      mx-16 2xl:mx-32
      py-20 2xl:py-32
      gap-8
    ">
      {/* Left Image */}
      <img
        src={imgGroup2}
        alt="logo"
        className="w-48 xl:w-56 2xl:w-64"
      />

      {/* Center Content */}
      <div className="flex flex-col items-center space-y-6 text-center">
        <img
          src={logo2}
          alt="logo"
          className="w-24 xl:w-28 2xl:w-32"
        />

        <p className="
          text-white font-bold
          text-5xl xl:text-6xl 2xl:text-7xl
          leading-tight
        ">
          Dozen of apps.<br />
          One subscription.<br />
          $9.99
        </p>

        <div className="flex items-center gap-3 flex-wrap justify-center">
          <div className="bg-white px-8 xl:px-10 py-3 rounded-md font-light text-sm xl:text-md">
            Try free for 7 days
          </div>

          <img
            src={google}
            alt="google"
            className="bg-white rounded-md px-3 py-2 h-10"
          />

          <img
            src={apple}
            alt="apple"
            className="bg-white rounded-md px-3 py-2 h-10"
          />
        </div>

        <p className="
          text-white font-light
          text-base xl:text-lg
        ">
          Power up your workflow with Setapp, a<br />
          smart way to get apps.
        </p>
      </div>

      {/* Right Image */}
      <img
        src={imgGroup}
        alt="logo"
        className="w-60 xl:w-72 2xl:w-80"
      />
    </div>
  )
}

export default HeroSection
