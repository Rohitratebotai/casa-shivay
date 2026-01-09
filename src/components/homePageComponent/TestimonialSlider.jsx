import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import { MdOutlineNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";
import img1 from '../../assets/img_10.jpg';
import img2 from '../../assets/img_13.jpg'
import img3 from '../../assets/img_15.jpg'
import img4 from '../../assets/img_17.jpg'
import img5 from '../../assets/img_19.jpg'
import img6 from '../../assets/img_20.jpg'
import img7 from '../../assets/img_21.jpg'
import img8 from '../../assets/img_22.jpg'
import img9 from '../../assets/img_23.jpg'
import img10 from '../../assets/img_24.jpg'
import logo from '../../assets/logo.png';

const TestimonialSlider = () => {
    const data = [
        { icon: logo, review: "Excellent sevice, it has fully setup kitchen, all rooms are AC, the care taker is very humble,location is good, in nutshell , every thing is good we friends enjoyed every bit of stay. We can plan again", clientName: 'Anisha Agrawal', thumbnail: img1, rating: 4.5 },
        { icon: logo, review: "Had a wonderful stay. The place has been tastefully and thoughtfully designed with an amazing view. Our caretaker Laxman went out of his way to make sure that we were taken care of well.", clientName: 'Prerna Ferreira', thumbnail: img2, rating: 5 },
        { icon: logo, review: "The caretaker, helping staff were extremely helpful and polite.If you are looking for a villa in Tattva Life, this is the one to go for.", clientName: 'Shekhar Prasad', thumbnail: img3, rating: 4.7 },
        // { icon: logo, review: "The stay was very pleasant, everything was very clean , the pool is maintained and the care taker is takes care of everything and is very helpful.", clientName: 'Shatayu', thumbnail: img1, rating: 4.5 },
        { icon: logo, review: "Location is beautiful with all amenities available, specially host Laxman available with all needs being full filled. One must visit for relaxing and peace of mind between this beautiful property surrounded buy nature.", clientName: 'Ashish', thumbnail: img4, rating: 4.8 },
        { icon: logo, review: "Had a pleasant stay. Villa was well maintained and has all the amenities.👍👍", clientName: 'Marci', thumbnail: img5, rating: 5 },
        { icon: logo, review: "I had a wonderful stay with my Friends. The villa is wonderful with almost everything that you may need, including a lovely kitchen with all accessories attached to a big living room and balcony area, 3 bedrooms with attached washrooms, a small U shaped swimming pool and a garden area for outdoor games.", clientName: 'Sameedha Salvi', thumbnail: img6, rating: 5 },
        { icon: logo, review: "The overall experience of staying at Casa Shivay and spending a holiday here was truly delightful and satisfying.The 3 bedrooms and bathrooms are spacious, extremely clean, and well-maintained.The view of nature from the bedrooms is refreshing and soothing.", clientName: 'vijay telawade', thumbnail: img7, rating: 5 },
        { icon: logo, review: "We stayed at Casa Shivay, Karjat yesterday and overall, it was a pleasant experience. The property overlooks a river, which adds to the charm, though unfortunately, the river was dry during our visit, so the view didn’t quite live up to expectations.", clientName: 'Aniket Mishra', thumbnail: img8, rating: 5 },
        { icon: logo, review: "I must say, it was an absolutely incredible experience! The villa was impeccably clean and exquisitely beautiful. Moreover, they have ample parking space and the atmosphere is simply heavenly. The villa boasts a breathtaking view, especially during the monsoon season, and there are absolutely no restrictions whatsoever. ", clientName: 'Divasha Shahu', thumbnail: img9, rating: 5 },
        { icon: logo, review: "Casa Shivay, provides a stunning view that created the perfect atmosphere for special moments. The living room was very cozy and it turned into a centre of laughter with energetic card and jenga games. This place gave promising special nights under the stars. Overall, each second turned into a central memory inside the villa and it was a perfect place for a getaway with my family", clientName: 'Divasha Shahu', thumbnail: img10, rating: 5 },
    ];

    return (
        <div className=''>
            <div className=''>
                <div className='flex flex-col items-center justify-center py-14'>
                    <h1 className="text-center uppercase text-3xl sm:text-4xl font-light mb-8 text-gray-800 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-sky-500 after:mx-auto after:mt-3 after:rounded-full">
                        Hear What Our Happy Guests Are Saying
                    </h1>
                    <a
                        href="https://www.google.com/travel/search?q=Casa%20Shivay&g2lb=4965990%2C72317059%2C72414906%2C72471280%2C72485658%2C72560029%2C72573224%2C72647020%2C72686036%2C72803964%2C72882230%2C72958624%2C73059275%2C73064764%2C73107089%2C73169520%2C73192290%2C73198316&hl=en-IN&gl=in&cs=1&ssta=1&ts=CAEaKwopEicyJTB4Mzk2YjM3ODkzOGI0YjIzNToweDgwM2QxZDFkNDNlYjI5MTY&qs=CAEyFENnc0lsdEtzbjlTang1NkFBUkFCOAI&ap=ugEHcmV2aWV3cw&ictx=111&ved=0CAAQ5JsGahcKEwiA6uqU-PuRAxUAAAAAHQAAAAAQBA"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block bg-[#576238] text-[#FFFEEC] px-6 py-2 rounded-lg shadow-md hover:bg-sky-700 transition"
                    >
                        Write a Review for Us
                    </a>
                </div>
            </div>
            <div className="relative w-full px-4 sm:px-6 lg:px-10 pb-10 ">
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                    spaceBetween={10}
                    slidesPerView={1}
                    navigation={{ nextEl: '.NextElement', prevEl: '.PrevElement' }}
                    autoplay={{ delay: 2500, disableOnInteraction: false }}
                    breakpoints={{
                        468: { slidesPerView: 2, spaceBetween: 15 },
                        768: { slidesPerView: 2, spaceBetween: 20 },
                        1024: { slidesPerView: 4, spaceBetween: 30 }
                    }}
                    className="w-full"
                >
                    {data.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="w-full max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl border-2 bg-[#576238] shadow-lg rounded-lg p-4 lg:p-6 flex flex-col gap-4 transform transition duration-300 h-[300px] md:h-[350px]">
                                {/* Logo Section */}
                                <div className="flex items-center gap-3">
                                    <img className="w-12 h-12 md:w-16 md:h-16 border rounded-full bg-black" src={logo} alt="Logo" />
                                </div>

                                {/* ⭐ Rating Section */}
                                <div className="flex items-center gap-1 text-yellow-500">
                                    {Array.from({ length: 5 }, (_, i) => (
                                        <span key={i}>{i + 1 <= Math.floor(item.rating) ? '★' : '☆'}</span>
                                    ))}
                                    <span className="text-[#FFFEEC] text-sm">({item.rating})</span>
                                </div>

                                {/* Review Text */}
                                <p className="text-sm text-[#FFFEEC] lg:text-lg leading-relaxed">
                                    {item.review.substring(0, 80)}...
                                </p>

                                {/* Client Info */}
                                <div className="flex items-center justify-between border-t pt-3">
                                    <p className="font-medium text-sm lg:text-base text-[#FFFEEC]">{item.clientName}</p>
                                    <img className="w-10 h-10 lg:w-14 lg:h-14 rounded-full border" src={item.thumbnail} alt="Client Image" />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className='absolute top-1/2 left-0 right-0 z-20 flex justify-between items-center px-1 md:px-5 transform -translate-y-1/2'>
                    <div className='PrevElement flex text-xl md:text-2xl border justify-center items-center bg-[#FFFEEC] cursor-pointer h-10 w-10 md:h-14 md:w-14 rounded-full text-black'>
                        <GrFormPrevious />
                    </div>
                    <div className='NextElement flex text-xl md:text-2xl border justify-center items-center bg-[#FFFEEC] cursor-pointer h-10 w-10 md:h-14 md:w-14 rounded-full text-black'>
                        <MdOutlineNavigateNext />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TestimonialSlider;
