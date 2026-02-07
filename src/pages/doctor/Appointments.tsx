import { useState } from "react";
import { Calendar, Clock, Search, Filter, FileText, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { appointments, patients } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import type { Appointment } from "@/types";

const DoctorAppointments = () => {
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);
  const [notes, setNotes] = useState("");
  const { toast } = useToast();

  const filtered = appointments
    .filter((a) => tab === "all" || a.status === tab)
    .filter(
      (a) =>
        a.patientName.toLowerCase().includes(search.toLowerCase()) ||
        a.date.includes(search)
    );

  const patient = selectedApt
    ? patients.find((p) => p.id === selectedApt.patientId)
    : null;

  const handleComplete = () => {
    toast({ title: "Appointment Completed", description: `Appointment with ${selectedApt?.patientName} marked as completed.` });
    setSelectedApt(null);
  };

  const handleCancel = () => {
    toast({ title: "Appointment Cancelled", description: `Appointment with ${selectedApt?.patientName} has been cancelled.` });
    setSelectedApt(null);
  };

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Appointments</h2>
            <p className="text-muted-foreground">Manage all your patient appointments.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search patient or date..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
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
                  <CardContent className="p-8 text-center text-muted-foreground">No appointments found.</CardContent>
                </Card>
              ) : (
                filtered.map((apt) => (
                  <Card
                    key={apt.id}
                    className="border-border/50 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => { setSelectedApt(apt); setNotes(apt.notes || ""); }}
                  >
                    <CardContent className="p-4 sm:p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <span className="text-sm font-semibold text-primary">
                              {apt.patientName.split(" ").map((n) => n[0]).join("")}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{apt.patientName}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {apt.date} at {apt.time}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">{apt.reason}</p>
                          </div>
                        </div>
                        <StatusBadge status={apt.status} />
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Appointment Detail Dialog */}
        <Dialog open={!!selectedApt} onOpenChange={(open) => !open && setSelectedApt(null)}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Appointment Details</DialogTitle>
              <DialogDescription>
                {selectedApt?.patientName} · {selectedApt?.date} at {selectedApt?.time}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                {selectedApt && <StatusBadge status={selectedApt.status} />}
              </div>

              <div>
                <p className="text-sm font-medium text-foreground mb-1">Visit Reason</p>
                <p className="text-sm text-muted-foreground">{selectedApt?.reason}</p>
              </div>

              {patient && (
                <div className="p-3 rounded-lg bg-accent/30 border border-border/50">
                  <p className="text-sm font-medium text-foreground mb-1">Patient Summary</p>
                  <p className="text-xs text-muted-foreground">{patient.age} yrs · {patient.gender} · {patient.phone}</p>
                  {patient.chronicDiseases.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">Chronic: {patient.chronicDiseases.join(", ")}</p>
                  )}
                  {patient.allergies.length > 0 && (
                    <p className="text-xs text-destructive mt-1">⚠️ Allergies: {patient.allergies.join(", ")}</p>
                  )}
                </div>
              )}

              <div>
                <p className="text-sm font-medium text-foreground mb-1">Doctor Notes</p>
                <Textarea
                  placeholder="Add notes about this visit..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </div>

            <DialogFooter className="flex-col sm:flex-row gap-2">
              {selectedApt?.status !== "completed" && selectedApt?.status !== "cancelled" && (
                <>
                  <Button variant="outline" className="gap-1 text-destructive hover:text-destructive" onClick={handleCancel}>
                    <XCircle className="w-4 h-4" /> Cancel
                  </Button>
                  <Button className="gap-1" onClick={handleComplete}>
                    <CheckCircle className="w-4 h-4" /> Mark Completed
                  </Button>
                </>
              )}
              {(selectedApt?.status === "completed" || selectedApt?.status === "cancelled") && (
                <Button variant="outline" onClick={() => setSelectedApt(null)}>Close</Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default DoctorAppointments;
