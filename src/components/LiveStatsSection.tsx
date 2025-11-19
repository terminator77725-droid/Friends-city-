import { useEffect, useState, useRef, memo } from "react";
import { Heart, MessageCircle, Users, CheckCircle } from "lucide-react";

interface Stat {
  icon: any;
  label: string;
  value: number;
  suffix: string;
  color: string;
}

const stats: Stat[] = [
  {
    icon: Users,
    label: "Активных пользователей",
    value: 8500,
    suffix: "+",
    color: "text-primary"
  },
  {
    icon: Heart,
    label: "Успешных знакомств",
    value: 2800,
    suffix: "+",
    color: "text-accent"
  },
  {
    icon: MessageCircle,
    label: "Сообщений каждый день",
    value: 35000,
    suffix: "+",
    color: "text-secondary"
  },
  {
    icon: CheckCircle,
    label: "Проверенных профилей",
    value: 98,
    suffix: "%",
    color: "text-primary"
  }
];

const AnimatedCounter = memo(({ end, duration = 2000 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isVisible]);

  return <span ref={elementRef}>{count.toLocaleString('ru-RU')}</span>;
});

export function LiveStatsSection() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">Наши достижения</h2>
          <p className="text-muted-foreground text-lg">
            Тысячи людей уже нашли свою компанию
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 mb-6 ${stat.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div className="text-4xl mb-2">
                  <AnimatedCounter end={stat.value} />
                  {stat.suffix}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}