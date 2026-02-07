import { FileText, Pill } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { prescriptions } from "@/data/mockData";

const PatientPrescriptions = () => {
  return (
    <DashboardLayout role="patient">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Prescriptions</h2>
          <p className="text-muted-foreground">View all prescriptions issued by your doctors.</p>
        </div>

        <div className="space-y-4">
          {prescriptions.map((presc) => (
            <Card key={presc.id} className="border-border/50 shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{presc.doctorName}</p>
                      <p className="text-xs text-muted-foreground">{presc.date}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  {presc.medications.map((med, i) => (
                    <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-accent/30 border border-border/50">
                      <Pill className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{med.name} — {med.dosage}</p>
                        <p className="text-xs text-muted-foreground">{med.instructions} · {med.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {presc.notes && (
                  <p className="text-sm text-muted-foreground italic border-t border-border pt-3">
                    📝 {presc.notes}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PatientPrescriptions;
