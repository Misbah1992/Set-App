import logo from "../../src/assets/logo.png";
import flag from "../../src/assets/en.svg.png";

function Navbar() {
  return (
    <nav className="text-white font-light 
      px-6 lg:px-10 xl:px-16 
      py-4 xl:py-5">

      <div className="flex items-center justify-between max-w-[1700px] mx-auto">

        {/* Logo */}
        <img 
          src={logo} 
          alt="logo" 
          className="w-7 xl:w-8"
        />

        <div className="flex items-center 
          space-x-6 lg:space-x-8 xl:space-x-10">

          {/* Nav links */}
          <ul className="hidden md:flex 
            space-x-6 lg:space-x-7 xl:space-x-8 
            text-sm xl:text-base">
            <li className="hover:text-blue-400 cursor-pointer">How it works</li>
            <li className="hover:text-blue-400 cursor-pointer">All apps</li>
            <li className="hover:text-blue-400 cursor-pointer">Pricing</li>
            <li className="hover:text-blue-400 cursor-pointer">For Teams</li>
            <li className="hover:text-blue-400 cursor-pointer">Blog</li>
            <li className="hover:text-blue-400 cursor-pointer">Podcast</li>
          </ul>

          {/* Divider */}
          <div className="h-5 w-[1px] bg-white opacity-60"></div>

          {/* Language */}
          <img 
            src={flag} 
            alt="language" 
            className="w-5 xl:w-6"
          />

          {/* Auth buttons */}
          <div className="px-4 xl:px-5 py-2 text-sm xl:text-base cursor-pointer">
            Sign In
          </div>

          <div className="border border-white 
            px-4 xl:px-5 py-2 
            rounded-md text-sm xl:text-base 
            hover:bg-white hover:text-black transition">
            Try free
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
