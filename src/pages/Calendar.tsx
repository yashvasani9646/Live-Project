import { useState, useRef, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { DateSelectArg, EventClickArg } from "@fullcalendar/core";
import { Modal } from "../components/ui/modal";
import { useModal } from "../hooks/useModal";
import PageMeta from "../components/common/PageMeta";

interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  allDay?: boolean;
  extendedProps: {
    calendar: string;
  };
}

const Calendar = () => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [eventTitle, setEventTitle] = useState("");
  const [eventStartDate, setEventStartDate] = useState("");
  const [eventEndDate, setEventEndDate] = useState("");
  const [eventLevel, setEventLevel] = useState("");

  const calendarRef = useRef<FullCalendar>(null);
  const { isOpen, openModal, closeModal } = useModal();

  const calendarsEvents = ["Danger", "Success", "Primary", "Warning"];

  useEffect(() => {
    setEvents([
      {
        id: "1",
        title: "Team Meeting",
        start: new Date().toISOString().split("T")[0],
        extendedProps: { calendar: "Primary" },
      },
    ]);
  }, []);

  const resetFields = () => {
    setEventTitle("");
    setEventStartDate("");
    setEventEndDate("");
    setEventLevel("");
    setSelectedEvent(null);
  };

  const handleDateSelect = (selectInfo: DateSelectArg) => {
    resetFields();
    setEventStartDate(selectInfo.startStr);
    setEventEndDate(selectInfo.startStr);
    openModal();
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    const event = clickInfo.event;
    setSelectedEvent(event as any);
    setEventTitle(event.title);
    setEventStartDate(event.startStr);
    setEventEndDate(event.endStr || event.startStr);
    setEventLevel(event.extendedProps.calendar);
    openModal();
  };

  const handleSaveEvent = () => {
    if (selectedEvent) {
      setEvents((prev) =>
        prev.map((e) =>
          e.id === selectedEvent.id
            ? {
              ...e,
              title: eventTitle,
              start: eventStartDate,
              end: eventEndDate,
              extendedProps: { calendar: eventLevel },
            }
            : e
        )
      );
    } else {
      setEvents((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          title: eventTitle,
          start: eventStartDate,
          end: eventEndDate,
          allDay: true,
          extendedProps: { calendar: eventLevel || "Primary" },
        },
      ]);
    }
    closeModal();
    resetFields();
  };

  return (
    <>
      <PageMeta title="Calendar" description="Calendar Page" />

      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          selectable
          select={handleDateSelect}
          eventClick={handleEventClick}
          events={events}
          headerToolbar={{
            left: "prev,next addEventButton",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          customButtons={{
            addEventButton: {
              text: "Add Event +",
              click: openModal,
            },
          }}
        />
      </div>

      {/* MODAL */}
      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[600px] p-6">
        <h3 className="text-xl font-semibold mb-1">
          {selectedEvent ? "Edit Event" : "Add Event"}
        </h3>
        <p className="text-sm text-gray-500 mb-6">
          Add or update calendar event
        </p>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Event title"
            value={eventTitle}
            onChange={(e) => setEventTitle(e.target.value)}
            className="w-full h-11 px-4 border rounded-lg"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="date"
              value={eventStartDate}
              onChange={(e) => setEventStartDate(e.target.value)}
              className="w-full h-11 px-4 border rounded-lg"
            />
            <input
              type="date"
              value={eventEndDate}
              onChange={(e) => setEventEndDate(e.target.value)}
              className="w-full h-11 px-4 border rounded-lg"
            />
          </div>

          <div className="flex gap-3 flex-wrap">
            {calendarsEvents.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setEventLevel(c)}
                className={`px-4 py-2 rounded-lg border ${eventLevel === c
                    ? "bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 text-white"
                    : "bg-gray-100"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* FOOTER BUTTONS */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={handleSaveEvent}
            className="px-6 py-2 rounded-lg text-white font-semibold
              bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"
          >
            {selectedEvent ? "Update Event" : "Add Event"}
          </button>

          <button
            onClick={closeModal}
            className="px-5 py-2 rounded-lg bg-gray-100 border"
          >
            Close
          </button>
        </div>
      </Modal>
    </>
  );
};

export default Calendar;
