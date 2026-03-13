import { Button } from "@/components/ui/button";
import { MapPin, MessageCircle, Phone, Truck } from "lucide-react";
import { motion } from "motion/react";

export default function HeroBanner() {
  const whatsappUrl =
    "https://wa.me/917567198547?text=Hello%2C%20I%20want%20to%20order%20vegetables%20from%20Jay%20Ambe%20Vegetable";

  return (
    <section className="relative overflow-hidden">
      {/* Hero Image */}
      <div className="relative h-[420px] md:h-[500px]">
        <img
          src="/assets/generated/hero-vegetables.dim_1200x500.jpg"
          alt="Fresh vegetables at Jay Ambe Vegetable"
          className="w-full h-full object-cover"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-lg"
            >
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-secondary font-body font-semibold text-sm uppercase tracking-widest mb-2"
              >
                🌿 A' Ward, Kuber Nagar, Ahmedabad
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="font-display text-4xl md:text-5xl font-bold text-primary-foreground leading-tight mb-3"
              >
                Fresh Sabzi,
                <br />
                <span className="text-secondary">Ghar Tak! 🥬</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="font-body text-primary-foreground/90 text-base md:text-lg mb-6 leading-relaxed"
              >
                Daily fresh vegetables at market prices. Order via WhatsApp and
                get home delivery right at your doorstep.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="flex flex-wrap gap-3 mb-6"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.whatsapp_button"
                >
                  <Button
                    size="lg"
                    className="gap-2 whatsapp-btn border-0 font-semibold shadow-orange"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order on WhatsApp
                  </Button>
                </a>
                <a href="tel:7567198547" data-ocid="hero.phone_button">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 bg-white/10 border-white/50 text-white hover:bg-white/20 font-semibold"
                  >
                    <Phone className="w-5 h-5" />
                    7567198547
                  </Button>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Delivery Banner */}
      <div className="bg-secondary">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-secondary-foreground">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5" />
              <span className="font-body font-semibold text-sm">
                🎉 FREE Home Delivery
              </span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-secondary-foreground/30" />
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="font-body text-sm">
                Kuber Nagar ↔ Sardar Nagar, Ahmedabad
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
