import gsap from 'gsap';
import React, { useLayoutEffect } from 'react'
const Loader = () => {

    useLayoutEffect(() => {
        const overlay = document.getElementById("id");
        const hide = () => overlay.classList.add("hidden");
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            hide();
            return;
        }
        const tween = gsap.to(".loader", {scale: 0, delay: 1, duration: 0.5, onComplete: hide});
        return () => tween.kill();
    }, []);

    return (
        <div>
            <div id='id' className='w-screen h-screen     fixed top-0 z-50  flex bg-white dark:bg-bg-dark justify-center items-center'>
                <div id='demo' className=" loader lava-lamp ">
                    <div className="bubble"></div>
                    <div className="bubble1"></div>
                    <div className="bubble2"></div>
                    <div className="bubble3"></div>
                </div>
            </div>
        </div>
    )
}
export default Loader