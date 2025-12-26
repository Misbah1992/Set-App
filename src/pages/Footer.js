import Vector2 from "../../src/assets/Vector2.png"
import Vector3 from "../../src/assets/Vector3.png"
import Vector4 from "../../src/assets/Vector4.png"
import Vector5 from "../../src/assets/Vector5.png"
import Vector6 from "../../src/assets/Vector6.png"
import Vector7 from "../../src/assets/Vector7.png"
import flag from "../../src/assets/en.svg.png"

import logo from "../../src/assets/logo.png"



export default function Footer() {
    return (
        <div className=" p-12">
            <div className="flex justify-between">
                <div>
                    <div className="flex items-center">
                        <img src={logo} alt="logo" className="w-8" />
                        <p className="text-white text-lg font-normal ml-4">SETAPP</p>
                    </div>
                    <p className="text-white text-md font-light ml-4 mb-4 mt-16">Updates from our team, written with love</p>
                    <div className="border border-1 rounded-sm  flex justify-between w-96">
                        <input placeholder="Enter your email" className="ml-4"/>
                        <div className="bg-white h-12 w-12 flex items-center justify-center">
                            <img src={Vector6} alt="img" className="bg-transparent"/>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between" style={{ width: "50%" }}>
                    <div className="space-y-2">
                        <p className="text-white text-md font-light">Home</p>
                        <p className="text-white text-md font-light">How it works</p>
                        <p className="text-white text-md font-light">All apps</p>
                        <p className="text-white text-md font-light">Pricing</p>
                        <p className="text-white text-md font-light">Setapps for teams</p>
                        <p className="text-white text-md font-light">Blogs</p>
                        <p className="text-white text-md font-light">Podcast</p>
                        <p className="text-white text-md font-light">Download</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-white text-md font-light">About</p>
                        <p className="text-white text-md font-light">Support</p>
                        <p className="text-white text-md font-light">Education Discount</p>
                        <p className="text-white text-md font-light">Family Plan</p>
                        <p className="text-white text-md font-light">For Developer</p>
                        <p className="text-white text-md font-light">Gift Cards</p>
                        <p className="text-white text-md font-light">Redeem card or code</p>
                        <p className="text-white text-md font-light">Setapps reviews</p>
                        <p className="text-white text-md font-light">Affiliate program</p>
                        <p className="text-white text-md font-light">Mac Developer Survey</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-white text-md font-light">Getting started with Setapp</p>
                        <p className="text-white text-md font-light">Home</p>
                        <p className="text-white text-md font-light">Remote access to other mac</p>
                        <p className="text-white text-md font-light">Fix Mac OS Ventura</p>
                        <p className="text-white text-md font-light">Problems</p>
                        <p className="text-white text-md font-light">Best productivity app</p>
                        <p className="text-white text-md font-light">HoBest youtube downloader</p>
                        <p className="text-white text-md font-light">Uninstall Apps</p>
                    </div>
                </div>

            </div>
            <div className="border-t border-white mt-12 flex items-center justify-between pt-8">
                <p className="text-white font-light text-sm">© 2023 Setapp Limited, 9 Tallow Street, Youghal, Co. Cork, P36YE14, Ireland. Reg. 584165. VAT ID: IE3425001BH</p>
                <div className="flex space-x-2">
                <img src={Vector2} alt="logo" className="w-6 bg-transparent" />
                <img src={Vector3} alt="logo" className="w-6 bg-transparent" />
                <img src={Vector4} alt="logo" className="w-6 bg-transparent" />
                <img src={Vector5} alt="logo" className="w-6 bg-transparent" />
                </div>
            </div>
            <div className="flex items-center py-8">
            <p className="text-gray-400 text-md font-light">Terms of Use</p>
            <p className="text-gray-400 text-md font-light ml-4">Privacy |Policy</p>
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <p className="text-white text-sm font-light bg-gray-300 py-1 px-3">DMCA</p>
                    <p className="text-white text-sm font-light bg-gray-600 py-1 px-3">PROTECTED</p>
                </div>
                <div className="flex items-center">
                    <img alt="flag" src={flag}/>
                    <p className="px-2 text-white font-light text-md">English</p>
                     <img src={Vector7} alt="img" className="bg-transparent"/>
                </div>
            </div>
        </div>
    )
}