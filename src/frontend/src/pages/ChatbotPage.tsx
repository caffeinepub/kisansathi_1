import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import { FAQ_DATA } from "@/data/cropData";
import { Bot, MessageCircle, Send, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
  timestamp: string;
}

const LS_KEY = "kisansathi_chat";

function loadMessages(): Message[] {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}

function findAnswer(query: string): string {
  const lower = query.toLowerCase();
  for (const faq of FAQ_DATA) {
    if (faq.keywords.some((kw) => lower.includes(kw))) {
      return faq.answer;
    }
  }
  return "I don't have specific information on that. Please contact your local Krishi Vigyan Kendra (KVK) or call Kisan Call Center: 1800-180-1551 (Toll Free, available 24/7 in multiple Indian languages).";
}

const QUICK_QUESTIONS = [
  "When to sow kharif crops?",
  "How to control pests in wheat?",
  "What fertilizer for rice?",
  "Tell me about drip irrigation",
  "PM Kisan subsidy scheme",
];

export function ChatbotPage() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>(loadMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Add greeting message on first load
  // biome-ignore lint/correctness/useExhaustiveDependencies: only run once on mount
  useEffect(() => {
    if (messages.length === 0) {
      const greeting: Message = {
        id: "greeting",
        role: "bot",
        text: t("chatbot.greeting"),
        timestamp: new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages([greeting]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message/typing changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setIsTyping(true);

    setTimeout(
      () => {
        const answer = findAnswer(text);
        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "bot",
          text: answer,
          timestamp: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        const final = [...updated, botMsg];
        setMessages(final);
        localStorage.setItem(LS_KEY, JSON.stringify(final));
        setIsTyping(false);
      },
      800 + Math.random() * 600,
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function clearChat() {
    setMessages([]);
    localStorage.removeItem(LS_KEY);
    setTimeout(() => {
      const greeting: Message = {
        id: "greeting",
        role: "bot",
        text: t("chatbot.greeting"),
        timestamp: new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages([greeting]);
    }, 100);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-purple-800 p-6 text-white shadow-lg">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <MessageCircle className="w-8 h-8 mt-0.5 shrink-0" />
            <div>
              <h1 className="font-display text-2xl font-bold">
                {t("chatbot.title")}
              </h1>
              <p className="text-white/80 text-sm mt-1">
                Ask about crops, weather, pests, government schemes & more
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearChat}
            className="text-white/70 hover:text-white hover:bg-white/10 text-xs"
          >
            Clear
          </Button>
        </div>
      </div>

      {/* Quick questions */}
      <div className="flex flex-wrap gap-2">
        {QUICK_QUESTIONS.map((q) => (
          <button
            type="button"
            key={q}
            onClick={() => sendMessage(q)}
            className="text-xs bg-secondary hover:bg-primary hover:text-primary-foreground text-secondary-foreground px-3 py-1.5 rounded-full border border-border transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat window */}
      <Card className="kisan-card">
        <div
          className="h-[420px] overflow-y-auto p-4 space-y-4"
          id="chat-messages"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === "bot"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {msg.role === "bot" ? (
                  <Bot className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                    : "bg-secondary text-secondary-foreground rounded-tl-sm"
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p
                  className={`text-[10px] mt-1 ${
                    msg.role === "user"
                      ? "text-primary-foreground/60"
                      : "text-muted-foreground"
                  }`}
                >
                  {msg.timestamp}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-border p-3">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("chatbot.placeholder")}
              className="flex-1 h-11 text-base"
              disabled={isTyping}
            />
            <Button
              type="submit"
              disabled={!input.trim() || isTyping}
              size="lg"
              className="gap-1"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t("chatbot.send")}</span>
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Kisan Call Center: <strong>1800-180-1551</strong> (Toll Free, 24/7)
          </p>
        </div>
      </Card>
    </div>
  );
}
