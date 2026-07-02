import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import FirstPage from "./FirstPage"
import SecondPage from "./SecondPage"

gsap.registerPlugin(ScrollTrigger)

function Hero() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!containerRef.current) return

        const boxes = gsap.utils.toArray(".box")

        gsap.to(boxes, {
            xPercent: -100 * (boxes.length - 1),

            ease: "none",

            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",

                end: () =>
                    "+=" + window.innerWidth * (boxes.length - 1),

                scrub: true,
                pin: true,
            }
        })

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill())
        }
    }, [])

    return (
        <div
            ref={containerRef}
            className="
            h-screen
            w-full
            overflow-hidden
            "
        >

            {/* IMPORTANT */}
            <div className="flex h-full">

                <div className="box shrink-0" style={boxStyle}>
                    <FirstPage />
                </div>

                <div
                    className="
                    box
                    shrink-0
                    "
                    style={boxStyle}
                >
                    <SecondPage />
                </div>

            </div>

        </div>
    )
}

const boxStyle = {
    width: "100vw",
    height: "100vh",
}

export default Hero