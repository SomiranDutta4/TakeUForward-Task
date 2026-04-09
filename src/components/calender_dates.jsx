import { useEffect, useState } from "react";
import { useCalendar } from "../context/CalendarContext";

function CalendarDates() {
    const {
        currentDate,
        setCurrentDate,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
    } = useCalendar();

    const [dates, setDates] = useState([]);
    const [isDragging, setIsDragging] = useState(false);

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // 🔧 Normalize date (IMPORTANT)
    const normalize = (d) =>
        new Date(d.getFullYear(), d.getMonth(), d.getDate());

    function getMonthDates(targetDate) {
        targetDate = new Date(targetDate);
        targetDate.setHours(0, 0, 0, 0);

        let dates = [];

        let startDate = new Date(targetDate);
        startDate.setDate(1);
        startDate.setDate(startDate.getDate() - startDate.getDay());

        let endDate = new Date(targetDate);
        endDate.setDate(1);
        endDate.setMonth(endDate.getMonth() + 1);
        endDate.setDate(6 - endDate.getDay() + endDate.getDate());

        let date = new Date(startDate);

        while (date <= endDate) {
            dates.push(new Date(date));
            date.setDate(date.getDate() + 1);
        }

        return dates;
    }

    // 🔥 GLOBAL mouse up fix (critical)
    useEffect(() => {
        const handleMouseUpGlobal = () => setIsDragging(false);
        window.addEventListener("mouseup", handleMouseUpGlobal);
        return () =>
            window.removeEventListener("mouseup", handleMouseUpGlobal);
    }, []);

    // 🔹 Handlers
    const handleMouseDown = (date) => {
        setIsDragging(true);
        const d = normalize(date);
        setStartDate(d);
        setEndDate(d);
    };

    const handleMouseEnter = (date) => {
        if (!isDragging) return;
        setEndDate(normalize(date));
    };

    const currentMonthSelected = currentDate.getMonth();

    useEffect(() => {
        setDates(getMonthDates(currentDate));
    }, [currentDate]);

    // 🔹 Range calculation
    const start =
        startDate && endDate
            ? normalize(
                  new Date(Math.min(startDate.getTime(), endDate.getTime()))
              )
            : null;

    const end =
        startDate && endDate
            ? normalize(
                  new Date(Math.max(startDate.getTime(), endDate.getTime()))
              )
            : null;

    return (
        <div className="w-full h-full flex flex-col items-center px-1 sm:px-2 select-none gap-1 sm:gap-2">

            {/* Weekdays */}
            <div className="grid w-full grid-cols-7 gap-1 sm:gap-2 text-center text-[10px] sm:text-xs md:text-sm text-gray-500">
                {days.map((day) => (
                    <div key={day}>{day}</div>
                ))}
            </div>

            {/* Calendar */}
            <div className="w-full h-full grid grid-cols-7 grid-rows-6 gap-1 text-center">
                {dates.map((date, i) => {
                    const normalizedDate = normalize(date);

                    const isCurrent =
                        normalizedDate.getTime() ===
                        normalize(currentDate).getTime();

                    const isInRange =
                        start &&
                        end &&
                        normalizedDate >= start &&
                        normalizedDate <= end;

                    const isSameMonth =
                        date.getMonth() === currentMonthSelected;

                    const isSelected = isInRange || isCurrent;

                    return (
                        <div
                            key={i}
                            className="flex items-center justify-center"
                            onClick={() =>
                                setCurrentDate(new Date(normalizedDate))
                            }
                        >
                            <div
                                onMouseDown={() => handleMouseDown(date)}
                                onMouseEnter={() => handleMouseEnter(date)}
                                className={`
                                    w-7 h-7 text-[10px]
                                    sm:w-8 sm:h-8 sm:text-xs
                                    md:w-10 md:h-10 md:text-sm

                                    flex items-center justify-center
                                    rounded-full cursor-pointer
                                    transition-all duration-150

                                    ${isSameMonth
                                        ? "text-gray-800"
                                        : "text-gray-400"}

                                    ${
                                        isSelected
                                            ? "bg-blue-500 text-white shadow-md scale-[1.05]"
                                            : "hover:bg-gray-100"
                                    }
                                `}
                            >
                                {date.getDate()}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default CalendarDates;