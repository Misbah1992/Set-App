import arrow from "../../src/assets/arrow.png"
import picture1 from "../../src/assets/picture1.png"
import picture2 from "../../src/assets/picture2.png"
import picture3 from "../../src/assets/picture3.png"

function About() {
  return (
    <div
    
      className="
        border-b border-white
        mx-16 xl:mx-24 2xl:mx-32
        py-16 xl:py-20 2xl:py-24
        space-y-16 xl:space-y-20 2xl:space-y-24
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-6">
        <p className="text-3xl xl:text-4xl text-white font-normal">
          What you get on Setapp.
        </p>
        <p className="text-lg xl:text-xl text-white font-light text-right max-w-xl">
          With a single monthly subscription at $9.99, you get 240+ apps for your Mac.
        </p>
      </div>

      {/* Images */}
      <div className="grid grid-cols-2 gap-4 xl:gap-6">
        <img
          src={picture3}
          alt="picture"
          className="col-span-2 w-full object-cover"
        />
        <img
          src={picture1}
          alt="picture"
          className="w-full object-cover"
        />
        <img
          src={picture2}
          alt="picture"
          className="w-full object-cover"
        />
      </div>

      {/* CTA */}
      <div className="flex items-center justify-center gap-3">
        <img src={arrow} alt="arrow" className="w-5 xl:w-6" />
        <p className="text-white font-normal text-lg xl:text-xl">
          View all superpowers
        </p>
      </div>

      {/* Footer Header */}
      <div className="flex items-center justify-between gap-6">
        <p className="text-3xl xl:text-4xl text-white font-normal">
          What you get on Setapp.
        </p>
        <p className="text-lg xl:text-xl text-white font-light text-right max-w-xl">
          With a single monthly subscription at $9.99, you get 240+ apps for your Mac.
        </p>
      </div>
    </div>
  )
}

export default About
