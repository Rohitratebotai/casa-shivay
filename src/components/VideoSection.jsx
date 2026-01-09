import React from 'react';
// import video1 from '../assets/banner_video.mp4'
// import video2 from '../assets/Delux room level 1 .mov'
// import video3 from '../assets/ground level bedroom .mov'
// import video4 from '../assets/suitRoom.mov'

const VideoSection = () => {
    const videos = [
        {
            id: 1,
            title: "Luxury Dining Experience",
            description: "Elegant dining spaces with perfect ambiance",
            videoUrl: video1,
            category: "Dining"
        },
        {
            id: 2,
            title: "Premium Interiors",
            description: "Beautiful interior designs and architecture",
            videoUrl: video2,
            category: "Design"
        },
        {
            id: 3,
            title: "Cozy Bedrooms",
            description: "Comfortable and stylish bedroom designs",
            videoUrl: video3,
            category: "Bedroom"
        },
        {
            id: 4,
            title: "Living Spaces",
            description: "Modern living rooms with perfect lighting",
            videoUrl: video4,
            category: "Living"
        }
    ];

    return (
        <div className="py-20 min-h-screen">
            <div className="w-full mx-auto px-14">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-black mb-6">
                        Interior <span className="text-amber-400">Showcase</span>
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Explore stunning interior designs and architectural beauty
                    </p>
                </div>

                {/* Video Grid - Exact Same Layout as Image */}
                <div className="grid grid-cols-1  lg:grid-cols-2 gap-2 md:gap-8 w-full md:px-10 mx-auto
                 md:[&>*]:p-6 [&>*]:p-1 md:[&>*]:rounded-xl     [&>*]:rounded-xs       /* defaults for all children */
    [&>*:nth-child(1)]:place-self-end
    [&>*:nth-child(2)]:place-self-start
    [&>*:nth-child(3)]:place-self-end
    [&>*:nth-child(4)]:place-self-start
                ">

                    {/* Top Left - Medium Rectangle */}
                    <div className="group relative self-end bg-gradient-to-br from-[var(--color-nav-fixed)] to-[var(--color-nav-fixed)] rounded-xl overflow-hidden shadow-xl hover:shadow-amber-500/20 transform hover:scale-105 transition-all duration-500 lg:border lg:border-gray-700 border w-[38vw] border-gray-700 aspect-[3/4] md:aspect-[4/3]">

                        <div className="relative h-full overflow-hidden">
                            <video
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                autoPlay
                                muted
                                loop
                                playsInline
                            >
                                <source src={videos[0].videoUrl} type="video/mp4" />
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>

                    </div>

                    {/* Top Right - Tall Rectangle */}
                    <div className="group relative bg-gradient-to-br from-[var(--color-nav-fixed)] to-[var(--color-nav-fixed)] rounded-xl overflow-hidden shadow-xl hover:shadow-blue-500/20 transform hover:scale-105 transition-all duration-500 border w-[30vw] lg:border lg:border-gray-700 border-gray-700 aspect-[3/4] md:aspect-[3.8/4]">

                        <div className="relative h-full overflow-hidden">
                            <video
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                autoPlay
                                muted
                                loop
                                playsInline
                            >
                                <source src={videos[1].videoUrl} type="video/mp4" />
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>

                        <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-400/50 transition-all duration-300"></div>
                    </div>

                    {/* Top Right - Tall Rectangle */}
                    <div className="group relative bg-gradient-to-br from-[var(--color-nav-fixed)] to-[var(--color-nav-fixed)] rounded-xl overflow-hidden shadow-xl hover:shadow-blue-500/20 transform hover:scale-105 transition-all duration-500 border w-[30vw] lg:border lg:border-gray-700 border-gray-700 aspect-[3/4] md:aspect-[3.8/4]">
                        <div className="relative h-full overflow-hidden">
                            <video
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                autoPlay
                                muted
                                loop
                                playsInline
                            >
                                <source src={videos[2].videoUrl} type="video/mp4" />
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>

                        <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-400/50 transition-all duration-300"></div>
                    </div>

                    <div className="group relative self-end bg-gradient-to-br from-[var(--color-nav-fixed)] to-[var(--color-nav-fixed)] rounded-xl overflow-hidden shadow-xl hover:shadow-amber-500/20 transform hover:scale-105 transition-all duration-500 lg:border lg:border-gray-700 border w-[38vw] border-gray-700 aspect-[3/4] md:aspect-[4/3]">
                        <div className="relative h-full overflow-hidden">
                            <video
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                autoPlay
                                muted
                                loop
                                playsInline
                            >
                                <source src={videos[3].videoUrl} type="video/mp4" />
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>

                        <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-amber-400/50 transition-all duration-300"></div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default VideoSection;