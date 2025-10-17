import React, { useState } from "react";

const EventCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  // Predefined events array
  const events = [
    { date: "2025-10-10", title: "Team Meeting", description: "Discuss project updates and milestones." },
    { date: "2025-10-15", title: "Client Call", description: "Call with client to review deliverables." },
    { date: "2025-10-17", title: "Hackathon", description: "Company-wide hackathon event." },
  ];

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0-based

  // Generate days for current month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Handle date click
  const handleDateClick = (day) => {
    const selected = new Date(year, month, day);
    setSelectedDate(selected.toISOString().split("T")[0]);
  };

  // Filter events for selected date
  const filteredEvents = events.filter((event) => event.date === selectedDate);

  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4">
        {today.toLocaleString("default", { month: "long" })} {year}
      </h1>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {dates.map((day) => {
          const dateStr = new Date(year, month, day).toISOString().split("T")[0];
          const isSelected = selectedDate === dateStr;

          return (
            <button
              key={day}
              onClick={() => handleDateClick(day)}
              className={`w-12 h-12 flex items-center justify-center rounded-full 
                border border-gray-300 hover:bg-blue-200 
                ${isSelected ? "bg-blue-500 text-white font-bold" : ""}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Event Details */}
      <div className="w-full max-w-md">
        {selectedDate ? (
          filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => (
              <div
                key={index}
                className="p-4 mb-3 border rounded-lg shadow-sm bg-gray-50"
              >
                <h2 className="text-lg font-semibold">{event.title}</h2>
                <p className="text-sm text-gray-600">{event.description}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">No events on this date.</p>
          )
        ) : (
          <p className="text-gray-500 text-center">Select a date to view events.</p>
        )}
      </div>
    </div>
  );
};

export default EventCalendar;
