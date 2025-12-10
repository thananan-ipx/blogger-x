"use client"

import { useState, useEffect } from "react";
import { Calendar, momentLocalizer, Views, View } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventDetailDialog from "./components/EventDetailDialog";
import EventSearch from "./components/EventSearch";
import UpcomingEvents from "./components/UpcomingEvents";
import { CalendarEvent } from "@/types/events";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { CalendarDays, Sparkles } from "lucide-react";

const localizer = momentLocalizer(moment);

// Extended interface for calendar display
interface CalendarDisplayEvent extends CalendarEvent {
  start: Date;
  end: Date;
}

const GameCalendarPage = () => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [view, setView] = useState<View>(Views.MONTH);
  const [date, setDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('start_time', { ascending: true });

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
      toast({
        title: "Error",
        description: "Failed to fetch events",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // 👇 แก้ไขตรงนี้: เปลี่ยน Type เป็น CalendarEvent เพื่อให้รองรับทั้ง Calendar และ UpcomingEvents
  const handleEventClick = (event: CalendarEvent) => {
    // Find the original event from the events array
    const originalEvent = events.find(e => e.id === event.id);
    if (originalEvent) {
      setSelectedEvent(originalEvent);
      setIsDialogOpen(true);
    }
  };

  const handleViewChange = (newView: View) => {
    setView(newView);
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Convert events to calendar format
  const calendarEvents: CalendarDisplayEvent[] = filteredEvents.map(event => ({
    ...event,
    start: new Date(event.start_time),
    end: new Date(event.end_time),
  }));

  const categories = Array.from(new Set(events.map(event => event.category)));

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-accent/5">
        <Navbar />
        <main className="flex-1 container py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground animate-pulse">Loading events...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-accent/5">
      <Navbar />
      <main className="flex-1 container py-8 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-sm">
              <CalendarDays className="h-8 w-8 text-primary" />
            </div>
            <Sparkles className="h-6 w-6 text-primary animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Gaming Events Calendar
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover upcoming gaming tournaments, community events, and esports competitions.
            Never miss your favorite gaming moments again.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <div className="xl:col-span-3 space-y-6">
            {/* Search Section */}
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-lg">
              <EventSearch
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                categories={categories}
              />
            </div>

            {/* Calendar Section */}
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="mb-4">
                <h2 className="text-2xl font-semibold text-foreground flex items-center gap-2">
                  <CalendarDays className="h-6 w-6 text-primary" />
                  Event Calendar
                </h2>
                <p className="text-muted-foreground mt-1">View and manage all your gaming events</p>
              </div>
              
              <div className="calendar-container rounded-xl overflow-hidden border border-border/30 bg-background/80 backdrop-blur-sm">
                <Calendar
                  localizer={localizer}
                  events={calendarEvents}
                  startAccessor="start"
                  endAccessor="end"
                  style={{ height: "600px" }}
                  onSelectEvent={handleEventClick}
                  view={view}
                  onView={handleViewChange}
                  date={date}
                  onNavigate={setDate}
                  eventPropGetter={(event) => ({
                    style: {
                      backgroundColor: event.color || "#E5DEFF",
                      borderColor: event.color || "#E5DEFF",
                      color: "#000",
                      borderRadius: "8px",
                      border: "none",
                      fontSize: "12px",
                      fontWeight: "500",
                      padding: "2px 6px",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    },
                  })}
                  className="custom-calendar"
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <UpcomingEvents 
                events={filteredEvents} 
                onEventClick={handleEventClick}
              />
            </div>
          </div>
        </div>

        <EventDetailDialog
          event={selectedEvent}
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
        />
      </main>
      <Footer />
    </div>
  );
};

export default GameCalendarPage;