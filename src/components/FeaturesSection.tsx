import { Shield, Star, MapPin, Zap } from "lucide-react";
import { memo } from "react";

const features = [
  {
    icon: Shield,
    title: "Безопасное общение",
    description: "Мы проверяем профили на базовом уровне, чтобы вы чувствовали себя спокойно.",
    bgColor: "bg-primary/10",
    iconColor: "text-primary"
  },
  {
    icon: Star,
    title: "Подбор по интересам",
    description: "Находите людей, которые разделяют ваши увлечения.",
    bgColor: "bg-accent/10",
    iconColor: "text-accent"
  },
  {
    icon: MapPin,
    title: "Люди рядом",
    description: "Удобный поиск новых знакомых в вашем городе.",
    bgColor: "bg-secondary/10",
    iconColor: "text-secondary"
  },
  {
    icon: Zap,
    title: "Быстрый старт",
    description: "Регистрация занимает меньше минуты.",
    bgColor: "bg-gradient-to-br from-primary/10 to-secondary/10",
    iconColor: "text-primary"
  }
];

const FeatureCard = memo(({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const Icon = feature.icon;
  return (
    <div
      key={index}
      className="bg-card rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 border border-border/50 hover:border-border"
    >
      <div className={`w-16 h-16 rounded-full ${feature.bgColor} flex items-center justify-center mb-6 ${feature.iconColor}`}>
        <Icon className="w-8 h-8" strokeWidth={2} />
      </div>
      <h3 className="mb-3">{feature.title}</h3>
      <p className="text-muted-foreground">{feature.description}</p>
    </div>
  );
});

export const FeaturesSection = memo(() => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">Преимущества сервиса</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Мы создали платформу, где каждый найдёт себе компанию по душе
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
});