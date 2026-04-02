import { ChatUI } from "@/components/ChatUI";

export default function Home() {
  return (
    <main className="relative w-full h-screen min-h-[700px] flex flex-col overflow-hidden">
      {/* Background - same hero image from the template */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/46011e44-1f9d-4c5e-b716-300b8ce1381e_3840w.jpg"
          alt="Luxury Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10" />
      </div>

      {/* Chat Interface */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <header className="flex items-center justify-between px-6 md:px-12 py-5">
          <div className="flex items-center gap-3">
            <h1 className="text-white text-lg font-serif tracking-tight">
              Ollamito
            </h1>
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-sans">
              AI Chat
            </span>
          </div>
        </header>

        {/* Chat Area */}
        <ChatUI />
      </div>
    </main>
  );
}
