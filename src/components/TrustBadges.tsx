import { Shield, Lock, CheckCircle, UserCheck } from "lucide-react";
import { memo } from "react";

const badges = [
  {
    icon: Shield,
    text: "Проверка профилей"
  },
  {
    icon: Lock,
    text: "Безопасные данные"
  },
  {
    icon: CheckCircle,
    text: "Модерация 24/7"
  },
  {
    icon: UserCheck,
    text: "Реальные люди"
  }
];

const BadgeItem = memo(({ badge, index }: { badge: typeof badges[0]; index: number }) => {
  const Icon = badge.icon;
  return (
    <div 
      key={index}
      className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
    >
      <Icon className="w-5 h-5 text-primary" />
      <span className="text-sm md:text-base">{badge.text}</span>
    </div>
  );
});

export const TrustBadges = memo(() => {
  return (
    <div className="py-8 bg-background/50 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {badges.map((badge, index) => (
            <BadgeItem key={index} badge={badge} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
});