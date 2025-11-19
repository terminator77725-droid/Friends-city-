import { Star } from "lucide-react";
import { memo, useMemo } from "react";

const testimonials = [
  {
    text: "Нашла много приятных людей для общения!",
    author: "Анна М.",
    gradient: "from-primary to-secondary"
  },
  {
    text: "Отличный сервис для поиска друзей и единомышленников.",
    author: "Дмитрий К.",
    gradient: "from-accent to-orange-400"
  },
  {
    text: "Просто, удобно, безопасно.",
    author: "Елена С.",
    gradient: "from-secondary to-primary"
  }
];

const StarRating = memo(() => {
  const stars = useMemo(() => Array(5).fill(0), []);
  
  return (
    <div className="flex gap-1 mb-6">
      {stars.map((_, i) => (
        <Star key={i} className="w-5 h-5 text-accent fill-accent" />
      ))}
    </div>
  );
});

const TestimonialCard = memo(({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) => (
  <div
    key={index}
    className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50"
  >
    <StarRating />
    <p className="mb-8 text-lg">"{testimonial.text}"</p>
    <div className="flex items-center gap-3">
      <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient}`}></div>
      <div>
        <p>{testimonial.author}</p>
      </div>
    </div>
  </div>
));

export function TestimonialsSection() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">
            К нам присоединяются тысячи пользователей каждый день
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}