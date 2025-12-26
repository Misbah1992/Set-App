import Vector from "../../src/assets/Vector.png";


function Review() {
    return (
        <div style={{backgroundColor:"#F5F5F5",marginTop:'-20%'}} className="m-12 p-12 rounded rounded-xl">
         <img 
                   src={Vector} 
                   alt="logo" 
                   className="w-16 bg-transparent mt-12"
                 />
                 <p className="bg-transparent text-5xl font-normal my-12">Superpowers starting $9.99/month. <br/>Free for 7 days.</p>
                 <div className="flex items-center gap-2 bg-transparent mb-12">
                    <p className="text-md font-light rounded text-white px-6 py-3">Get started now</p>
                    <p className="text-md font-light rounded bg-transparent border border-1  px-6 py-3">More about Setapp</p>
                 </div>
        </div>
    )
}

export default Review