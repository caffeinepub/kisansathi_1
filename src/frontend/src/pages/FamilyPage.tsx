import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Info,
  MapPin,
  Phone,
  Plus,
  Save,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Profile {
  name: string;
  phone: string;
  state: string;
  district: string;
}

interface FamilyMember {
  id: string;
  name: string;
  role: string;
  phone: string;
}

const ROLES = ["Owner", "Member", "Son", "Daughter", "Spouse", "Other"];

const ROLE_COLORS: Record<string, string> = {
  Owner: "bg-primary/10 text-primary",
  Member: "bg-blue-100 text-blue-700",
  Son: "bg-green-100 text-green-700",
  Daughter: "bg-pink-100 text-pink-700",
  Spouse: "bg-purple-100 text-purple-700",
  Other: "bg-gray-100 text-gray-700",
};

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

function loadProfile(): Profile {
  try {
    return JSON.parse(localStorage.getItem("kisansathi_profile") || "{}");
  } catch {
    return { name: "", phone: "", state: "", district: "" };
  }
}

function loadFamily(): FamilyMember[] {
  try {
    return JSON.parse(localStorage.getItem("kisansathi_family") || "[]");
  } catch {
    return [];
  }
}

export function FamilyPage() {
  const { t } = useLanguage();
  const [profile, setProfile] = useState<Profile>(loadProfile);
  const [members, setMembers] = useState<FamilyMember[]>(loadFamily);
  const [addOpen, setAddOpen] = useState(false);
  const [memberForm, setMemberForm] = useState({
    name: "",
    role: "Member",
    phone: "",
  });

  function saveProfile() {
    localStorage.setItem("kisansathi_profile", JSON.stringify(profile));
    toast.success("Profile saved successfully!");
  }

  function addMember(e: React.FormEvent) {
    e.preventDefault();
    const updated = [...members, { id: Date.now().toString(), ...memberForm }];
    setMembers(updated);
    localStorage.setItem("kisansathi_family", JSON.stringify(updated));
    setAddOpen(false);
    setMemberForm({ name: "", role: "Member", phone: "" });
    toast.success("Family member added!");
  }

  function removeMember(id: string) {
    const updated = members.filter((m) => m.id !== id);
    setMembers(updated);
    localStorage.setItem("kisansathi_family", JSON.stringify(updated));
    toast.success("Member removed");
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-700 p-6 text-white shadow-lg">
        <div className="flex items-start gap-3">
          <Users className="w-8 h-8 mt-0.5 shrink-0" />
          <div>
            <h1 className="font-display text-2xl font-bold">
              {t("family.title")}
            </h1>
            <p className="text-white/80 text-sm mt-1">
              Manage your farmer profile and family members
            </p>
          </div>
        </div>
      </div>

      <Alert className="border-teal-200 bg-teal-50">
        <Info className="h-4 w-4 text-teal-600" />
        <AlertDescription className="text-teal-800 text-sm">
          {t("family.note")}
        </AlertDescription>
      </Alert>

      {/* Profile Section */}
      <Card className="kisan-card">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="w-4 h-4 text-primary" />
            {t("family.profile")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <Label>{t("family.name")}</Label>
              <Input
                value={profile.name}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, name: e.target.value }))
                }
                placeholder="Your full name"
                className="mt-1"
              />
            </div>
            <div>
              <Label>{t("family.phone")}</Label>
              <div className="relative mt-1">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, phone: e.target.value }))
                  }
                  placeholder="10-digit mobile number"
                  className="pl-9"
                />
              </div>
            </div>
            <div>
              <Label>{t("family.state")}</Label>
              <Select
                value={profile.state}
                onValueChange={(v) => setProfile((p) => ({ ...p, state: v }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {INDIAN_STATES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>{t("family.district")}</Label>
              <div className="relative mt-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={profile.district}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, district: e.target.value }))
                  }
                  placeholder="Your district"
                  className="pl-9"
                />
              </div>
            </div>
          </div>
          <Button onClick={saveProfile} className="gap-2">
            <Save className="w-4 h-4" />
            {t("family.save")}
          </Button>
        </CardContent>
      </Card>

      {/* Family Members */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-bold flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            Family Members
            {members.length > 0 && (
              <Badge variant="secondary">{members.length}</Badge>
            )}
          </h2>
          <Button
            size="sm"
            onClick={() => setAddOpen(true)}
            className="gap-1.5"
          >
            <Plus className="w-4 h-4" />
            {t("family.addMember")}
          </Button>
        </div>

        {members.length === 0 ? (
          <Card className="kisan-card">
            <CardContent className="py-10 text-center">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
              <p className="text-muted-foreground">
                No family members added yet.
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add members to share farm data with them.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {members.map((member) => (
              <Card key={member.id} className="kisan-card">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{member.name}</p>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${ROLE_COLORS[member.role] || ROLE_COLORS.Other}`}
                        >
                          {member.role}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      onClick={() => removeMember(member.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  {member.phone && (
                    <div className="flex items-center gap-1.5 mt-2 text-sm text-muted-foreground pl-13">
                      <Phone className="w-3.5 h-3.5" />
                      {member.phone}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Add Member Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{t("family.addMember")}</DialogTitle>
          </DialogHeader>
          <form onSubmit={addMember} className="space-y-3 mt-2">
            <div>
              <Label>{t("family.name")} *</Label>
              <Input
                value={memberForm.name}
                onChange={(e) =>
                  setMemberForm((f) => ({ ...f, name: e.target.value }))
                }
                className="mt-1"
                placeholder="Member's full name"
                required
              />
            </div>
            <div>
              <Label>Role *</Label>
              <Select
                value={memberForm.role}
                onValueChange={(v) => setMemberForm((f) => ({ ...f, role: v }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>{t("family.phone")}</Label>
              <Input
                type="tel"
                value={memberForm.phone}
                onChange={(e) =>
                  setMemberForm((f) => ({ ...f, phone: e.target.value }))
                }
                className="mt-1"
                placeholder="Phone number"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button type="submit" className="flex-1">
                {t("common.submit")}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAddOpen(false)}
              >
                {t("common.cancel")}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
