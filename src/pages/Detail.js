import Carousel from "../components/Carousel"
import caraImg1 from "../../src/assets/caraImg1.png"
import twitter from "../../src/assets/twitterIcon.png"
import youtube from "../../src/assets/youtubeIcon.png"
import insta from "../../src/assets/instaIcon.png"
import fb from "../../src/assets/fbIcon.png"
import Carousel2 from "../components/Carousel2"


function Detail() {
    const image = [caraImg1, caraImg1]
    return (
        <div className="bg-white p-12 " style={{paddingBottom:"25%"}}>
           
            <Carousel images={image} />
            
            <div className="flex justify-between bg-white my-12 mt-24">
                <p className="bg-white text-4xl font-bold">Setapp in your words.</p>
                <p className="bg-white text-lg font-light">What do you say how Setapp <br />powers you app</p>
                <div className="bg-white flex gap-2">
                    <img src={twitter} alt="logo" className="w-12 bg-white" />
                    <img src={youtube} alt="logo" className="w-12 bg-white" />
                    <img src={insta} alt="logo" className="w-12 bg-white" />
                    <img src={fb} alt="logo" className="w-12 bg-white" />
                </div>
            </div>
            
            <Carousel2/>
            
        </div>
    )
}

export default Detail