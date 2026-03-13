import { Clock, MapPin, Phone, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";

const infoCards = [
  {
    icon: MapPin,
    title: "Delivery Area",
    content: "Kuber Nagar to Sardar Nagar",
    sub: "A' Ward, Ahmedabad",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Clock,
    title: "Delivery Hours",
    content: "Morning: 7AM – 11AM",
    sub: "Evening: 5PM – 8PM",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: ShoppingBag,
    title: "Minimum Order",
    content: "₹100 Minimum",
    sub: "Free delivery on all orders",
    color: "text-accent-foreground",
    bg: "bg-accent/30",
  },
  {
    icon: Phone,
    title: "Contact Us",
    content: "7567198547",
    sub: "WhatsApp & Call both accepted",
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

export default function DeliveryInfo() {
  return (
    <section id="delivery" className="py-14">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-secondary font-body font-semibold text-sm uppercase tracking-widest mb-2">
            Delivery Details
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            We Come to You 🚚
          </h2>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            Serving the local Kuber Nagar to Sardar Nagar neighbourhood of
            Ahmedabad with fresh vegetables every day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {infoCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              data-ocid={`delivery.item.${i + 1}`}
              className="bg-card rounded-2xl border border-border p-5 flex flex-col gap-3"
            >
              <div
                className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center`}
              >
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <div>
                <p className="font-body text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                  {card.title}
                </p>
                <p className="font-display font-bold text-foreground text-base">
                  {card.content}
                </p>
                <p className="font-body text-sm text-muted-foreground mt-0.5">
                  {card.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map area visualization */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 max-w-2xl mx-auto bg-card rounded-2xl border border-border p-6 text-center"
        >
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="font-body font-semibold text-sm text-foreground">
                Kuber Nagar
              </span>
            </div>
            <div className="flex items-center gap-1 text-secondary">
              <span className="text-lg">←</span>
              <span className="font-body text-xs text-muted-foreground px-2">
                Free Delivery Zone
              </span>
              <span className="text-lg">→</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-secondary" />
              <span className="font-body font-semibold text-sm text-foreground">
                Sardar Nagar
              </span>
            </div>
          </div>
          <p className="mt-4 font-body text-sm text-muted-foreground">
            📍 Shop:{" "}
            <strong className="text-foreground">
              A' Ward, Kuber Nagar, Ahmedabad
            </strong>{" "}
            — Come visit or order from home!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
