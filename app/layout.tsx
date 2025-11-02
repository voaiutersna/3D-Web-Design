import Link from "next/link"
import "./globals.css";
import Navbar from "../app/components/Navbar.tsx"

export default function layout({children}){
    return(
        <html>
            <body>
                <nav>
                    <div>
                        {/* <Navbar /> */}
                    </div>
                </nav>
                <div>
                {children}
                </div>
            </body>
        </html>
    )
}