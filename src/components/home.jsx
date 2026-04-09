import wall from "../assets/wall1.avif";
import Calendar from "./calender";

function Home() {
    return (
        <div
            className="h-screen w-screen bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url(${wall})`,
            }}
        >
            <div
                className="
        min-w-[300px]
          absolute top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2

          h-1/2 w-[75%]          /* 📱 below sm: wider */
          
          sm:w-1/2 sm:h-[65%]   /* 💻 >= sm: increase height */
          lg:h-[75%]            /* bigger screens → even taller */
        "
            >
                <Calendar />
            </div>
        </div>
    );
}

export default Home;