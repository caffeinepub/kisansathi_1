import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLanguage } from "@/contexts/LanguageContext";
import { MARKET_DATA } from "@/data/cropData";
import { Info, Search, TrendingUp } from "lucide-react";
import { useState } from "react";

const today = new Date().toISOString().split("T")[0];

export function MarketPage() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");

  const filtered = MARKET_DATA.filter(
    (item) =>
      item.commodity.toLowerCase().includes(search.toLowerCase()) ||
      item.state.toLowerCase().includes(search.toLowerCase()) ||
      item.mandi.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-6 text-white shadow-lg">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-8 h-8 mt-0.5 shrink-0" />
          <div>
            <h1 className="font-display text-2xl font-bold">
              {t("market.title")}
            </h1>
            <p className="text-white/80 text-sm mt-1">
              Check commodity prices from major APMC mandis across India
            </p>
          </div>
        </div>
      </div>

      <Alert className="border-blue-200 bg-blue-50">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-800 text-sm">
          {t("market.note")}
        </AlertDescription>
      </Alert>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search commodity, state, or mandi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-11 text-base"
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="kisan-card">
          <CardContent className="pt-3 pb-3 text-center">
            <p className="text-xs text-muted-foreground">Commodities</p>
            <p className="font-display text-xl font-bold text-primary mt-0.5">
              {MARKET_DATA.length}
            </p>
          </CardContent>
        </Card>
        <Card className="kisan-card">
          <CardContent className="pt-3 pb-3 text-center">
            <p className="text-xs text-muted-foreground">States</p>
            <p className="font-display text-xl font-bold text-primary mt-0.5">
              {new Set(MARKET_DATA.map((m) => m.state)).size}
            </p>
          </CardContent>
        </Card>
        <Card className="kisan-card">
          <CardContent className="pt-3 pb-3 text-center">
            <p className="text-xs text-muted-foreground">Mandis</p>
            <p className="font-display text-xl font-bold text-primary mt-0.5">
              {new Set(MARKET_DATA.map((m) => m.mandi)).size}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="kisan-card overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("market.commodity")}</TableHead>
                <TableHead className="hidden sm:table-cell">
                  {t("market.state")}
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  {t("market.mandi")}
                </TableHead>
                <TableHead className="text-right">
                  {t("market.price")}
                </TableHead>
                <TableHead className="text-right hidden sm:table-cell">
                  {t("market.date")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((item) => (
                <TableRow
                  key={`${item.commodity}-${item.mandi}`}
                  className="hover:bg-muted/30"
                >
                  <TableCell>
                    <div>
                      <p className="font-semibold text-sm">{item.commodity}</p>
                      <p className="text-xs text-muted-foreground sm:hidden">
                        {item.mandi}, {item.state}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">
                    {item.state}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {item.mandi}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-display font-bold text-primary">
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>
                  </TableCell>
                  <TableCell className="text-right hidden sm:table-cell">
                    <div className="flex items-center justify-end gap-1">
                      {item.date === today ? (
                        <Badge className="bg-green-500 text-white text-xs px-1.5 py-0">
                          Live
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {item.date}
                        </span>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {filtered.length === 0 && (
          <div className="py-10 text-center">
            <p className="text-muted-foreground">
              No results found for "{search}"
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
