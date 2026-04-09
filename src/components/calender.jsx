import { motion, AnimatePresence } from "framer-motion";
import { useCalendar } from "../context/CalendarContext";
import CalendarHeader from "./calender_header";
import CalendarDates from "./calender_dates";
import TopHolder from "./top_holder";
import Notes from "./notes";
import { useState, useEffect } from "react";

function Calendar() {
    const { currentDate } = useCalendar();

    const [direction, setDirection] = useState(0);
    const [prevMonth, setPrevMonth] = useState(currentDate.getMonth());

    useEffect(() => {
        const newMonth = currentDate.getMonth();

        if (newMonth > prevMonth || (prevMonth === 11 && newMonth === 0)) {
            setDirection(1); // next
        } else {
            setDirection(-1); // prev
        }

        setPrevMonth(newMonth);
    }, [currentDate]);

    const variants = {
        initial: (dir) => ({
            rotateY: dir > 0 ? 90 : -90,
            opacity: 0,
            scale: 0.95,
        }),
        animate: {
            rotateY: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5 },
        },
        exit: (dir) => ({
            rotateY: dir > 0 ? -90 : 90,
            opacity: 0,
            scale: 0.95,
            transition: { duration: 0.4 },
        }),
    };

    return (
        <div className="h-full w-full perspective-[1200px]">
            <div
                className="
                h-full w-full 
                bg-white 
                rounded-md 
                shadow-[0_20px_45px_rgba(0,0,0,0.18)] 
                border border-gray-200/70 
                flex flex-col overflow-hidden relative"
            >
                {/* Top holder */}
                <div className="absolute top-0 left-0 w-full z-10">
                    <TopHolder />
                </div>

                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                        key={currentDate.getMonth() + "-" + currentDate.getFullYear()}
                        custom={direction}
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="h-full w-full flex flex-col"
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        {/* Header */}
                        <div className="h-[40%] flex-shrink-0 relative">
                            <CalendarHeader />
                            <div className="absolute bottom-0 left-0 w-full h-8 
                                bg-gradient-to-b from-transparent to-white/90" />
                        </div>

                        {/* Bottom */}
                        <div className="grid 
                            grid-cols-[40%_60%] 
                            md:grid-cols-[35%_65%] 
                            h-[60%] p-1 overflow-hidden bg-gray-50">

                            <div className="overflow-hidden">
                                <Notes />
                            </div>

                            <div className="overflow-hidden border-l border-gray-200 bg-white">
                                <CalendarDates />
                            </div>

                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

export default Calendar;