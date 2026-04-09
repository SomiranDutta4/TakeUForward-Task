import { useEffect, useState } from "react";
import { useCalendar } from "../context/CalendarContext";

function NoteAdd({ onSave, onCancel }) {
    const {
        startDate,
        endDate,
        setStartDate,
        setEndDate,
    } = useCalendar();

    const [title, setTitle] = useState("");

    // 🔥 Separate input states
    const [startInput, setStartInput] = useState("");
    const [endInput, setEndInput] = useState("");

    const formatDate = (d) => {
        if (!d) return "";
        const date = new Date(d);
        if (isNaN(date.getTime())) return "";
        return date.toISOString().split("T")[0];
    };

    // 🔹 Sync external → input
    useEffect(() => {
        setStartInput(formatDate(startDate));
    }, [startDate]);

    useEffect(() => {
        setEndInput(formatDate(endDate));
    }, [endDate]);

    // 🔥 Safe parser
    const safeParseDate = (value) => {
        if (!value) return null;

        const parts = value.split("-");
        if (parts.length !== 3) return null;

        let [y, m, d] = parts.map(Number);

        if (isNaN(y) || y < 1000) return null;

        if (isNaN(m) || m < 1) m = 1;
        if (m > 12) m = 12;

        if (isNaN(d) || d < 1) d = 1;
        if (d > 31) d = 31;

        const fixed = new Date(y, m - 1, d);
        if (isNaN(fixed.getTime())) return null;

        return fixed;
    };

    const handleSubmit = () => {
        if (
            !title.trim() ||
            !startDate ||
            !endDate ||
            isNaN(startDate.getTime()) ||
            isNaN(endDate.getTime())
        ) {
            return;
        }

        // 🔥 Final safety (ensure correct order)
        let finalStart = new Date(startDate);
        let finalEnd = new Date(endDate);

        if (finalStart > finalEnd) {
            const temp = finalStart;
            finalStart = finalEnd;
            finalEnd = temp;
        }

        onSave({
            id: Date.now(),
            title,
            startDate: finalStart,
            endDate: finalEnd,
        });
    };

    return (
        <div className="h-full w-full flex flex-col text-[10px] sm:text-xs md:text-sm">

            {/* Header */}
            <div className="px-2 sm:px-3 py-2 flex items-center justify-between">
                <h2 className="font-semibold text-gray-700">Add Note</h2>
            </div>

            <div className="border-t border-gray-200"></div>

            {/* Content */}
            <div className="flex-1 p-2 space-y-3">

                {/* Title */}
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border border-gray-200 px-2 py-1 rounded-md outline-none 
                               text-[10px] sm:text-xs bg-white focus:ring-1 focus:ring-gray-300"
                />

                {/* Dates */}
                <div className="flex flex-col gap-2">

                    {/* START DATE */}
                    <input
                        type="date"
                        value={startInput}
                        min="1900-01-01"
                        max="2100-12-31"
                        onChange={(e) => {
                            const val = e.target.value;
                            setStartInput(val);

                            const parsed = safeParseDate(val);
                            if (parsed) {
                                setStartDate(parsed);

                                // 🔥 auto-fix range
                                if (endDate && parsed > endDate) {
                                    setEndDate(parsed);
                                }
                            }
                        }}
                        className="w-full border border-gray-200 px-2 py-1 rounded-md outline-none 
                                   text-[10px] sm:text-xs bg-white cursor-pointer"
                    />

                    {/* END DATE */}
                    <input
                        type="date"
                        value={endInput}
                        min="1900-01-01"
                        max="2100-12-31"
                        onChange={(e) => {
                            const val = e.target.value;
                            setEndInput(val);

                            const parsed = safeParseDate(val);
                            if (parsed) {
                                setEndDate(parsed);

                                // 🔥 auto-fix range
                                if (startDate && parsed < startDate) {
                                    setStartDate(parsed);
                                }
                            }
                        }}
                        className="w-full border border-gray-200 px-2 py-1 rounded-md outline-none 
                                   text-[10px] sm:text-xs bg-white cursor-pointer"
                    />
                </div>

                {/* Buttons */}
                <div className="flex gap-2 pt-1">
                    <button
                        onClick={handleSubmit}
                        className="bg-black text-white px-2 py-1 rounded-md text-[10px] sm:text-xs cursor-pointer"
                    >
                        Save
                    </button>

                    <button
                        onClick={onCancel}
                        className="px-2 py-1 border border-gray-300 rounded-md text-[10px] sm:text-xs cursor-pointer"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

export default NoteAdd;