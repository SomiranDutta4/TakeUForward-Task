import CalendarHeader from "./calender_header";
import CalendarDates from "./calender_dates";
import TopHolder from "./top_holder";
import Notes from "./notes";

function Calendar() {
    return (
        <div className="h-full w-full">
            <div className="h-full w-full 
                bg-white 
                rounded-md 
                border-0
                shadow-[0_20px_45px_rgba(0,0,0,0.18)] 
                border border-gray-200/70 
                flex flex-col overflow-hidden">

                {/* Top holder */}
                <div className="absolute top-0 left-0 w-full z-10">
                    <TopHolder />
                </div>

                {/* Header */}
                <div className="h-[40%] flex-shrink-0 relative">
                    <CalendarHeader />

                    {/* smooth transition */}
                    <div className="absolute bottom-0 left-0 w-full h-8 
                        bg-gradient-to-b from-transparent to-white/90" />
                </div>

                {/* Bottom */}
                <div className="grid 
                grid-cols-[40%_60%] 
                md:grid-cols-[35%_65%] 
                h-[60%] p-1 overflow-hidden bg-gray-50">
                    {/* LEFT */}
                    <div className="overflow-hidden">
                        <Notes />
                    </div>

                    {/* RIGHT */}
                    <div className="overflow-hidden border-l border-gray-200 bg-white">
                        <CalendarDates />
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Calendar;