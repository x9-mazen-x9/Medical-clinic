import { Link } from "react-router-dom";
import { Calendar, FileText, Bell, Activity, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/common/StatCard";
import StatusBadge from "@/components/common/StatusBadge";
import { appointments, prescriptions, notifications } from "@/data/mockData";

const PatientDashboard = () => {
  const upcomingAppointments = appointments
    .filter((a) => a.status === "confirmed" || a.status === "pending")
    .slice(0, 3);

  const recentPrescriptions = prescriptions.slice(0, 2);
  const unreadNotifications = notifications.filter((n) => !n.read);

  return (
    <DashboardLayout role="patient">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome */}
        <div className="rounded-xl bg-gradient-to-r from-primary to-primary/80 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-primary-foreground">Welcome back, John! 👋</h2>
          <p className="text-primary-foreground/80 mt-1">Here's an overview of your health records.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Upcoming" value={3} icon={Calendar} trend="+1 this week" />
          <StatCard title="Completed" value={12} icon={Activity} />
          <StatCard title="Prescriptions" value={4} icon={FileText} />
          <StatCard title="Notifications" value={unreadNotifications.length} icon={Bell} trend="3 unread" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upcoming Appointments */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="flex-row items-center justify-between pb-4">
              <CardTitle className="text-base">Upcoming Appointments</CardTitle>
              <Link to="/patient/appointments">
                <Button variant="ghost" size="sm" className="gap-1 text-xs">
                  View All <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingAppointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between p-3 rounded-lg bg-accent/30 border border-border/50">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{apt.doctorName}</p>
                      <p className="text-xs text-muted-foreground">{apt.date} at {apt.time} · {apt.specialty}</p>
                    </div>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Prescriptions */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="flex-row items-center justify-between pb-4">
              <CardTitle className="text-base">Recent Prescriptions</CardTitle>
              <Link to="/patient/prescriptions">
                <Button variant="ghost" size="sm" className="gap-1 text-xs">
                  View All <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentPrescriptions.map((presc) => (
                <div key={presc.id} className="p-3 rounded-lg bg-accent/30 border border-border/50">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-foreground">{presc.doctorName}</p>
                    <span className="text-xs text-muted-foreground">{presc.date}</span>
                  </div>
                  <div className="space-y-1">
                    {presc.medications.map((med, i) => (
                      <p key={i} className="text-xs text-muted-foreground">
                        💊 {med.name} — {med.dosage} ({med.instructions})
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <Link to="/patient/book">
            <Button className="gap-2">
              <Calendar className="w-4 h-4" /> Book Appointment
            </Button>
          </Link>
          <Link to="/patient/appointments">
            <Button variant="outline" className="gap-2">
              <Activity className="w-4 h-4" /> View History
            </Button>
          </Link>
          <Link to="/patient/profile">
            <Button variant="outline" className="gap-2">
              <FileText className="w-4 h-4" /> Edit Profile
            </Button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
