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
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import { Filter, MapPin, Phone, Plus, Star, Tractor } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Equipment {
  id: string;
  name: string;
  description: string;
  category: string;
  pricePerDay: number;
  location: string;
  state: string;
  district: string;
  contact: string;
  ownerName: string;
}

interface RentalRequest {
  id: string;
  equipmentId: string;
  requesterName: string;
  phone: string;
  fromDate: string;
  toDate: string;
  message: string;
}

const EQUIPMENT_CATEGORIES = [
  "Tractor",
  "Plough",
  "Harvester",
  "Pump",
  "Sprayer",
  "Other",
];

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Bihar",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];

const SAMPLE_LISTINGS: Equipment[] = [
  {
    id: "seed1",
    name: "Mahindra 575 DI Tractor",
    description:
      "45 HP tractor, well maintained, suitable for all field operations. Available for daily and weekly rental.",
    category: "Tractor",
    pricePerDay: 1200,
    location: "Village Ramnagar",
    state: "Punjab",
    district: "Ludhiana",
    contact: "9876543210",
    ownerName: "Ramesh Singh",
  },
  {
    id: "seed2",
    name: "Paddy Combine Harvester",
    description:
      "Modern combine harvester for paddy. Can harvest 2-3 acres/hour. Includes operator.",
    category: "Harvester",
    pricePerDay: 3500,
    location: "Kalyan Nagar",
    state: "Maharashtra",
    district: "Pune",
    contact: "9765432109",
    ownerName: "Suresh Patil",
  },
  {
    id: "seed3",
    name: "High Pressure Crop Sprayer",
    description:
      "Power sprayer, 500L capacity, ideal for pesticide and fertilizer spraying on large fields.",
    category: "Sprayer",
    pricePerDay: 600,
    location: "Govindpur",
    state: "Uttar Pradesh",
    district: "Agra",
    contact: "9654321098",
    ownerName: "Dinesh Kumar",
  },
];

const LS_KEY = "kisansathi_rentals";
const LS_REQ_KEY = "kisansathi_rental_requests";

function loadListings(): Equipment[] {
  try {
    const data = JSON.parse(localStorage.getItem(LS_KEY) || "null");
    return data || SAMPLE_LISTINGS;
  } catch {
    return SAMPLE_LISTINGS;
  }
}

