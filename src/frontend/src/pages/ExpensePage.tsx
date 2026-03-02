import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLanguage } from "@/contexts/LanguageContext";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Download,
  Edit2,
  FileSpreadsheet,
  FileText,
  IndianRupee,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Expense {
  id: string;
  date: string;
  category: string;
  crop: string;
  description: string;
  amount: number;
}

const CATEGORIES = [
  "Seeds",
  "Fertilizer",
  "Labor",
  "Equipment",
  "Irrigation",
  "Harvest",
  "Other",
];

const CATEGORY_COLORS: Record<string, string> = {
  Seeds: "bg-green-100 text-green-700",
  Fertilizer: "bg-blue-100 text-blue-700",
  Labor: "bg-orange-100 text-orange-700",
  Equipment: "bg-purple-100 text-purple-700",
  Irrigation: "bg-cyan-100 text-cyan-700",
  Harvest: "bg-yellow-100 text-yellow-700",
  Other: "bg-gray-100 text-gray-700",
};

function loadExpenses(): Expense[] {
  try {
    return JSON.parse(localStorage.getItem("kisansathi_expenses") || "[]");
  } catch {
    return [];
  }
}

function saveExpenses(expenses: Expense[]) {
  localStorage.setItem("kisansathi_expenses", JSON.stringify(expenses));
}

const defaultForm = {
  date: new Date().toISOString().split("T")[0],
  category: "Seeds",
  crop: "",
  description: "",
  amount: "",
};

export function ExpensePage() {
  const { t } = useLanguage();
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(defaultForm);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.amount || Number.isNaN(Number(form.amount))) return;
    const updated =
      editId !== null
        ? expenses.map((ex) =>
            ex.id === editId
              ? { ...ex, ...form, amount: Number(form.amount) }
              : ex,
          )
        : [
            ...expenses,
            { id: Date.now().toString(), ...form, amount: Number(form.amount) },
          ];
    setExpenses(updated);
    saveExpenses(updated);
    setOpen(false);
    setEditId(null);
    setForm(defaultForm);
    toast.success(editId ? "Expense updated!" : "Expense added!");
  }

  function handleEdit(exp: Expense) {
    setEditId(exp.id);
    setForm({
      date: exp.date,
      category: exp.category,
      crop: exp.crop,
      description: exp.description,
      amount: String(exp.amount),
    });
    setOpen(true);
  }

  function handleDelete(id: string) {
    const updated = expenses.filter((e) => e.id !== id);
    setExpenses(updated);
    saveExpenses(updated);
    toast.success("Expense deleted");
  }

  function exportCSV() {
    const headers = ["Date", "Category", "Crop", "Description", "Amount (Rs)"];
    const rows = expenses.map((e) => [
      e.date,
      e.category,
      e.crop,
      e.description,
      e.amount,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kisansathi-expenses-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported!");
  }

  function exportPDF() {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("KisanSathi - Farm Expense Report", 14, 20);
    doc.setFontSize(11);
    doc.text(`Generated: ${new Date().toLocaleDateString("en-IN")}`, 14, 28);
    doc.text(`Total Expenses: Rs ${total.toLocaleString("en-IN")}`, 14, 35);

    autoTable(doc, {
      startY: 42,
      head: [["Date", "Category", "Crop", "Description", "Amount (Rs)"]],
      body: expenses.map((e) => [
        e.date,
        e.category,
        e.crop,
        e.description,
        e.amount.toLocaleString("en-IN"),
      ]),
      styles: { fontSize: 9 },
      headStyles: { fillColor: [34, 120, 50] },
    });

    doc.save(
      `kisansathi-expenses-${new Date().toISOString().split("T")[0]}.pdf`,
    );
    toast.success("PDF exported!");
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryTotals = CATEGORIES.map((cat) => ({
    category: cat,
    total: expenses
      .filter((e) => e.category === cat)
      .reduce((s, e) => s + e.amount, 0),
  })).filter((c) => c.total > 0);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 p-6 text-white shadow-lg">
        <div className="flex items-start gap-3">
          <IndianRupee className="w-8 h-8 mt-0.5 shrink-0" />
          <div>
            <h1 className="font-display text-2xl font-bold">
              {t("expense.title")}
            </h1>
            <p className="text-white/80 text-sm mt-1">
              Track all your farming expenses in one place
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="kisan-card col-span-2 sm:col-span-1">
          <CardContent className="pt-4 pb-4">
            <p className="text-xs text-muted-foreground">
              {t("expense.total")}
            </p>
            <p className="font-display text-2xl font-bold text-primary mt-1">
              ₹{total.toLocaleString("en-IN")}
            </p>
          </CardContent>
        </Card>
        {categoryTotals.slice(0, 3).map((c) => (
          <Card key={c.category} className="kisan-card">
            <CardContent className="pt-4 pb-4">
              <p className="text-xs text-muted-foreground">{c.category}</p>
              <p className="font-display text-xl font-bold mt-1">
                ₹{c.total.toLocaleString("en-IN")}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2">
        <Dialog
          open={open}
          onOpenChange={(o) => {
            setOpen(o);
            if (!o) {
              setEditId(null);
              setForm(defaultForm);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              {t("expense.add")}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>
                {editId ? "Edit Expense" : t("expense.add")}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-3 mt-2">
              <div>
                <Label>{t("expense.date")}</Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, date: e.target.value }))
                  }
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label>{t("expense.category")}</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>{t("expense.crop")}</Label>
                <Input
                  placeholder="e.g. Wheat, Rice"
                  value={form.crop}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, crop: e.target.value }))
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label>{t("expense.description")}</Label>
                <Input
                  placeholder="Brief description"
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label>{t("expense.amount")}</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={form.amount}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, amount: e.target.value }))
                  }
                  className="mt-1"
                  min="0"
                  required
                />
              </div>
              <div className="flex gap-2 pt-1">
                <Button type="submit" className="flex-1">
                  {editId ? t("common.save") : t("common.submit")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                >
                  {t("common.cancel")}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {expenses.length > 0 && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={exportCSV}
              className="gap-2"
            >
              <FileSpreadsheet className="w-4 h-4 text-green-600" />
              {t("expense.exportExcel")}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={exportPDF}
              className="gap-2"
            >
              <FileText className="w-4 h-4 text-red-600" />
              {t("expense.exportPDF")}
            </Button>
          </>
        )}
      </div>

      {/* Expense Table */}
      {expenses.length === 0 ? (
        <Card className="kisan-card">
          <CardContent className="py-12 text-center">
            <Download className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
            <p className="font-medium text-muted-foreground">
              {t("expense.noExpenses")}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Add your first expense using the button above.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="kisan-card overflow-hidden">
          <CardHeader className="pb-0">
            <CardTitle className="text-base">
              All Expenses ({expenses.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-2 px-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="hidden sm:table-cell">Crop</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Description
                    </TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...expenses].reverse().map((exp) => (
                    <TableRow key={exp.id}>
                      <TableCell className="text-sm">{exp.date}</TableCell>
                      <TableCell>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[exp.category] || "bg-gray-100 text-gray-700"}`}
                        >
                          {exp.category}
                        </span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-sm">
                        {exp.crop || "—"}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                        {exp.description || "—"}
                      </TableCell>
                      <TableCell className="text-right font-semibold text-primary">
                        ₹{exp.amount.toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleEdit(exp)}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 text-destructive hover:text-destructive"
                            onClick={() => handleDelete(exp.id)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
