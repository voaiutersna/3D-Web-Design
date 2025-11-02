import Navbar from "../components/Navbar";
import Spline from "@splinetool/react-spline"

export default async function Model2(){
    await new Promise((resolve) => setInterval(resolve, 3500));
    return(
        <main>
            <Navbar></Navbar>
        </main>
    )
}