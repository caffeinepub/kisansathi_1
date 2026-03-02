import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { CROP_DATA, type CropInfo } from "@/data/cropData";
import {
  CloudRain,
  Droplets,
  Loader2,
  MapPin,
  Search,
  Sprout,
  Thermometer,
  Wind,
} from "lucide-react";
import { useState } from "react";

interface WeatherData {
  temperature: number;
  humidity: number;
  rain: number;
  city: string;
}

const SEASON_LABELS: Record<string, string> = {
  kharif: "Kharif (Jun–Nov)",
  rabi: "Rabi (Nov–Mar)",
  zaid: "Zaid (Mar–Jun)",
};

function getWeatherCondition(temp: number, rain: number): string {
  if (rain > 5) return "Rainy";
  if (temp > 35) return "Very Hot";
  if (temp > 28) return "Hot";
  if (temp > 20) return "Warm";
  if (temp > 12) return "Cool";
  return "Cold";
}

function getWaterBadgeColor(water: string) {
  if (water === "High") return "bg-blue-100 text-blue-700";
  if (water === "Medium") return "bg-yellow-100 text-yellow-700";
  return "bg-green-100 text-green-700";
}

function getCropScore(crop: CropInfo, weather: WeatherData): number {
  let score = 0;
  if (
    weather.temperature >= crop.minTemp &&
    weather.temperature <= crop.maxTemp
  )
    score += 40;
  else if (weather.temperature < crop.minTemp)
    score += Math.max(0, 40 - (crop.minTemp - weather.temperature) * 4);
  else score += Math.max(0, 40 - (weather.temperature - crop.maxTemp) * 4);

  if (
    weather.humidity >= crop.minHumidity &&
    weather.humidity <= crop.maxHumidity
  )
    score += 40;
  else if (weather.humidity < crop.minHumidity)
    score += Math.max(0, 40 - (crop.minHumidity - weather.humidity) * 2);
  else score += Math.max(0, 40 - (weather.humidity - crop.maxHumidity) * 2);

  score += 20;
  return Math.min(score, 100);
}

export function HomePage() {
  const { t } = useLanguage();
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [season, setSeason] = useState("kharif");

  async function fetchWeather() {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    try {
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json&limit=1`,
      );
      const geoData = await geoRes.json();
      if (!geoData.length) {
        setError("City not found. Please check the spelling.");
        setLoading(false);
        return;
      }
      const { lat, lon } = geoData[0];
      const wxRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,rain&timezone=auto`,
      );
      const wxData = await wxRes.json();
      const current = wxData.current;
      setWeather({
        temperature: Math.round(current.temperature_2m),
        humidity: current.relative_humidity_2m,
        rain: current.rain,
        city: geoData[0].display_name.split(",")[0],
      });
    } catch {
      setError(t("common.error"));
    } finally {
      setLoading(false);
    }
  }

  const recommendations = weather
    ? CROP_DATA.filter((crop) => {
        const seasonMatch = crop.season === "all" || crop.season === season;
        const score = getCropScore(crop, weather);
        return seasonMatch && score >= 50;
      })
        .map((crop) => ({ ...crop, score: getCropScore(crop, weather) }))
        .sort((a, b) => b.score - a.score)
    : [];

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground shadow-kisan-lg">
        <div className="flex items-start gap-3">
          <Sprout className="w-8 h-8 mt-0.5 shrink-0" />
          <div>
            <h1 className="font-display text-2xl font-bold">
              {t("home.title")}
            </h1>
            <p className="text-primary-foreground/80 text-sm mt-1">
              {t("home.subtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* Weather Search */}
      <Card className="kisan-card">
        <CardContent className="pt-5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder={t("home.enterCity")}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
                className="pl-9 text-base h-11"
              />
            </div>
            <Button
              onClick={fetchWeather}
              disabled={loading || !city.trim()}
              size="lg"
              className="gap-2"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">{t("home.getWeather")}</span>
            </Button>
          </div>
          {error && <p className="text-destructive text-sm mt-2">{error}</p>}
        </CardContent>
      </Card>

      {/* Weather Display */}
      {weather && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card className="kisan-card">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Thermometer className="w-4 h-4 text-orange-500" />
                <span className="text-xs">Temperature</span>
              </div>
              <p className="font-display text-2xl font-bold">
                {weather.temperature}°C
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {getWeatherCondition(weather.temperature, weather.rain)}
              </p>
            </CardContent>
          </Card>
          <Card className="kisan-card">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span className="text-xs">Humidity</span>
              </div>
              <p className="font-display text-2xl font-bold">
                {weather.humidity}%
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">Relative</p>
            </CardContent>
          </Card>
          <Card className="kisan-card">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <CloudRain className="w-4 h-4 text-blue-400" />
                <span className="text-xs">Rainfall</span>
              </div>
              <p className="font-display text-2xl font-bold">
                {weather.rain} mm
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">Current</p>
            </CardContent>
          </Card>
          <Card className="kisan-card">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Wind className="w-4 h-4 text-green-500" />
                <span className="text-xs">Location</span>
              </div>
              <p className="font-display text-base font-bold leading-tight">
                {weather.city}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">Detected</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Season Selector */}
      {weather && (
        <div className="flex items-center gap-3">
          <label
            htmlFor="season-select"
            className="text-sm font-medium text-foreground shrink-0"
          >
            {t("home.season")}:
          </label>
          <Select value={season} onValueChange={setSeason}>
            <SelectTrigger id="season-select" className="w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(SEASON_LABELS).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Crop Recommendations */}
      {weather && (
        <div>
          <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-primary" />
            {t("home.cropRecommendations")}
            {recommendations.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {recommendations.length} crops
              </Badge>
            )}
          </h2>

          {recommendations.length === 0 ? (
            <Card className="kisan-card">
              <CardContent className="py-10 text-center">
                <p className="text-muted-foreground">
                  {t("home.noRecommendations")}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Try a different season or check another city.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {recommendations.map((crop) => (
                <Card
                  key={crop.name}
                  className="kisan-card hover:shadow-kisan transition-shadow"
                >
                  <CardHeader className="pb-2 pt-4">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base font-bold">
                        {crop.name}
                      </CardTitle>
                      <div className="flex items-center gap-1 shrink-0">
                        <div className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {crop.score}%
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 pb-4 space-y-2">
                    <p className="text-sm text-muted-foreground">{crop.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <Badge variant="outline" className="text-xs capitalize">
                        {SEASON_LABELS[crop.season] || crop.season}
                      </Badge>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${getWaterBadgeColor(crop.water)}`}
                      >
                        Water: {crop.water}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <span className="font-medium">Soil:</span> {crop.soil}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <span className="font-medium">Temp:</span> {crop.minTemp}–
                      {crop.maxTemp}°C &nbsp;|&nbsp;
                      <span className="font-medium">Humidity:</span>{" "}
                      {crop.minHumidity}–{crop.maxHumidity}%
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Default state - no weather fetched */}
      {!weather && !loading && (
        <Card className="kisan-card">
          <CardContent className="py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Sprout className="w-8 h-8 text-primary" />
            </div>
            <p className="text-foreground font-medium text-lg">
              Enter your city to begin
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              We'll fetch your local weather and suggest the best crops to grow.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
