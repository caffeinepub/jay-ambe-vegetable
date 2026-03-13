import { motion } from "motion/react";

const steps = [
  {
    emoji: "📋",
    step: "01",
    title: "Browse Vegetables",
    desc: "Check today's fresh vegetables and current market prices on this page.",
  },
  {
    emoji: "💬",
    step: "02",
    title: "WhatsApp or Call",
    desc: "Tap 'Order via WhatsApp' or call us directly at 7567198547 to place your order.",
  },
  {
    emoji: "🚚",
    step: "03",
    title: "Get Home Delivery",
    desc: "We deliver fresh vegetables right to your door in Kuber Nagar to Sardar Nagar area.",
  },
];

export default function HowToOrder() {
  return (
    <section id="how-to-order" className="py-14 bg-muted/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-secondary font-body font-semibold text-sm uppercase tracking-widest mb-2">
            Simple Process
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            How to Order? 🤔
          </h2>
          <p className="text-muted-foreground font-body max-w-sm mx-auto">
            Ordering fresh vegetables from Jay Ambe is as easy as sending a
            WhatsApp message!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              data-ocid={`order.item.${i + 1}`}
              className="relative bg-card rounded-2xl border border-border p-6 text-center"
            >
              {/* Step number */}
              <div className="absolute -top-3 left-6">
                <span className="bg-primary text-primary-foreground text-xs font-bold font-body px-3 py-1 rounded-full">
                  Step {step.step}
                </span>
              </div>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-6 text-muted-foreground text-xl z-10">
                  →
                </div>
              )}

              <div
                className="text-5xl mb-4 mt-2 animate-float"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                {step.emoji}
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="https://wa.me/917567198547?text=Hello%2C%20I%20want%20to%20order%20vegetables%20from%20Jay%20Ambe%20Vegetable"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="order.primary_button"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-orange"
          >
            <span className="text-xl">💬</span>
            Start Ordering Now
          </a>
        </div>
      </div>
    </section>
  );
}
