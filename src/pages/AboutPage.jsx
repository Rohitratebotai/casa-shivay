
import { AboutUs } from "../components/homePageComponent/AboutUs"
import VideoSection from "../components/VideoSection"

export function AboutPage() {
    return (
        <section>
            <section className="py-24">
                {/* About us component */}
                <div>
                    <AboutUs />
                </div>
                {/* video section  */}
                <div>
                    {/* <VideoSection /> */}
                </div>
            </section>
        </section>
    )
}