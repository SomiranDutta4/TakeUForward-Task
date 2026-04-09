import { createContext, useContext, useState } from "react";

const CalendarContext = createContext();

export function CalendarProvider({ children }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  return (
    <CalendarContext.Provider
      value={{
        currentDate,
        setCurrentDate,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
}

// 🔥 custom hook (clean usage)
export function useCalendar() {
  return useContext(CalendarContext);
}