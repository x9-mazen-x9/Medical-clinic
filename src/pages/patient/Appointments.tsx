import { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { appointments } from "@/data/mockData";
import type { Appointment } from "@/types";

const PatientAppointments = () => {
  const [tab, setTab] = useState("all");

  const filtered: Appointment[] =
    tab === "all"
      ? appointments
      : appointments.filter((a) => a.status === tab);

  return (
    <DashboardLayout role="patient">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Appointments</h2>
          <p className="text-muted-foreground">View and manage all your appointments.</p>
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>

          <TabsContent value={tab} className="mt-6">
            <div className="space-y-3">
              {filtered.length === 0 ? (
                <Card className="border-border/50">
                  <CardContent className="p-8 text-center text-muted-foreground">
                    No appointments found.
                  </CardContent>
                </Card>
              ) : (
                filtered.map((apt) => (
                  <Card key={apt.id} className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4 sm:p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                            <Calendar className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{apt.doctorName}</p>
                            <p className="text-sm text-primary">{apt.specialty}</p>
                            <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {apt.date} at {apt.time}
                            </p>
                            <p className="text-sm text-muted-foreground mt-0.5">Reason: {apt.reason}</p>
                            {apt.notes && (
                              <p className="text-xs text-muted-foreground mt-1 italic">Notes: {apt.notes}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                          <StatusBadge status={apt.status} />
                          {apt.status === "pending" && (
                            <Button variant="outline" size="sm" className="text-xs">
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default PatientAppointments;
