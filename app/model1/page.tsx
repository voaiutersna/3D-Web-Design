import Navbar from "../components/Navbar";
import Spline from "@splinetool/react-spline"

export default async function Model1(){
    await new Promise((resolve) => setInterval(resolve, 3500));
    return(
        <main className="bg-[#1B1B1B] w-screen h-screen">
            <div>
                <Navbar></Navbar>
            </div>
            <Spline scene="https://prod.spline.design/yTRT9ypZBoEjrtBG/scene.splinecode"></Spline>
        </main>
    )
}