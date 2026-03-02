import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { DISEASE_DATA } from "@/data/cropData";
import {
  AlertTriangle,
  Bug,
  Info,
  Search,
  ShieldCheck,
  Stethoscope,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";

const CROP_OPTIONS = [
  "Rice",
  "Wheat",
  "Cotton",
  "Tomato",
  "Potato",
  "Maize",
  "Onion",
  "Groundnut",
  "Soybean",
  "Mustard",
  "Chickpea",
];

export function DiseasePage() {
  const { t } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzed, setAnalyzed] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const diseases = DISEASE_DATA.filter((d) => d.crop === selectedCrop);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
    setAnalyzed(false);
  }

  function handleAnalyze() {
    if (!selectedCrop || !imagePreview) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 1500);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 p-6 text-white shadow-lg">
        <div className="flex items-start gap-3">
          <Bug className="w-8 h-8 mt-0.5 shrink-0" />
          <div>
            <h1 className="font-display text-2xl font-bold">
              {t("disease.title")}
            </h1>
            <p className="text-white/80 text-sm mt-1">
              Identify diseases and get treatment advice
            </p>
          </div>
        </div>
      </div>

      <Card className="kisan-card">
        <CardContent className="pt-5 space-y-4">
          {/* Crop Select */}
          <div>
            <label
              htmlFor="crop-select"
              className="text-sm font-semibold block mb-2"
            >
              {t("disease.selectCrop")}
            </label>
            <Select
              value={selectedCrop}
              onValueChange={(v) => {
                setSelectedCrop(v);
                setAnalyzed(false);
              }}
            >
              <SelectTrigger id="crop-select" className="h-11 text-base">
                <SelectValue placeholder="-- Select a crop --" />
              </SelectTrigger>
              <SelectContent>
                {CROP_OPTIONS.map((crop) => (
                  <SelectItem key={crop} value={crop}>
                    {crop}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Image Upload */}
          <div>
            <label
              htmlFor="crop-image-upload"
              className="text-sm font-semibold block mb-2"
            >
              {t("disease.upload")}
            </label>
            <button
              type="button"
              className="w-full border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Uploaded crop"
                  className="max-h-48 max-w-full mx-auto rounded-lg object-contain"
                />
              ) : (
                <div className="space-y-2">
                  <Upload className="w-10 h-10 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    Click to upload or take a photo of the diseased crop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    JPG, PNG, WEBP supported
                  </p>
                </div>
              )}
            </button>
            <input
              ref={fileInputRef}
              id="crop-image-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            {imagePreview && (
              <Button
                variant="ghost"
                size="sm"
                className="mt-2 text-muted-foreground"
                onClick={() => {
                  setImagePreview(null);
                  setAnalyzed(false);
                }}
              >
                Remove image
              </Button>
            )}
          </div>

          <Button
            onClick={handleAnalyze}
            disabled={!selectedCrop || !imagePreview || analyzing}
            className="w-full h-11 text-base gap-2"
          >
            {analyzing ? (
              <>
                <Search className="w-4 h-4 animate-pulse" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                {t("disease.analyze")}
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Alert className="border-amber-200 bg-amber-50">
        <AlertTriangle className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-amber-800 text-sm">
          {t("disease.disclaimer")}
        </AlertDescription>
      </Alert>

      {/* Results */}
      {analyzed && diseases.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-display text-xl font-bold flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-red-500" />
            Diseases Found for {selectedCrop}
            <Badge variant="destructive" className="ml-2">
              {diseases.length} found
            </Badge>
          </h2>
          {diseases.map((disease) => (
            <Card
              key={`${disease.crop}-${disease.name}`}
              className="kisan-card border-red-100"
            >
              <CardHeader className="pb-2 pt-4">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base font-bold text-red-700">
                    {disease.name}
                  </CardTitle>
                  <Badge variant="outline" className="shrink-0">
                    {disease.season}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0 pb-4 space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Info className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-semibold">
                      {t("disease.symptoms")}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-5">
                    {disease.symptoms}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <ShieldCheck className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-semibold">
                      {t("disease.precautions")}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-5">
                    {disease.precautions}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Stethoscope className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-semibold">
                      {t("disease.cure")}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-5">
                    {disease.cure}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {analyzed && diseases.length === 0 && (
        <Card className="kisan-card">
          <CardContent className="py-10 text-center">
            <ShieldCheck className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <p className="font-medium">
              No known diseases found for {selectedCrop}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Your crop may be healthy. Monitor regularly.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
