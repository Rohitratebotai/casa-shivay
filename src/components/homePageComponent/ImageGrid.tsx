import { useEffect, useState } from 'react';
import img1 from '../../assets/img_20.jpg'
import img2 from '../../assets/img_5.jpg'
import img3 from '../../assets/img_12.jpg'
import img4 from '../../assets/img_3.jpg'

const ImageGrid = () => {
    const [ImgId, setImgId] = useState(0)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth < 768)
        }

        checkScreenSize() // check initially
        window.addEventListener('resize', checkScreenSize)

        return () => window.removeEventListener('resize', checkScreenSize)
    }, [])

    const images = [
        {
            id: 0,
            bgimg: img2,
            title: "Serenity Blue",
            description:
                "Dive into pure relaxation at our crystal-clear waters, where every swim feels like a private escape into tranquility.",
        },
        {
            id: 1,
            bgimg: img1,
            title: "Whispering Streams",
            description:
                "Let the gentle flow of the river surround you with peace — a natural sanctuary perfect for quiet reflection and harmony.",
        },
        {
            id: 2,
            bgimg: img3,
            title: "The Haven",
            description:
                "A graceful gazebo tucked within lush gardens, offering the perfect space for sunrise meditations or starlit conversations.",
        },
        {
            id: 3,
            bgimg: img4,
            title: "Signature Comforts",
            description:
                "Indulge in curated luxuries designed to make your stay unforgettable — where elegance meets the warmth of home.",
        },
    ];


    if (isMobile) {
        return <div></div>
    }

    const handleChange = (id: number) => {
        console.log(id, "Image changed")
        setImgId(id)
    }

    return (
        <section className="py-20  flex flex-col justify-center items-center">
            <div className=" w-full h-[70vh] flex justify-center items-center">
                <div className='relative w-[80%] h-[80vh] grid grid-cols-4 bg-[#FFFEEC]'>
                    <img className='inset-0 w-full h-full object-cover absolute transition duration-200 ease-in-out' src={images[ImgId].bgimg} alt="BackgroundImage" />
                    {
                        images?.map((image, index) => {
                            return (
                                <>
                                    <div onMouseOver={() => handleChange(image.id)} key={index} className="   group cursor-pointer relative w-full h-full flex justify-center items-center">
                                        {/* <img src={image.bgimg} alt="Image" className="w-full h-full object-cover" /> */}
                                        <div className="absolute top-0 left-0 w-full h-full bg-transparent group-hover:bg-gray-200 group-hover:opacity-85 "></div>
                                        <div className="z-10 absolute top-0 left-0 w-full h-full flex flex-col justify-end  group-hover:justify-center items-center text-[#FFFEEC] group-hover:text-[#080808] p-4 gap-6 font-normal">
                                            <h1 className="text-3xl text-center  font-[1.14583vw] ">{image.title}</h1>
                                            <p className="text-base text-center hidden group-hover:block">{image.description}</p>
                                        </div>
                                    </div>
                                </>
                            )
                        })
                    }
                </div>
            </div>
        </section>
    )
}

export default ImageGrid