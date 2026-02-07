import { useState } from "react";
import { Star, Clock, Search, CalendarPlus, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { doctors } from "@/data/mockData";
import { cn } from "@/lib/utils";
import type { Doctor } from "@/types";

const BookAppointment = () => {
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>();
  const [booked, setBooked] = useState(false);

  const activeDoctors = doctors.filter((d) => d.isActive);
  const filtered = activeDoctors.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const handleBook = () => {
    setBooked(true);
  };

  const handleClose = () => {
    setSelectedDoctor(null);
    setSelectedDate(undefined);
    setSelectedTime(undefined);
    setBooked(false);
  };

  return (
    <DashboardLayout role="patient">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Book Appointment</h2>
          <p className="text-muted-foreground">Choose a doctor and select your preferred time slot.</p>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by doctor name or specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doctor) => (
            <Card
              key={doctor.id}
              className="border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedDoctor(doctor)}
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <CalendarPlus className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                    <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span>{doctor.experience} yrs exp</span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-warning fill-warning" />
                        {doctor.rating}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{doctor.bio}</p>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {doctor.availableDays.slice(0, 3).map((day) => (
                        <span key={day} className="px-2 py-0.5 text-[10px] rounded-full bg-accent text-accent-foreground">
                          {day.slice(0, 3)}
                        </span>
                      ))}
                      {doctor.availableDays.length > 3 && (
                        <span className="px-2 py-0.5 text-[10px] rounded-full bg-accent text-accent-foreground">
                          +{doctor.availableDays.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Booking Dialog */}
        <Dialog open={!!selectedDoctor} onOpenChange={(open) => !open && handleClose()}>
          <DialogContent className="sm:max-w-lg">
            {!booked ? (
              <>
                <DialogHeader>
                  <DialogTitle>Book with {selectedDoctor?.name}</DialogTitle>
                  <DialogDescription>
                    {selectedDoctor?.specialty} · {selectedDoctor?.experience} years experience
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Select Date</p>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md border pointer-events-auto"
                      disabled={(date) => date < new Date()}
                    />
                  </div>

                  {selectedDate && (
                    <div>
                      <p className="text-sm font-medium text-foreground mb-2">Select Time</p>
                      <div className="grid grid-cols-3 gap-2">
                        {selectedDoctor?.availableHours.map((time) => (
                          <Button
                            key={time}
                            variant={selectedTime === time ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedTime(time)}
                            className="gap-1"
                          >
                            <Clock className="w-3 h-3" />
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={handleClose}>Cancel</Button>
                  <Button
                    disabled={!selectedDate || !selectedTime}
                    onClick={handleBook}
                  >
                    Confirm Booking
                  </Button>
                </DialogFooter>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Appointment Booked!</h3>
                <p className="text-muted-foreground text-sm">
                  Your appointment with {selectedDoctor?.name} has been scheduled for{" "}
                  {selectedDate?.toLocaleDateString()} at {selectedTime}.
                </p>
                <Button className="mt-6" onClick={handleClose}>
                  Done
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default BookAppointment;
