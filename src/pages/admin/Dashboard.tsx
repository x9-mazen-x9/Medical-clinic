import { Users, UserCog, Calendar, DollarSign, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/common/StatCard";
import { doctors, patients, appointments } from "@/data/mockData";

const chartData = [
  { month: "Sep", appointments: 45 },
  { month: "Oct", appointments: 62 },
  { month: "Nov", appointments: 58 },
  { month: "Dec", appointments: 70 },
  { month: "Jan", appointments: 85 },
  { month: "Feb", appointments: 42 },
];

const AdminDashboard = () => {
  const activeDoctors = doctors.filter((d) => d.isActive).length;
  const totalAppointments = appointments.length;
  const completedAppointments = appointments.filter((a) => a.status === "completed").length;

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome */}
        <div className="rounded-xl bg-gradient-to-r from-primary to-primary/80 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-primary-foreground">Admin Dashboard 🏥</h2>
          <p className="text-primary-foreground/80 mt-1">Overview of clinic operations and performance.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Active Doctors" value={activeDoctors} icon={UserCog} />
          <StatCard title="Total Patients" value={patients.length} icon={Users} />
          <StatCard title="Appointments" value={totalAppointments} icon={Calendar} trend={`${completedAppointments} completed`} />
          <StatCard title="Revenue (est.)" value="$24,500" icon={DollarSign} trend="+12% vs last month" />
        </div>

        {/* Chart */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" /> Appointments Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" tick={{ fill: 'hsl(210, 15%, 46%)' }} />
                  <YAxis className="text-xs" tick={{ fill: 'hsl(210, 15%, 46%)' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(0, 0%, 100%)',
                      border: '1px solid hsl(210, 20%, 90%)',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    }}
                  />
                  <Bar dataKey="appointments" fill="hsl(174, 62%, 38%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { text: "Dr. Sarah Mitchell completed 3 appointments", time: "2 hours ago", color: "bg-success" },
                { text: "New patient Emma Johnson registered", time: "5 hours ago", color: "bg-info" },
                { text: "Dr. David Martinez marked as inactive", time: "Yesterday", color: "bg-warning" },
                { text: "Monthly report generated for January", time: "2 days ago", color: "bg-primary" },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-accent/30 border border-border/50">
                  <div className={`w-2 h-2 rounded-full ${activity.color} mt-1.5 shrink-0`} />
                  <div>
                    <p className="text-sm text-foreground">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
