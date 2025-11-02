import Spline from "@splinetool/react-spline";
import Navbar from "../components/Navbar";

export default async function Robot() {
    await new Promise((resolve) => setInterval(resolve, 3500));
  return (
    <main className="bg-[#E3E3E3] min-h-screen pt-16">
      {/* ให้ navbar กลืนสีเดียวกับพื้นหลัง */}
      <div className="bg-inherit">
        <Navbar />
      </div>
      <div className="absolute left-10 top-1/2 -translate-y-1/2 text-left text-black">
        <div className="text-3xl font-bold">NEXT BOT</div>
        <p className="text-lg text-shadow-2xs">
            This bot can tracking your cursor,Try it
        </p>
      </div>

      {/* ถ้า navbar สูง ~64px กำหนดพื้นที่ที่เหลือให้ Spline */}
      <div className="w-full h-[calc(100vh-64px)]">
        <Spline
          scene="https://prod.spline.design/ar7v-yxtm43ssZSl/scene.splinecode"
          className="w-full h-full"
        />
      </div>
    </main>
  );
}
