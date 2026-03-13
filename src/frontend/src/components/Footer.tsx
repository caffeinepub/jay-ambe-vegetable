import { Leaf, MapPin, MessageCircle, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;
  const whatsappUrl =
    "https://wa.me/917567198547?text=Hello%2C%20I%20want%20to%20order%20vegetables%20from%20Jay%20Ambe%20Vegetable";

  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Main footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-primary-foreground">
                  Jay Ambe Vegetable
                </h3>
                <p className="text-xs text-primary-foreground/60">
                  Fresh Vegetables Daily
                </p>
              </div>
            </div>
            <p className="font-body text-sm text-primary-foreground/70 leading-relaxed">
              Your trusted neighbourhood vegetable shop in Kuber Nagar,
              Ahmedabad. Fresh produce at market prices with free home delivery.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-bold mb-4 text-primary-foreground">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                <p className="font-body text-sm text-primary-foreground/70">
                  A' Ward, Kuber Nagar,
                  <br />
                  Ahmedabad, Gujarat
                </p>
              </div>
              <a
                href="tel:7567198547"
                className="flex items-center gap-3 hover:text-secondary transition-colors"
                data-ocid="footer.phone_button"
              >
                <Phone className="w-4 h-4 text-secondary" />
                <span className="font-body text-sm font-semibold">
                  7567198547
                </span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-secondary transition-colors"
                data-ocid="footer.whatsapp_button"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span className="font-body text-sm font-semibold">
                  WhatsApp Order
                </span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-base font-bold mb-4 text-primary-foreground">
              Quick Links
            </h4>
            <div className="space-y-2">
              <a
                href="#catalog"
                className="block font-body text-sm text-primary-foreground/70 hover:text-secondary transition-colors"
                data-ocid="footer.link"
              >
                🥦 Today's Vegetables
              </a>
              <a
                href="#how-to-order"
                className="block font-body text-sm text-primary-foreground/70 hover:text-secondary transition-colors"
                data-ocid="footer.link"
              >
                📋 How to Order
              </a>
              <a
                href="#delivery"
                className="block font-body text-sm text-primary-foreground/70 hover:text-secondary transition-colors"
                data-ocid="footer.link"
              >
                🚚 Delivery Info
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-body text-sm text-primary-foreground/70 hover:text-secondary transition-colors"
                data-ocid="footer.whatsapp_link"
              >
                💬 Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-primary-foreground/50">
            © {year} Jay Ambe Vegetable. All rights reserved.
          </p>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
