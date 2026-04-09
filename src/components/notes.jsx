import { useState } from "react";
import { useCalendar } from "../context/CalendarContext";
import initialNotes from "../data/dummyNotes";
import NoteAdd from "./Note_add";
import NoteDetail from "./NoteDetail";

function Notes() {
    const { currentDate, startDate, endDate } = useCalendar();

    const [notes, setNotes] = useState(initialNotes);
    const [isAdding, setIsAdding] = useState(false);
    const [selectedNote, setSelectedNote] = useState(null);

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const today = new Date(currentDate);
    const monthStart = new Date(currentYear, currentMonth, 1);
    const monthEnd = new Date(currentYear, currentMonth + 1, 0);

    const isSameDay = (d1, d2) =>
        d1.getFullYear() === d2.getFullYear() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getDate() === d2.getDate();

    const monthlyNotes = notes.filter(
        (note) => note.endDate >= monthStart && note.startDate <= monthEnd
    );

    const todaysNotes = monthlyNotes.filter(
        (note) =>
            isSameDay(note.startDate, today) ||
            isSameDay(note.endDate, today)
    );

    const todaysIds = new Set(todaysNotes.map((n) => n.id));

    const otherNotes = monthlyNotes.filter(
        (note) => !todaysIds.has(note.id)
    );

    const handleAddNote = (newNote) => {
        setNotes([newNote, ...notes]);
        setIsAdding(false);
    };

    const renderNote = (note) => (
        <div
            key={note.id}
            onClick={() => setSelectedNote(note)}
            className="cursor-pointer px-2 py-1.5 rounded-md hover:bg-gray-100 transition"
        >
            <p className="text-[10px] sm:text-xs md:text-sm font-medium text-gray-800">
                {note.title}
            </p>
        </div>
    );

    if (isAdding) {
        return (
            <div className="h-full w-full flex flex-col bg-gray-50 text-[10px] sm:text-xs md:text-sm">
                <NoteAdd
                    startDate={startDate}
                    endDate={endDate}
                    onSave={handleAddNote}
                    onCancel={() => setIsAdding(false)}
                />
            </div>
        );
    }

    if (selectedNote) {
        return (
            <div className="h-full w-full flex flex-col bg-gray-50 text-[10px] sm:text-xs md:text-sm">
                <NoteDetail
                    note={selectedNote}
                    onBack={() => setSelectedNote(null)}
                />
            </div>
        );
    }

    return (
        <div className="h-full w-full flex flex-col bg-gray-50 text-[10px] sm:text-xs md:text-sm">

            {/* Header */}
            <div className="px-2 sm:px-3 py-2 flex items-center justify-between">
                <h2 className="font-semibold text-gray-700">
                    Notes
                </h2>

                <button
                    onClick={() => setIsAdding(true)}
                    className="bg-black text-white px-2 py-1 rounded-md text-[10px] sm:text-xs"
                >
                    + Add
                </button>
            </div>

            <div className="border-t border-gray-200"></div>

            <div className="flex-1 overflow-y-auto p-2 space-y-4 sm:space-y-5">

                {/* TODAY */}
                <div>
                    <p className="text-[9px] sm:text-[10px] font-semibold text-gray-400 mb-2">
                        TODAY
                    </p>

                    {todaysNotes.length === 0 ? (
                        <p className="text-gray-300 text-[9px] sm:text-[10px]">
                            No notes
                        </p>
                    ) : (
                        <div className="space-y-1">
                            {todaysNotes.map(renderNote)}
                        </div>
                    )}
                </div>

                {/* THIS MONTH */}
                <div>
                    <p className="text-[9px] sm:text-[10px] font-semibold text-gray-400 mb-2">
                        THIS MONTH
                    </p>

                    {otherNotes.length === 0 ? (
                        <p className="text-gray-300 text-[9px] sm:text-[10px]">
                            No notes
                        </p>
                    ) : (
                        <div className="space-y-1">
                            {otherNotes.map(renderNote)}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Notes;