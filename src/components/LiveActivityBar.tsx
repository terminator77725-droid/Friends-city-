import { useEffect, useState, useCallback, memo } from "react";
import { Users } from "lucide-react";

export const LiveActivityBar = memo(() => {
  const [onlineCount, setOnlineCount] = useState(847);

  const updateOnlineCount = useCallback(() => {
    setOnlineCount(prev => {
      const change = Math.floor(Math.random() * 10) - 4;
      const newCount = prev + change;
      return Math.max(800, Math.min(1200, newCount));
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(updateOnlineCount, 3000);
    return () => clearInterval(interval);
  }, [updateOnlineCount]);

  return (
    <div className="bg-gradient-to-r from-primary to-secondary text-white py-3 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <Users className="w-5 h-5" />
          <span className="text-sm md:text-base">
            <strong>{onlineCount.toLocaleString('ru-RU')}</strong> пользователей онлайн прямо сейчас
          </span>
        </div>
      </div>
    </div>
  );
});