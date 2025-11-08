import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [eventsList, setEventsList] = useState([]);

  useEffect(() => {
    fetch('/events.json')
      .then(response => response.json())
      .then(data => setEventsList(data))
      .catch(error => console.log('Error loading events:', error));
  }, []);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysInLastMonth = new Date(year, month, 0).getDate();

  const days = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    days.push(daysInLastMonth - i);
  }

  for (let i = 1; i <= daysInMonth; i++) {

    days.push(i);
  }

  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {

    days.push(i);
  }

  const getEventsForDate = (day) => {
    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const events = eventsList.filter(event => event.date === dateString);
    return events;
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const handlePrevious = () => {
    setCurrentMonth(new Date(year, month - 1));

  };

  const handleNext = () => {
    setCurrentMonth(new Date(year, month + 1));
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const isCurrentMonth = (index) => {
    return index >= firstDay && index < firstDay + daysInMonth;
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button className="nav-button" onClick={handlePrevious}>
          ← Previous
        </button>
        <h1 className="month-year">
          {monthNames[month]} {year}
        </h1>
        <button className="nav-button" onClick={handleNext}>
          Next →
        </button>
      </div>

      <div className="weekdays">
        <div className="weekday">Sunday</div>
        <div className="weekday">Monday</div>
        <div className="weekday">Tuesday</div>
        <div className="weekday">Wednesday</div>
        <div className="weekday">Thursday</div>

        <div className="weekday">Friday</div>
        <div className="weekday">Saturday</div>
      </div>

      <div className="calendar-grid">
        {days.map((day, index) => {
          const isCurrentMonthDay = isCurrentMonth(index);
          const events = isCurrentMonthDay ? getEventsForDate(day) : [];
          const todayFlag = isCurrentMonthDay && isToday(day);

          return (
            <div
              key={index}
              className={`day-cell ${!isCurrentMonthDay ? 'other-month' : ''} ${
                todayFlag ? 'today' : ''
              }`}
            >
              <div className="day-number">{day}</div>
              <div className="events-list">
                {events.length > 0 ? (
                  events.map((event, eventIndex) => (
                    <div key={eventIndex} className="event-item">
                      <span className="event-time">{event.time}</span>
                      
                      <span className="event-title">{event.title}</span>
                      <span className="event-duration">({event.duration})</span>
                    </div>
                  ))
                ) : (
                  <div className="no-events"></div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;