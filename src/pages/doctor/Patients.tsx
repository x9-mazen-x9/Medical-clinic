import { useState } from "react";
import { Search, User, Heart, AlertTriangle, FileText, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { patients, appointments, prescriptions } from "@/data/mockData";
import type { Patient } from "@/types";

const DoctorPatients = () => {
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const patientAppointments = selectedPatient
    ? appointments.filter((a) => a.patientId === selectedPatient.id)
    : [];

  const patientPrescriptions = selectedPatient
    ? prescriptions.filter((p) => p.patientId === selectedPatient.id)
    : [];

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">My Patients</h2>
            <p className="text-muted-foreground">View and manage your patient records.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search patients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Patient List */}
          <div className="lg:col-span-1 space-y-3">
            {filtered.map((patient) => (
              <Card
                key={patient.id}
                className={`border-border/50 shadow-sm cursor-pointer transition-all hover:shadow-md ${
                  selectedPatient?.id === patient.id ? "ring-2 ring-primary border-primary/30" : ""
                }`}
                onClick={() => setSelectedPatient(patient)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-semibold text-primary">
                        {patient.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{patient.name}</p>
                      <p className="text-xs text-muted-foreground">{patient.age} yrs · {patient.gender}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Patient Detail */}
          <div className="lg:col-span-2">
            {!selectedPatient ? (
              <Card className="border-border/50 shadow-sm">
                <CardContent className="p-12 text-center text-muted-foreground">
                  <User className="w-12 h-12 mx-auto mb-4 text-muted-foreground/40" />
                  <p>Select a patient to view their medical file.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {/* Patient Info */}
                <Card className="border-border/50 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <User className="w-4 h-4 text-primary" /> Patient Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                      <div><span className="text-muted-foreground">Name:</span> <span className="font-medium text-foreground ml-1">{selectedPatient.name}</span></div>
                      <div><span className="text-muted-foreground">Age:</span> <span className="font-medium text-foreground ml-1">{selectedPatient.age}</span></div>
                      <div><span className="text-muted-foreground">Gender:</span> <span className="font-medium text-foreground ml-1 capitalize">{selectedPatient.gender}</span></div>
                      <div><span className="text-muted-foreground">Phone:</span> <span className="font-medium text-foreground ml-1">{selectedPatient.phone}</span></div>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Medical History:</span>
                      <p className="text-foreground mt-1">{selectedPatient.medicalHistory}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.chronicDiseases.map((d) => (
                        <Badge key={d} variant="outline" className="bg-warning/10 text-warning border-warning/20 text-xs">
                          <Heart className="w-3 h-3 mr-1" /> {d}
                        </Badge>
                      ))}
                      {selectedPatient.allergies.map((a) => (
                        <Badge key={a} variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 text-xs">
                          <AlertTriangle className="w-3 h-3 mr-1" /> {a}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Visit History */}
                <Card className="border-border/50 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" /> Visit History
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {patientAppointments.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No visit history.</p>
                    ) : (
                      <div className="space-y-2">
                        {patientAppointments.map((apt) => (
                          <div key={apt.id} className="flex items-center justify-between p-2.5 rounded-lg bg-accent/30 border border-border/50 text-sm">
                            <div>
                              <p className="font-medium text-foreground">{apt.reason}</p>
                              <p className="text-xs text-muted-foreground">{apt.date} · {apt.doctorName}</p>
                            </div>
                            <Badge
                              variant="outline"
                              className={
                                apt.status === "completed"
                                  ? "bg-success/10 text-success border-success/20 text-xs"
                                  : apt.status === "cancelled"
                                  ? "bg-destructive/10 text-destructive border-destructive/20 text-xs"
                                  : "bg-info/10 text-info border-info/20 text-xs"
                              }
                            >
                              {apt.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Prescriptions */}
                <Card className="border-border/50 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" /> Prescriptions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {patientPrescriptions.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No prescriptions.</p>
                    ) : (
                      <div className="space-y-2">
                        {patientPrescriptions.map((presc) => (
                          <div key={presc.id} className="p-2.5 rounded-lg bg-accent/30 border border-border/50">
                            <p className="text-sm font-medium text-foreground">{presc.date} — {presc.doctorName}</p>
                            {presc.medications.map((med, i) => (
                              <p key={i} className="text-xs text-muted-foreground mt-0.5">
                                💊 {med.name} {med.dosage} — {med.instructions}
                              </p>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorPatients;
