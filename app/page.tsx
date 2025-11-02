"use client"
import Spline from "@splinetool/react-spline"
import Navbar from "./components/Navbar"
export default function main() {
  new Promise((resolve) => setInterval(resolve, 2500));
  return (
    <>
      <div className="custom-dark-navbar">
        <Navbar />
      </div>
      <div className="relative w-screen h-screen bg-black">
        <div className="absolute left-10 top-1/2 -translate-y-1/2 text-left text-white ">
          <h1 className="text-4xl font-bold">Whiskey,Full stack developer</h1>
          <p className="text-lg">
            This is my first time to add 3D Model into website<br />
            Hope you like it, Thanks you
          </p>
        </div>
        <Spline scene="https://prod.spline.design/st62znkexGbqsfo0/scene.splinecode" />
      </div>
    </>
  )
}