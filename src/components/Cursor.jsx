import { useEffect, useRef } from 'react'
import gsap from 'gsap';

export default function BlurryCursor({isActive}) {
    const mouse = useRef({x: 0, y: 0});
    const delayedMouse = useRef({x: 0, y: 0});
    const circle = useRef();
    
    const size = isActive ? 30 : 15;

    useEffect( () => {
        animate();
        window.addEventListener("mousemove", manageMouseMove);
        return () => {
            window.removeEventListener("mousemove", manageMouseMove);
        }
    }, [isActive])

    const manageMouseMove = (e) => {
        const { clientX, clientY } = e;
        mouse.current = {
            x: clientX,
            y: clientY
        }
    }

    const lerp = (x, y, a) => x * (1 - a) + y * a;

    const animate = () => {
        const { x, y } = delayedMouse.current;

        delayedMouse.current = {
            x: lerp(x, mouse.current.x, 0.075),
            y: lerp(y, mouse.current.y, 0.075)
        }

        moveCircle(delayedMouse.current.x, delayedMouse.current.y);
        window.requestAnimationFrame(animate);
    }

    const moveCircle = (x, y) => {
        gsap.set(circle.current, {x, y, xPercent: -50, yPercent: -50})
    }

    useEffect( () => {
        animate();
        window.addEventListener("mousemove", manageMouseMove);
        return () => {
            window.removeEventListener("mousemove", manageMouseMove);
        }
    }, [])

    return (
        <div className='relative'>
            <div 
                style={{
                    backgroundColor: "#BCE4F2",
                    width: size,
                    height: size,
                    filter: `blur(${isActive ? 3 : 0}px)`,
                    transition: `height 0.3s ease-out, width 0.3s ease-out, filter 0.3s ease-out`
                }}
                className='top-0 left-0 fixed rounded-full pointer-events-none' 
                ref={circle}
            />
        </div>
    )
}