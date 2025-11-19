import { motion } from "motion/react";
import { memo } from "react";

export const CTASection = memo(() => {
  return (
    <section className="py-24 px-6 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl mb-6">
          Готовы начать новые знакомства?
        </h2>
        <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
          Присоединяйтесь — это быстро и абсолютно бесплатно.
        </p>
        
        <motion.a
          href="https://xd32brd.newdatingjourney.com/ghvpx3u"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)" }}
          whileTap={{ scale: 0.95 }}
          className="inline-block bg-white text-primary px-10 py-5 rounded-2xl shadow-2xl transition-all hover:shadow-3xl"
        >
          👉 Присоединиться сейчас
        </motion.a>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="mb-2 text-3xl">8,500+</div>
            <p className="text-sm text-white/80">Активных пользователей</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="mb-2 text-3xl">Алматы</div>
            <p className="text-sm text-white/80">Крупнейший город</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="mb-2 text-3xl">98%</div>
            <p className="text-sm text-white/80">Довольных клиентов</p>
          </div>
        </div>
      </div>
    </section>
  );
});