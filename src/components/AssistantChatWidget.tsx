import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { ASSET_INVENTORY } from '../config/assets';
import { LanguageCode } from '../types/travel';
import {
  ASSISTANT_UI_COPY,
  AssistantAction,
  generateAssistantReply,
} from '../utils/assistantChat';
import { CelestialMenuBackdrop } from './CelestialMenuBackdrop';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actions?: AssistantAction[];
}

interface AssistantChatWidgetProps {
  lang: LanguageCode;
  onOpenVisaMenu: () => void;
  onOpenTourPackagesMenu: () => void;
  onOpenEgyptMenu: () => void;
  onScrollToContact: () => void;
  onPrefillInquiry?: (destinationIndex: 0 | 1 | 2 | 3 | 4 | 5, note?: string) => void;
}

export const AssistantChatWidget: React.FC<AssistantChatWidgetProps> = ({
  lang,
  onOpenVisaMenu,
  onOpenTourPackagesMenu,
  onOpenEgyptMenu,
  onScrollToContact,
  onPrefillInquiry,
}) => {
  const copy = ASSISTANT_UI_COPY[lang];
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'assistant',
      text: copy.welcomeText,
    },
  ]);

  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0]?.id === 'welcome') {
        return [{ id: 'welcome', sender: 'assistant', text: copy.welcomeText }];
      }
      return prev;
    });
  }, [copy.welcomeText]);

  useEffect(() => {
    if (isOpen && messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendUserMessage = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;

    const reply = generateAssistantReply(trimmed, lang);
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: trimmed },
      { id: `a-${stamp}`, sender: 'assistant', text: reply.text, actions: reply.actions },
    ]);
    setInputValue('');
  };

  const resetConversation = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: copy.welcomeText,
      },
    ]);
    setInputValue('');
  };

  const handleActionClick = (action: AssistantAction) => {
    if (action.actionType === 'openVisaMenu') {
      setIsOpen(false);
      onOpenVisaMenu();
    } else if (action.actionType === 'openTourPackages') {
      setIsOpen(false);
      onOpenTourPackagesMenu();
    } else if (action.actionType === 'openEgyptMenu') {
      setIsOpen(false);
      onOpenEgyptMenu();
    } else if (action.actionType === 'prefillForm' && action.prefillForm) {
      setIsOpen(false);
      if (onPrefillInquiry) {
        onPrefillInquiry(action.prefillForm.destinationIndex, action.prefillForm.note);
      } else {
        onScrollToContact();
      }
    } else if (action.actionType === 'scrollToContact') {
      setIsOpen(false);
      onScrollToContact();
    }
  };

  return (
    <div className="fixed bottom-5 end-5 z-40">
      {isOpen && (
        <section
          id="assistant-chat-panel"
          data-testid="assistant-chat-panel"
          aria-label={copy.title}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[min(560px,calc(100vh-7rem))] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1B32] shadow-2xl overflow-hidden"
        >
          {/* Celestial Starlight Header */}
          <div className="relative shrink-0 overflow-hidden px-4 py-3.5 bg-[#071326] text-white flex items-center justify-between gap-2.5 border-b border-white/10">
            <CelestialMenuBackdrop variant="header" />

            <div className="relative z-10 flex items-center gap-3 min-w-0">
              <img
                src={ASSET_INVENTORY.brandBlueLogo}
                alt=""
                aria-hidden="true"
                className="w-9 h-9 rounded-xl object-cover border border-[#E3C27A]/45 shrink-0 shadow-sm"
              />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-white truncate">{copy.title}</h3>
                <p className="text-[11px] text-slate-300 truncate">{copy.subtitle}</p>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-1 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={resetConversation}
                  aria-label={copy.resetLabel}
                  title={copy.resetLabel}
                  className="h-8 w-8 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={copy.closeLabel}
                className="h-8 w-8 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={messagesContainerRef}
            className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3.5 bg-[#F1F5F9] dark:bg-[#07111F]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`flex items-end gap-2 max-w-[92%] ${
                    msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  {msg.sender === 'assistant' && (
                    <img
                      src={ASSET_INVENTORY.brandBlueLogo}
                      alt=""
                      aria-hidden="true"
                      className="w-6 h-6 rounded-full object-cover border border-[#E3C27A]/50 shrink-0 mb-0.5 shadow-xs"
                    />
                  )}

                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-br from-[#0393D2] to-[#0284C7] text-white rounded-br-sm'
                        : 'bg-white dark:bg-[#0F213B] text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/80 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 ps-8 max-w-[96%]">
                    {msg.actions.map((action, idx) =>
                      action.href ? (
                        <a
                          key={idx}
                          href={action.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-[#0393D2]/10 text-[#0393D2] dark:text-[#38BDF8] hover:bg-[#0393D2] hover:text-white text-[11px] font-semibold transition-colors"
                        >
                          <span>{action.label}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleActionClick(action)}
                          className={`inline-flex items-center gap-1 h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${
                            action.actionType === 'prefillForm'
                              ? 'bg-[#0B1B32] dark:bg-[#0393D2] text-white hover:bg-[#0393D2] dark:hover:bg-[#0284C7]'
                              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B2E] text-[#0B1B32] dark:text-white hover:border-[#0393D2]'
                          }`}
                        >
                          <span>{action.label}</span>
                          <ArrowUpRight className="w-3 h-3 opacity-80" aria-hidden="true" />
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div className="shrink-0 px-3 py-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#091628] flex items-center gap-1.5 overflow-x-auto">
            {copy.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendUserMessage(prompt)}
                className="shrink-0 whitespace-nowrap h-7 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1B2E] text-slate-700 dark:text-slate-200 hover:border-[#0393D2] hover:text-[#0393D2] dark:hover:text-[#38BDF8] text-[11px] font-medium transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendUserMessage(inputValue);
            }}
            className="shrink-0 p-2.5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1B32] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={copy.inputPlaceholder}
              aria-label={copy.inputPlaceholder}
              className="flex-1 h-9 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#07111F] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0393D2]"
            />
            <button
              type="submit"
              aria-label={copy.sendLabel}
              className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#0B1B32] to-[#122B4E] dark:from-[#0393D2] dark:to-[#0284C7] text-white hover:brightness-110 inline-flex items-center justify-center shrink-0 transition-all"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Assistant Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        data-testid="assistant-chat-launcher"
        aria-expanded={isOpen}
        aria-controls="assistant-chat-panel"
        className="h-12 ps-2 pe-4 rounded-xl bg-gradient-to-r from-[#0B1B32] to-[#122B4E] dark:from-[#0393D2] dark:to-[#0284C7] hover:brightness-110 text-white shadow-xl border border-[#E3C27A]/40 dark:border-white/20 inline-flex items-center gap-2.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B48]"
      >
        <img
          src={ASSET_INVENTORY.brandBlueLogo}
          alt=""
          aria-hidden="true"
          className="w-8 h-8 rounded-lg object-cover border border-white/20 shrink-0"
        />
        <span>{copy.launcherLabel}</span>
      </button>
    </div>
  );
};
