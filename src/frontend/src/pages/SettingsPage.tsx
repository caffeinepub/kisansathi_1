import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { INDIAN_LANGUAGES, useLanguage } from "@/contexts/LanguageContext";
import { CheckCircle2, Globe, Info, Settings } from "lucide-react";

export function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-slate-600 to-slate-800 p-6 text-white shadow-lg">
        <div className="flex items-start gap-3">
          <Settings className="w-8 h-8 mt-0.5 shrink-0" />
          <div>
            <h1 className="font-display text-2xl font-bold">
              {t("settings.title")}
            </h1>
            <p className="text-white/80 text-sm mt-1">
              Configure language and app preferences
            </p>
          </div>
        </div>
      </div>

      {/* Language Selection */}
      <Card className="kisan-card">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="w-4 h-4 text-primary" />
            {t("settings.selectLanguage")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            All 22 official languages of India are supported. Select your
            preferred language.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {INDIAN_LANGUAGES.map((lang) => {
              const isActive = language === lang.code;
              return (
                <button
                  type="button"
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border-2 text-left transition-all ${
                    isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/50 hover:bg-accent"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm truncate">
                      {lang.nativeName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {lang.name}
                    </p>
                  </div>
                  {isActive && (
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card className="kisan-card">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Info className="w-4 h-4 text-primary" />
            About KisanSathi
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between items-center py-1.5 border-b border-border">
            <span className="text-sm text-muted-foreground">
              {t("settings.appVersion")}
            </span>
            <Badge variant="secondary">1.0.0</Badge>
          </div>
          <div className="flex justify-between items-center py-1.5 border-b border-border">
            <span className="text-sm text-muted-foreground">Languages</span>
            <Badge variant="secondary">22 Indian Languages</Badge>
          </div>
          <div className="flex justify-between items-center py-1.5 border-b border-border">
            <span className="text-sm text-muted-foreground">Data Storage</span>
            <Badge variant="secondary">Local (Your Device)</Badge>
          </div>
          <div className="flex justify-between items-center py-1.5">
            <span className="text-sm text-muted-foreground">Platform</span>
            <Badge variant="secondary">caffeine.ai</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card className="kisan-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            Important Helpline Numbers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[
            {
              name: "Kisan Call Center",
              number: "1800-180-1551",
              note: "24/7, Free",
            },
            { name: "PM-KISAN Helpline", number: "155261", note: "Mon–Fri" },
            { name: "Soil Health Card", number: "1800-180-1551", note: "Free" },
            {
              name: "Agricultural Insurance",
              number: "1800-116-515",
              note: "Free",
            },
          ].map((contact) => (
            <div
              key={contact.name}
              className="flex items-center justify-between py-1.5 border-b border-border last:border-0"
            >
              <div>
                <p className="text-sm font-medium">{contact.name}</p>
                <p className="text-xs text-muted-foreground">{contact.note}</p>
              </div>
              <a
                href={`tel:${contact.number}`}
                className="font-display font-bold text-primary text-sm hover:underline"
              >
                {contact.number}
              </a>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center py-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} KisanSathi. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Empowering Indian farmers with technology
        </p>
      </div>
    </div>
  );
}