function saveListings(items: Equipment[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

const defaultEquipForm = {
  name: "",
  description: "",
  category: "Tractor",
  pricePerDay: "",
  location: "",
  state: "Punjab",
  district: "",
  contact: "",
  ownerName: "",
};

const defaultReqForm = {
  requesterName: "",
  phone: "",
  fromDate: "",
  toDate: "",
  message: "",
};

const CATEGORY_ICONS: Record<string, string> = {
  Tractor: "🚜",
  Plough: "🌾",
  Harvester: "🌿",
  Pump: "💧",
  Sprayer: "🌱",
  Other: "⚙️",
};

export function RentalPage() {
  const { t } = useLanguage();
  const [listings, setListings] = useState<Equipment[]>(loadListings);
  const [addOpen, setAddOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [selectedEquip, setSelectedEquip] = useState<Equipment | null>(null);
  const [equipForm, setEquipForm] = useState(defaultEquipForm);
  const [reqForm, setReqForm] = useState(defaultReqForm);
  const [filterState, setFilterState] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  function handleAddEquipment(e: React.FormEvent) {
    e.preventDefault();
    const newEquip: Equipment = {
      id: Date.now().toString(),
      ...equipForm,
      pricePerDay: Number(equipForm.pricePerDay),
    };
    const updated = [...listings, newEquip];
    setListings(updated);
    saveListings(updated);
    setAddOpen(false);
    setEquipForm(defaultEquipForm);
    toast.success("Equipment listing added!");
  }

  function handleRequest(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedEquip) return;
    const requests: RentalRequest[] = JSON.parse(
      localStorage.getItem(LS_REQ_KEY) || "[]",
    );
    requests.push({
      id: Date.now().toString(),
      equipmentId: selectedEquip.id,
      ...reqForm,
    });
    localStorage.setItem(LS_REQ_KEY, JSON.stringify(requests));
    setRequestOpen(false);
    setReqForm(defaultReqForm);
    toast.success(`Rental request sent to ${selectedEquip.ownerName}!`);
  }

  const filtered = listings.filter((l) => {
    const stateOk = filterState === "all" || l.state === filterState;
    const catOk = filterCategory === "all" || l.category === filterCategory;
    return stateOk && catOk;
  });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-lg">
        <div className="flex items-start gap-3">
          <Tractor className="w-8 h-8 mt-0.5 shrink-0" />
          <div>
            <h1 className="font-display text-2xl font-bold">
              {t("rental.title")}
            </h1>
            <p className="text-white/80 text-sm mt-1">
              Rent farming equipment at affordable rates from nearby farmers
            </p>
          </div>
        </div>
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-wrap gap-2 items-center">
        <Button onClick={() => setAddOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          {t("rental.addListing")}
        </Button>
        <div className="flex items-center gap-2 ml-auto">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={filterState} onValueChange={setFilterState}>
            <SelectTrigger className="w-36 h-9">
              <SelectValue placeholder="State" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All States</SelectItem>
              {INDIAN_STATES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-32 h-9">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {EQUIPMENT_CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((equip) => (
          <Card
            key={equip.id}
            className="kisan-card hover:shadow-kisan transition-shadow"
          >
            <CardHeader className="pb-2 pt-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span className="text-2xl">
                    {CATEGORY_ICONS[equip.category] || "⚙️"}
                  </span>
                  <div>
                    <CardTitle className="text-base leading-tight">
                      {equip.name}
                    </CardTitle>
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {equip.category}
                    </Badge>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display text-xl font-bold text-primary">
                    ₹{equip.pricePerDay.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("rental.perDay")}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0 pb-4 space-y-2">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {equip.description}
              </p>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  {equip.location}, {equip.district}, {equip.state}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Star className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="font-medium">{equip.ownerName}</span>
                <span className="text-muted-foreground">|</span>
                <Phone className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                <span className="text-muted-foreground">{equip.contact}</span>
              </div>
              <Button
                className="w-full mt-2 gap-2"
                variant="outline"
                onClick={() => {
                  setSelectedEquip(equip);
                  setRequestOpen(true);
                }}
              >
                <Phone className="w-4 h-4" />
                {t("rental.requestRental")}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="kisan-card">
          <CardContent className="py-10 text-center">
            <Tractor className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
            <p className="text-muted-foreground">
              No equipment found for selected filters.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Add Equipment Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t("rental.addListing")}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddEquipment} className="space-y-3 mt-2">
            <div>
              <Label>Your Name *</Label>
              <Input
                value={equipForm.ownerName}
                onChange={(e) =>
                  setEquipForm((f) => ({ ...f, ownerName: e.target.value }))
                }
                className="mt-1"
                required
              />
            </div>
            <div>
              <Label>Equipment Name *</Label>
              <Input
                value={equipForm.name}
                onChange={(e) =>
                  setEquipForm((f) => ({ ...f, name: e.target.value }))
                }
                className="mt-1"
                placeholder="e.g. Mahindra 265 Tractor"
                required
              />
            </div>
            <div>
              <Label>Category *</Label>
              <Select
                value={equipForm.category}
                onValueChange={(v) =>
                  setEquipForm((f) => ({ ...f, category: v }))
                }
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {EQUIPMENT_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={equipForm.description}
                onChange={(e) =>
                  setEquipForm((f) => ({ ...f, description: e.target.value }))
                }
                className="mt-1"
                rows={2}
              />
            </div>
            <div>
              <Label>Price Per Day (₹) *</Label>
              <Input
                type="number"
                value={equipForm.pricePerDay}
                onChange={(e) =>
                  setEquipForm((f) => ({ ...f, pricePerDay: e.target.value }))
                }
                className="mt-1"
                min="0"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label>State *</Label>
                <Select
                  value={equipForm.state}
                  onValueChange={(v) =>
                    setEquipForm((f) => ({ ...f, state: v }))
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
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
                <Label>District</Label>
                <Input
                  value={equipForm.district}
                  onChange={(e) =>
                    setEquipForm((f) => ({ ...f, district: e.target.value }))
                  }
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <Label>Village / Location</Label>
              <Input
                value={equipForm.location}
                onChange={(e) =>
                  setEquipForm((f) => ({ ...f, location: e.target.value }))
                }
                className="mt-1"
              />
            </div>
            <div>
              <Label>Contact Number *</Label>
              <Input
                type="tel"
                value={equipForm.contact}
                onChange={(e) =>
                  setEquipForm((f) => ({ ...f, contact: e.target.value }))
                }
                className="mt-1"
                required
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

      {/* Request Dialog */}
      <Dialog open={requestOpen} onOpenChange={setRequestOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Request: {selectedEquip?.name}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleRequest} className="space-y-3 mt-2">
            <div>
              <Label>Your Name *</Label>
              <Input
                value={reqForm.requesterName}
                onChange={(e) =>
                  setReqForm((f) => ({ ...f, requesterName: e.target.value }))
                }
                className="mt-1"
                required
              />
            </div>
            <div>
              <Label>Your Phone *</Label>
              <Input
                type="tel"
                value={reqForm.phone}
                onChange={(e) =>
                  setReqForm((f) => ({ ...f, phone: e.target.value }))
                }
                className="mt-1"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label>From Date *</Label>
                <Input
                  type="date"
                  value={reqForm.fromDate}
                  onChange={(e) =>
                    setReqForm((f) => ({ ...f, fromDate: e.target.value }))
                  }
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label>To Date *</Label>
                <Input
                  type="date"
                  value={reqForm.toDate}
                  onChange={(e) =>
                    setReqForm((f) => ({ ...f, toDate: e.target.value }))
                  }
                  className="mt-1"
                  required
                />
              </div>
            </div>
            <div>
              <Label>Message</Label>
              <Textarea
                value={reqForm.message}
                onChange={(e) =>
                  setReqForm((f) => ({ ...f, message: e.target.value }))
                }
                className="mt-1"
                rows={2}
                placeholder="Any specific requirements..."
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button type="submit" className="flex-1">
                {t("rental.requestRental")}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setRequestOpen(false)}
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
