import { motion } from "motion/react";
import { Users, MessageCircle, Heart, MapPin } from "lucide-react";
import { memo } from "react";

export const HeroSection = memo(() => {
  return (
    <section className="relative overflow-hidden bg-background py-20 px-6 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl">
                Знакомься с новыми людьми рядом с тобой
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                Общайся с реальными людьми, находи друзей и тех, кто разделяет твои интересы.
              </p>
            </div>

            <motion.a
              href="https://xd32brd.newdatingjourney.com/ghvpx3u"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0 12px 35px rgba(255, 138, 101, 0.35)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-2xl shadow-lg transition-all hover:brightness-110"
            >
              👉 Начать знакомиться
            </motion.a>
          </div>

          {/* Right Column - Illustration */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-[3rem] p-12 aspect-square flex items-center justify-center">
              {/* Floating decorative elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 right-8"
              >
                <div className="bg-white rounded-full p-4 shadow-xl">
                  <Heart className="w-8 h-8 text-accent" fill="currentColor" />
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-8"
              >
                <div className="bg-white rounded-full p-3 shadow-xl">
                  <MessageCircle className="w-6 h-6 text-secondary" />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 right-12"
              >
                <div className="bg-white rounded-full p-3 shadow-xl">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
              </motion.div>

              {/* Central illustration */}
              <div className="relative z-10 space-y-6">
                <div className="flex justify-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <Users className="w-12 h-12 text-white" />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-24 h-24 bg-gradient-to-br from-accent to-orange-400 rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <MessageCircle className="w-12 h-12 text-white" />
                  </motion.div>
                </div>
                
                {/* Chat card mockup */}
                <div className="bg-white rounded-3xl p-6 shadow-2xl max-w-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-muted rounded-full w-24"></div>
                      <div className="h-2 bg-muted rounded-full w-16"></div>
                    </div>
                    <Heart className="w-5 h-5 text-accent" />
                  </div>
                  <div className="space-y-2 mb-3">
                    <div className="h-2 bg-muted rounded-full"></div>
                    <div className="h-2 bg-muted rounded-full w-4/5"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex-1"></div>
                    <div className="h-8 w-8 bg-accent/20 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});