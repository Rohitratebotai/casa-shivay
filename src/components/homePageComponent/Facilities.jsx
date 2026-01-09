import { FaBed, FaChild, FaSwimmingPool, FaTree, FaEye } from "react-icons/fa";
import { MdBathroom, MdElderly, MdCheckCircle } from "react-icons/md";
import { GiCampingTent, GiIsland, GiFruitTree } from "react-icons/gi";
import { GiWaterPolo } from "react-icons/gi";
import { WiDaySunny } from "react-icons/wi";
import { LuTreePalm } from "react-icons/lu";
import { TbAirConditioning } from "react-icons/tb";

const usp = [
  { id: 1, title: "Private Pool", icon: <FaSwimmingPool className="h-10 w-10 text-gray-700" /> },
  { id: 2, title: "Lawn", icon: <LuTreePalm className="h-10 w-10 text-gray-700" /> },
  { id: 3, title: "Gazebo", icon: <GiFruitTree className="h-10 w-10 text-gray-700" /> },
  { id: 4, title: "River View", icon: <GiWaterPolo className="h-10 w-10 text-gray-700" /> },
  { id: 5, title: "AC", icon: <TbAirConditioning className="h-10 w-10 text-gray-700" /> },
];

const amenities = [
  "Lawn", "Private Pool", "Balcony/Terrace", "Indoor/Outdoor Games", "Wi-Fi",
  "AC", "TV", "Music System/Speaker", "CCTV", "Refrigerator", "Parking",
  "Water Purifier", "Wardrobe", "Extra Mattress", "Towels",  "Fire Extinguisher", "Geyser", "Toiletries", "Projector"
];

export function Facilities() {
  return (
    <div className="text-center px-4 md:px-20 lg:px-40 py-10">

      {/* USP Section */}
      {/* <h1  className="uppercase text-center text-3xl sm:text-4xl font-light mb-8 text-gray-800 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-sky-500 after:mx-auto after:mt-3 after:rounded-full">
        USP&apos;s
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-16">
        {usp.map((item) => (
          <div key={item.id} className="p-6 flex flex-col items-center rounded-2xl shadow-lg bg-[#FFFEEC]">
            {item.icon}
            <h3 className="mt-3 font-medium">{item.title}</h3>
          </div>
        ))}
      </div> */}

      {/* Amenities Section */}
      <h1 className="uppercase text-center text-3xl sm:text-4xl font-light mb-8 text-gray-800 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-sky-500 after:mx-auto after:mt-3 after:rounded-full">
        Amenities
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {amenities.map((amenity, index) => (
          <div key={index} className="p-4 rounded-xl shadow-md flex items-center justify-center bg-[#FFFEEC]">
            <p className="text-sm font-medium text-gray-700">{amenity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
