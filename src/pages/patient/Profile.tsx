import { useState } from "react";
import { User, Phone, Mail, Heart, AlertTriangle, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { patients } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const PatientProfile = () => {
  const patient = patients[0]; // Mock current patient
  const { toast } = useToast();

  const [name, setName] = useState(patient.name);
  const [age, setAge] = useState(String(patient.age));
  const [gender, setGender] = useState(patient.gender);
  const [phone, setPhone] = useState(patient.phone);
  const [email, setEmail] = useState(patient.email);
  const [medicalHistory, setMedicalHistory] = useState(patient.medicalHistory);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Profile Updated", description: "Your profile has been saved successfully." });
  };

  return (
    <DashboardLayout role="patient">
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Profile</h2>
          <p className="text-muted-foreground">Manage your personal and medical information.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Personal Info */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-base flex items-center gap-2">
                <User className="w-4 h-4 text-primary" /> Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Age</Label>
                  <Input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <Select value={gender} onValueChange={(v) => setGender(v as typeof gender)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Info */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-base flex items-center gap-2">
                <Heart className="w-4 h-4 text-primary" /> Medical Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Medical History</Label>
                <Textarea value={medicalHistory} onChange={(e) => setMedicalHistory(e.target.value)} rows={3} />
              </div>
              <div className="space-y-2">
                <Label>Chronic Diseases</Label>
                <div className="flex flex-wrap gap-2">
                  {patient.chronicDiseases.length > 0 ? (
                    patient.chronicDiseases.map((d) => (
                      <Badge key={d} variant="outline" className="bg-warning/10 text-warning border-warning/20">
                        {d}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">None reported</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-destructive" /> Allergies
                </Label>
                <div className="flex flex-wrap gap-2">
                  {patient.allergies.length > 0 ? (
                    patient.allergies.map((a) => (
                      <Badge key={a} variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                        {a}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">None reported</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" className="gap-2">
            <Save className="w-4 h-4" /> Save Changes
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default PatientProfile;
