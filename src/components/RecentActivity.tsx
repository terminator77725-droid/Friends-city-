import { useEffect, useState, useCallback, useMemo, memo } from "react";
import { MapPin } from "lucide-react";

const cities = [
  "Алматы", "Астана", "Шымкент", "Караганда", 
  "Актобе", "Тараз", "Павлодар", "Усть-Каменогорск", 
  "Семей", "Атырау", "Костанай", "Кызылорда",
  "Уральск", "Петропавловск", "Актау", "Темиртау"
];

interface Activity {
  id: number;
  city: string;
  time: string;
}

function generateActivity(): Activity {
  return {
    id: Date.now(),
    city: cities[Math.floor(Math.random() * cities.length)],
    time: "только что"
  };
}

const ActivityItem = memo(({ activity, index }: { activity: Activity; index: number }) => (
  <div
    className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-6 flex items-center gap-4 border border-border/50 animate-in fade-in slide-in-from-top-4 duration-500"
    style={{ animationDelay: `${index * 100}ms` }}
  >
    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
      <MapPin className="w-6 h-6 text-white" />
    </div>
    <div className="flex-1">
      <p className="mb-1">
        Новая регистрация в городе <strong>{activity.city}</strong>
      </p>
      <p className="text-sm text-muted-foreground">{activity.time}</p>
    </div>
    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
  </div>
));

export function RecentActivity() {
  const [activities, setActivities] = useState<Activity[]>(() => [
    generateActivity(),
    { ...generateActivity(), id: Date.now() - 1, time: "1 минуту назад" },
    { ...generateActivity(), id: Date.now() - 2, time: "2 минуты назад" },
    { ...generateActivity(), id: Date.now() - 3, time: "3 минуты назад" }
  ]);

  const updateActivities = useCallback(() => {
    setActivities(prev => {
      const newActivity = generateActivity();
      return [newActivity, ...prev.slice(0, 3)];
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(updateActivities, 5000);
    return () => clearInterval(interval);
  }, [updateActivities]);

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">Недавняя активность</h2>
          <p className="text-muted-foreground text-lg">
            Новые пользователи присоединяются каждую минуту
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          {activities.map((activity, index) => (
            <ActivityItem key={activity.id} activity={activity} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}