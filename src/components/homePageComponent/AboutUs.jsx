import { TiTick } from "react-icons/ti";

export function AboutUs() {
  return (
    <div className="px-4 md:px-10 lg:px-20 xl:px-40">
      <div className="text-center font-sans">
        <h1 className="text-3xl font-light mb-8">ABOUT US</h1>

        <div className="text-left font-light text-sm md:text-base lg:text-lg leading-relaxed space-y-4">
          <p>
            Tucked away in the quiet village of <strong>Pinglas, Karjat</strong>, <strong>Casa Shivay</strong> is a slow-life escape surrounded by lush greenery between the Matheran and Bhimashankar hills—about <strong>18 km from Karjat town</strong>. From its slightly elevated perch you’ll enjoy soothing hill views and the gentle murmur of a nearby stream—perfect for switching off from city chaos.
          </p>

          <div className="px-4 md:px-8 lg:px-10 pb-5">
            {/* Quick perks */}
            <div className="flex items-start mt-2">
              <TiTick className="text-green-500 mt-1" />
              <span className="ml-2">
                3 spacious, air-conditioned bedrooms with private bathrooms & attached balconies (river/mountain views).
              </span>
            </div>
            <div className="flex items-start mt-2">
              <TiTick className="text-green-500 mt-1" />
              <span className="ml-2">
                Semi-circle plunge pool for leisurely dips with scenic vistas.
              </span>
            </div>
            <div className="flex items-start mt-2">
              <TiTick className="text-green-500 mt-1" />
              <span className="ml-2">
                Living & dining areas, TV lounge seating, and a kitchenette (fridge & microwave).
              </span>
            </div>
            <div className="flex items-start mt-2">
              <TiTick className="text-green-500 mt-1" />
              <span className="ml-2">
                Outdoors: well-kept lawn, gazebo seating, and barbecue corners for alfresco chats or bonfire evenings.
              </span>
            </div>

            {/* Villa Highlights & Facilities */}
            <h2 className="text-xl md:text-2xl font-light mt-8 mb-3">Villa Highlights & Facilities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ul className="list-disc list-inside space-y-1">
                <li>3 queen-bed bedrooms with en-suite bathrooms</li>
                <li>Attached balconies: river / mountain views</li>
                <li>Semi-circle plunge pool</li>
                <li>Living & dining areas</li>
              </ul>
              <ul className="list-disc list-inside space-y-1">
                <li>Kitchenette with fridge & microwave</li>
                <li>Gazebo seating & barbecue corners</li>
                <li>Manicured lawn & open sit-outs</li>
                <li>TV & indoor seating for groups</li>
              </ul>
            </div>

            {/* Amenities at a Glance */}
            <h2 className="text-xl md:text-2xl font-light mt-8 mb-3">Amenities at a Glance</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ul className="list-disc list-inside space-y-1">
                <li>Air-conditioned rooms & interiors</li>
                <li>Free on-site parking & private entrance</li>
                <li>Non-smoking property</li>
                <li>Rooftop terrace with seating</li>
                <li>Gated community with 24×7 surveillance</li>
              </ul>
              <ul className="list-disc list-inside space-y-1">
                <li>Closets in every bedroom</li>
                <li>Energy-efficient appliances</li>
                <li>Wi-Fi access</li>
                <li>Kitchenette basics (fridge & microwave)</li>
                <li>Daily housekeeping & caretaker support</li>
              </ul>
            </div>

            {/* Experience */}
            <h2 className="text-xl md:text-2xl font-light mt-8 mb-3">The Experience</h2>
            <p>
              Set among undulating hills with a tranquil stream nearby, Casa Shivay offers calm, clean, and cozy living—often praised for homely meals (on request), thoughtful hosting for all age groups, and 9+/10-style guest ratings for cleanliness, comfort, and hospitality.
            </p>

            {/* Nearby & Travel */}
            <h2 className="text-xl md:text-2xl font-light mt-8 mb-3">Nearby Attractions & Travel Info</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ul className="list-disc list-inside space-y-1">
                <li>Kothaligad Fort – ~8 km (scenic treks & sunsets)</li>
                <li>Karjat Railway Station – ~20 km</li>
                <li>Solanpada Dam – ~8 km</li>
                <li>Bhivpuri Waterfall – ~10–12 km (easy 20–30-min trek)</li>
              </ul>
              <ul className="list-disc list-inside space-y-1">
                <li>Palasdhari Waterfall – ~3 km from Karjat Station</li>
                <li>Kondana Caves & Waterfall – ~11–15 km</li>
                <li>Zenith Waterfall – ~12–14 km</li>
                <li>Bekare Falls – ~15 km (quiet, forested trail)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
