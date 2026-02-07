import { Link } from "react-router-dom";
import { Calendar, Users, Clock, Bell, ArrowRight, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/common/StatCard";
import StatusBadge from "@/components/common/StatusBadge";
import { appointments, patients } from "@/data/mockData";

const DoctorDashboard = () => {
  const todayAppointments = appointments
    .filter((a) => a.date === "2026-02-10" && (a.status === "confirmed" || a.status === "pending"))
    .slice(0, 5);

  const weekAppointments = appointments.filter(
    (a) => a.status === "confirmed" || a.status === "pending"
  );

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome */}
        <div className="rounded-xl bg-gradient-to-r from-primary to-primary/80 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-primary-foreground">Good Morning, Dr. Mitchell! 🩺</h2>
          <p className="text-primary-foreground/80 mt-1">You have {todayAppointments.length} appointments today.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Today's Appointments" value={todayAppointments.length} icon={Calendar} />
          <StatCard title="Total Patients" value={patients.length} icon={Users} />
          <StatCard title="Pending Reviews" value={2} icon={Clock} trend="2 need attention" />
          <StatCard title="This Week" value={weekAppointments.length} icon={Activity} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Today's Schedule */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="flex-row items-center justify-between pb-4">
              <CardTitle className="text-base">Today's Schedule</CardTitle>
              <Link to="/doctor/appointments">
                <Button variant="ghost" size="sm" className="gap-1 text-xs">
                  View All <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {todayAppointments.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No appointments today.</p>
              ) : (
                todayAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-3 rounded-lg bg-accent/30 border border-border/50">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{apt.patientName}</p>
                        <p className="text-xs text-muted-foreground">{apt.time} · {apt.reason}</p>
                      </div>
                    </div>
                    <StatusBadge status={apt.status} />
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Recent Patients */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="flex-row items-center justify-between pb-4">
              <CardTitle className="text-base">Recent Patients</CardTitle>
              <Link to="/doctor/patients">
                <Button variant="ghost" size="sm" className="gap-1 text-xs">
                  View All <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {patients.slice(0, 4).map((pat) => (
                <div key={pat.id} className="flex items-center justify-between p-3 rounded-lg bg-accent/30 border border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-semibold text-primary">
                        {pat.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{pat.name}</p>
                      <p className="text-xs text-muted-foreground">{pat.age} yrs · {pat.gender}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs">View</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Notifications */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="w-4 h-4" /> Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-info/5 border border-info/10">
                <div className="w-2 h-2 rounded-full bg-info mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm text-foreground">New appointment request from Emma Johnson</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/30">
                <div className="w-2 h-2 rounded-full bg-muted-foreground mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm text-foreground">Robert Smith's lab results are ready</p>
                  <p className="text-xs text-muted-foreground">Yesterday</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
