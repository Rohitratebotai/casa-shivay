import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import d_img1 from "../../assets/img_18.jpg"; // Corrected the file path
import p_img5 from "../../assets/img_17.jpg";
import s_img from "../../assets/img_26.jpg";

const rooms = [
	{
		// name: "Delux Room Ground Level",
		description:
			"Spacious and welcoming, this ground-level deluxe room offers easy access without stairs, perfect for guests seeking convenience and comfort. Features a queen-size bed, relaxing ambiance, and all the essentials for a pleasant stay.",
		amenities: ["Queen Size Bed", "Free WiFi", "Smart TV"],
		images: [p_img5],
		category: "Budget-Friendly",
	},
	{
		// name: "Delux Rooms Level 1",
		description:
			"Located on the first floor, these deluxe rooms provide a quiet retreat with cozy furnishings and budget-friendly comfort. Ideal for travelers who appreciate a touch of privacy and charm above street level.",
		amenities: ["Queen Size Bed", "Free WiFi", "Non Attached Bathroom"],
		images: [d_img1],
		category: "Budget-Friendly",
	},
	{
		// name: "Suite Level 1",
		description:
			"A more spacious and refined option on the first floor, the suite offers extra room to unwind, stylish decor, and added comfort — perfect for couples or guests seeking an elevated stay experience.",
		amenities: ["Queen Size Bed", "Free WiFi", "Non Attached Bathroom"],
		images: [s_img],
		category: "Budget-Friendly",
	},
];

export function Accommodation() {
	const navigate = useNavigate();
	const [filteredRooms, setFilteredRooms] = useState(rooms);
	const [activeCategory, setActiveCategory] = useState("All");

	const filterRooms = (category) => {
		setActiveCategory(category);
		if (category === "All") {
			setFilteredRooms(rooms);
		} else {
			setFilteredRooms(rooms.filter((room) => room.category === category));
		}
	};

	const roomNavi = () => {
		window.open("#", "_blank");
	};

	return (
		<div className="px-4 sm:px-8 md:px-20 lg:px-40 mb-20">
			<h1 className="uppercase text-center text-3xl sm:text-4xl font-light mb-8 text-gray-800 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-sky-500 after:mx-auto after:mt-3 after:rounded-full">
				Accommodation
			</h1>

			{/* Filter Buttons */}

			<div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
				{filteredRooms.map((room, index) => (
					<div
						key={index}
						className="bg-[#FFFEEC] rounded-lg shadow-lg overflow-hidden flex flex-col h-full transition-transform transform hover:scale-105"
					>
						{/* Room Image */}
						<div className="relative h-48 sm:h-56 md:h-64 lg:h-90">
							<img
								src={room.images[0]} // Display the first image of the room
								alt={room.name}
								className="w-full h-full object-cover"
							/>
							{/* <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-[#FFFEEC] text-xs sm:text-sm px-3 py-1 rounded">
								{room.name}
							</div> */}
						</div>

						{/* Room Details */}
						<div className="p-4 sm:p-4 flex-grow">
							<h3 className="text-lg space-x-1  text-center uppercase sm:text-xl font-semibold text-gray-800 ">
								{room.name}
							</h3>
							{/* <p className="text-gray-600 text-xs sm:text-sm mb-4">
								{room.description || "No description available."}
							</p> */}

							{/* Room Amenities */}
							{/* <div className="mb-4">
								<h4 className="text-gray-800 font-medium mb-2 text-sm sm:text-base">
									Room Amenities
								</h4>
								<ul className="flex flex-wrap gap-2">
									{room.amenities?.map((amenity, i) => (
										<li
											key={i}
											className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full"
										>
											{amenity}
										</li>
									)) || (
										<li className="text-gray-500 text-xs">
											No amenities listed.
										</li>
									)}
								</ul>
							</div> */}
						</div>

						{/* View More Button */}
						{/* <div className="p-4">
							<button
								className="w-full bg-[#29b497] text-[#FFFEEC] py-2 rounded-lg hover:bg-[#218a78] transition-all text-sm sm:text-base"
								onClick={roomNavi} // Navigates to /room
							>
								View More
							</button>
						</div> */}
					</div>
				))}
			</div>
		</div>
	);
}
