import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { INDIAN_LANGUAGES, useLanguage } from "@/contexts/LanguageContext";
import { Globe, Sprout } from "lucide-react";
import { Link } from "react-router-dom";

export function Header() {
  const { t, language, setLanguage, currentLang } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-xs">
      <div className="flex items-center justify-between px-4 h-14">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sprout className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <span className="font-display font-bold text-lg text-foreground leading-none block">
              KisanSathi
            </span>
            <span className="text-[10px] text-muted-foreground leading-none block">
              किसान का साथी
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1.5 text-sm">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {currentLang.nativeName}
                </span>
                <span className="sm:hidden">
                  {language.toUpperCase().slice(0, 2)}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="max-h-72 overflow-y-auto w-48"
            >
              {INDIAN_LANGUAGES.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`flex justify-between ${language === lang.code ? "bg-primary/10 text-primary font-medium" : ""}`}
                >
                  <span>{lang.nativeName}</span>
                  <span className="text-xs text-muted-foreground">
                    {lang.name}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      {/* Language label */}
      <div className="px-4 pb-1 flex items-center gap-1">
        <span className="text-[10px] text-muted-foreground">
          {t("settings.language")}:
        </span>
        <span className="text-[10px] font-medium text-primary">
          {currentLang.nativeName}
        </span>
      </div>
    </header>
  );
}
