import { useState } from "react";
import { useCalendar } from "../context/CalendarContext";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";
import img7 from "../assets/7.jpg";
import img8 from "../assets/8.jpg";
import img9 from "../assets/9.jpg";
import img10 from "../assets/10.jpg";
import img11 from "../assets/11.jpg";
import img12 from "../assets/12.jpg";
function CalendarHeader() {
    const { currentDate, setCurrentDate } = useCalendar();

    const [showPicker, setShowPicker] = useState(false);
    const [step, setStep] = useState("year"); // "year" | "month"

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const images = [
        img1, img2, img3, img4, img5, img6,
        img7, img8, img9, img10, img11, img12
    ];
    const monthName = currentDate.toLocaleString("default", {
        month: "long",
    });

    // 🔹 Generate years
    const years = [];
    for (let i = year - 6; i <= year + 5; i++) {
        years.push(i);
    }

    // 🔹 Months
    const months = Array.from({ length: 12 }, (_, i) =>
        new Date(0, i).toLocaleString("default", { month: "short" })
    );

    // 🔹 Handlers
    const handleYearSelect = (y) => {
        const newDate = new Date(currentDate);
        newDate.setFullYear(y);
        setCurrentDate(newDate);

        setStep("month");
    };

    const handleMonthSelect = (m) => {
        const newDate = new Date(currentDate);
        newDate.setMonth(m);
        setCurrentDate(newDate);

        setShowPicker(false);
    };

    // 🔹 Month Navigation
    const goToPrevMonth = () => {
        const newDate = new Date(currentDate);
        newDate.setMonth(month - 1);
        setCurrentDate(newDate);
    };

    const goToNextMonth = () => {
        const newDate = new Date(currentDate);
        newDate.setMonth(month + 1);
        setCurrentDate(newDate);
    };

    return (
        <div className="w-full h-full relative overflow-hidden">

            <img
                src={images[currentDate.getMonth()]}
                alt="header"
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/30"></div>

            {/* Content */}
            <div className="absolute bottom-5 left-5 text-white space-y-2">

                {/* YEAR */}
                <h1
                    onClick={() => {
                        setShowPicker(true);
                        setStep("year");
                    }}
                    className="text-5xl font-bold leading-none cursor-pointer hover:opacity-80"
                >
                    {year}
                </h1>

                {/* MONTH WITH NAV */}
                <div className="flex items-center gap-3 text-xl opacity-90">

                    {/* PREV */}
                    <button
                        onClick={goToPrevMonth}
                        className="px-2 py-1 rounded hover:bg-white/20"
                    >
                        ←
                    </button>

                    {/* MONTH */}
                    <p
                        onClick={() => {
                            setShowPicker(true);
                            setStep("month");
                        }}
                        className="cursor-pointer hover:opacity-80"
                    >
                        {monthName}
                    </p>

                    {/* NEXT */}
                    <button
                        onClick={goToNextMonth}
                        className="px-2 py-1 rounded hover:bg-white/20"
                    >
                        →
                    </button>

                </div>
            </div>

            {/* PICKER OVERLAY */}
            {showPicker && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">

                    <div className="bg-white rounded-lg p-4 w-[260px]">

                        {/* HEADER */}
                        <div className="flex justify-between items-center mb-3">
                            {step === "month" && (
                                <button
                                    onClick={() => setStep("year")}
                                    className="text-sm text-gray-500 hover:text-black"
                                >
                                    ← Back
                                </button>
                            )}

                            <span className="text-sm font-semibold mx-auto">
                                {step === "year"
                                    ? "Select Year"
                                    : `Select Month (${year})`}
                            </span>

                            <div className="w-10"></div>
                        </div>

                        {/* GRID */}
                        <div className="grid grid-cols-4 gap-2 text-sm">

                            {/* YEAR */}
                            {step === "year" &&
                                years.map((y) => (
                                    <div
                                        key={y}
                                        onClick={() => handleYearSelect(y)}
                                        className={`
                                            px-3 py-2 text-center rounded-md cursor-pointer
                                            ${y === year
                                                ? "bg-black text-white"
                                                : "hover:bg-gray-100"
                                            }
                                        `}
                                    >
                                        {y}
                                    </div>
                                ))}

                            {/* MONTH */}
                            {step === "month" &&
                                months.map((m, i) => (
                                    <div
                                        key={i}
                                        onClick={() => handleMonthSelect(i)}
                                        className={`
                                            px-3 py-2 text-center rounded-md cursor-pointer
                                            ${i === month
                                                ? "bg-black text-white"
                                                : "hover:bg-gray-100"
                                            }
                                        `}
                                    >
                                        {m}
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CalendarHeader;