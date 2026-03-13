import { Button } from "@/components/ui/button";
import {
  Leaf,
  LogIn,
  LogOut,
  MessageCircle,
  Phone,
  Settings,
} from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

interface HeaderProps {
  onAdminClick: () => void;
  showAdmin: boolean;
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Header({ onAdminClick, showAdmin }: HeaderProps) {
  const { login, clear, isLoginSuccess, isLoggingIn, identity } =
    useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl =
    "https://wa.me/917567198547?text=Hello%2C%20I%20want%20to%20order%20vegetables%20from%20Jay%20Ambe%20Vegetable";

  function mobileNav(id: string) {
    scrollTo(id);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-xs">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-green">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-primary leading-tight">
                Jay Ambe Vegetable
              </h1>
              <p className="text-xs text-muted-foreground font-body">
                Fresh Vegetables Daily 🌿
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            <a
              href="#catalog"
              data-ocid="nav.link"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-muted"
            >
              Vegetables
            </a>
            <a
              href="#how-to-order"
              data-ocid="nav.link"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-muted"
            >
              How to Order
            </a>
            <a
              href="#delivery"
              data-ocid="nav.link"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-muted"
            >
              Delivery
            </a>

            <a href="tel:7567198547" data-ocid="header.phone_button">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </Button>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="header.whatsapp_button"
            >
              <Button size="sm" className="gap-2 whatsapp-btn border-0">
                <MessageCircle className="w-4 h-4" />
                WhatsApp Order
              </Button>
            </a>

            {isLoginSuccess && identity ? (
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Button
                    variant={showAdmin ? "default" : "outline"}
                    size="sm"
                    onClick={onAdminClick}
                    data-ocid="header.admin_button"
                    className="gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    Admin
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clear}
                  data-ocid="header.logout_button"
                  className="gap-2 text-muted-foreground"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={login}
                disabled={isLoggingIn}
                data-ocid="header.login_button"
                className="gap-2 text-muted-foreground"
              >
                <LogIn className="w-4 h-4" />
                {isLoggingIn ? "Logging in..." : "Admin Login"}
              </Button>
            )}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="header.toggle"
            aria-label="Toggle menu"
          >
            <div className="space-y-1">
              <span className="block w-5 h-0.5 bg-foreground" />
              <span className="block w-5 h-0.5 bg-foreground" />
              <span className="block w-5 h-0.5 bg-foreground" />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-border flex flex-col gap-2">
            <button
              type="button"
              className="text-sm font-medium py-2 px-3 hover:bg-muted rounded-md text-left"
              onClick={() => mobileNav("catalog")}
              data-ocid="nav.mobile_link"
            >
              Vegetables
            </button>
            <button
              type="button"
              className="text-sm font-medium py-2 px-3 hover:bg-muted rounded-md text-left"
              onClick={() => mobileNav("how-to-order")}
              data-ocid="nav.mobile_link"
            >
              How to Order
            </button>
            <button
              type="button"
              className="text-sm font-medium py-2 px-3 hover:bg-muted rounded-md text-left"
              onClick={() => mobileNav("delivery")}
              data-ocid="nav.mobile_link"
            >
              Delivery
            </button>
            <div className="flex gap-2 pt-1">
              <a
                href="tel:7567198547"
                className="flex-1"
                data-ocid="header.mobile_phone_button"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 border-primary text-primary"
                >
                  <Phone className="w-4 h-4" />
                  Call
                </Button>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
                data-ocid="header.mobile_whatsapp_button"
              >
                <Button
                  size="sm"
                  className="w-full gap-2 whatsapp-btn border-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </Button>
              </a>
            </div>
            {isLoginSuccess && identity ? (
              <div className="flex gap-2">
                {isAdmin && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      onAdminClick();
                      setMobileOpen(false);
                    }}
                    data-ocid="header.mobile_admin_button"
                    className="flex-1 gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    Admin
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clear}
                  data-ocid="header.mobile_logout_button"
                  className="flex-1 gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={login}
                disabled={isLoggingIn}
                data-ocid="header.mobile_login_button"
                className="gap-2"
              >
                <LogIn className="w-4 h-4" />
                {isLoggingIn ? "Logging in..." : "Admin Login"}
              </Button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
