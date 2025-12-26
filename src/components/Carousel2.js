import { useState, useEffect } from "react";
import twitter from "../../src/assets/twitterIcon.png";
import youtube from "../../src/assets/youtubeIcon.png";
import insta from "../../src/assets/instaIcon.png";
import fb from "../../src/assets/fbIcon.png";

const cards = [
  {
    id: 1,
    title: "Card 1",
    sub: "Arash Pourhabib",
    handle: "@arashhabibi",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eget Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer non sapien.",
    img: twitter,
    color: "#71719A",
  },
  {
    id: 2,
    title: "Card 2",
    sub: "Jane Doe",
    handle: "@janedoe",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer non sapien.",
    img: youtube,
    color: "#D9AE89",
  },
  {
    id: 3,
    title: "Card 3",
    sub: "John Smith",
    handle: "@johnsmith",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vel ligula Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer non sapien.",
    img: insta,
    color: "#765070",
  },
  {
    id: 4,
    title: "Card 4",
    sub: "Alice Cooper",
    handle: "@alicecooper",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer non sapien Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer non sapien.",
    img: fb,
    color: "#71719A",
  },
  {
    id: 5,
    title: "Card 5",
    sub: "Bob Marley",
    handle: "@bobmarley",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nec eros Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer non sapien.",
    img: twitter,
    color: "#D9AE89",
  },
];

export default function Carousel2() {
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => {
        let next = prev + direction;

        if (next > cards.length - 3) {
          setDirection(-1);
          next = prev - 1;
        } else if (next < 0) {
          setDirection(1);
          next = prev + 1;
        }

        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [direction]);

  return (
    <div className="overflow-hidden w-full bg-white">
      <div
        className="flex transition-transform duration-500 bg-white"
        style={{ transform: `translateX(-${(startIndex * 100) / 3}%)` }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex-shrink-0 w-1/3 m-2 rounded-lg overflow-hidden border bg-white"
          >
            {/* Top colored section with lorem ipsum */}
            <div className="p-1 text-white h-64 flex bg-gray-200">
              <p className="p-4 text-xl rounded rounded-lg" style={{backgroundColor:card.color}}>{card.text}</p>
            </div>

            {/* Bottom white section with heading, subheading, and right image */}
            <div className="bg-gray-200 p-4 flex justify-between items-center h-16 ">
              <div className="flex flex-col">
                <h2 className="text-md font-bold text-gray-800 bg-gray-200">{card.title}</h2>
                <p className="text-sm text-gray-500 bg-gray-200">{card.sub}</p>
              </div>
              <img src={card.img} alt="icon" className="w-12 h-12 bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
