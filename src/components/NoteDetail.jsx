import { useCalendar } from "../context/CalendarContext";

function NoteDetail({ note, onBack }) {
    const { currentDate } = useCalendar();

    const isSameDay = (d1, d2) =>
        d1.getFullYear() === d2.getFullYear() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getDate() === d2.getDate();

    const formatDate = () => {
        const start = note.startDate;
        const end = note.endDate;

        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();

        const monthStart = new Date(currentYear, currentMonth, 1);
        const monthEnd = new Date(currentYear, currentMonth + 1, 0);

        if (isSameDay(start, end)) {
            return start.toDateString();
        }

        if (
            isSameDay(start, monthStart) &&
            isSameDay(end, monthEnd)
        ) {
            return start.toLocaleString("default", {
                month: "long",
                year: "numeric",
            });
        }

        return `${start.toDateString()} → ${end.toDateString()}`;
    };

    return (
        <div className="h-full w-full flex flex-col text-[10px] sm:text-xs md:text-sm">

            {/* Header (same structure everywhere) */}
            {/* Header */}
<div className="px-2 sm:px-3 py-2 flex items-center gap-2">

    {/* Back button (minimal, icon-style) */}
    <button
        onClick={onBack}
        className="flex items-center justify-center w-7 h-7 rounded-md 
                   hover:bg-gray-200 transition"
    >
        ←
    </button>

    {/* Title */}
    <p className="font-semibold text-gray-700">
        Note
    </p>

</div>

<div className="border-t border-gray-200"></div>

            <div className="border-t border-gray-200"></div>

            {/* Content */}
            <div className="flex-1 p-2 space-y-4">

                <div>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 mb-1">
                        TITLE
                    </p>
                    <p className="font-medium text-gray-800">
                        {note.title}
                    </p>
                </div>

                <div>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 mb-1">
                        DATE
                    </p>
                    <p className="text-gray-600">
                        {formatDate()}
                    </p>
                </div>

            </div>
        </div>
    );
}

export default NoteDetail;