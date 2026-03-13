import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageCircle, Search, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  Category,
  Unit,
  type Vegetable,
  useGetAllVegetables,
} from "../hooks/useQueries";

const CATEGORY_LABELS: Record<string, string> = {
  all: "सभी",
  leafy: "🥬 पत्तेदार",
  roots: "🥕 जड़ वाली",
  fruits: "🍅 फल वाली",
  others: "🧅 अन्य",
};

const QTY_OPTIONS = ["½ kg", "1 kg", "2 kg"];

// Hindi name mapping (English name -> Hindi name)
const HINDI_NAMES: Record<string, string> = {
  Tomato: "टमाटर",
  Potato: "आलू",
  Onion: "प्याज",
  Garlic: "लहसुन",
  Ginger: "अदरक",
  Carrot: "गाजर",
  Cabbage: "पत्तागोभी",
  Cauliflower: "फूलगोभी",
  Spinach: "पालक",
  Eggplant: "बैंगन",
  Brinjal: "बैंगन",
  Okra: "भिंडी",
  "Lady Finger": "भिंडी",
  "Bottle Gourd": "लौकी",
  Lauki: "लौकी",
  "Bitter Gourd": "करेला",
  Karela: "करेला",
  "Ridge Gourd": "तुरई",
  Turai: "तुरई",
  Peas: "मटर",
  "Green Peas": "हरी मटर",
  Beans: "सेम",
  "French Beans": "फ्रेंच बींस",
  Cucumber: "खीरा",
  Pumpkin: "कद्दू",
  "Sweet Potato": "शकरकंद",
  Radish: "मूली",
  Beetroot: "चुकंदर",
  "Green Chilli": "हरी मिर्च",
  Chilli: "मिर्च",
  Capsicum: "शिमला मिर्च",
  Corn: "मकई",
  Mushroom: "मशरूम",
  Lemon: "नींबू",
  Coriander: "धनिया",
  Mint: "पुदीना",
  Fenugreek: "मेथी",
  Methi: "मेथी",
  Drumstick: "सहजन",
  "Raw Banana": "कच्चा केला",
  Broccoli: "ब्रोकली",
  "Spring Onion": "हरा प्याज",
  Curry: "करी पत्ता",
  "Curry Leaves": "करी पत्ता",
  Suran: "सूरन",
  Yam: "जिमीकंद",
  "Cluster Beans": "गवार",
  Gawar: "गवार",
  "Lotus Root": "कमल ककड़ी",
  "Elephant Yam": "जिमीकंद",
  "Raw Papaya": "कच्चा पपीता",
};

// Static sample data — shown instantly without waiting for backend
const SAMPLE_VEGETABLES: Vegetable[] = [
  {
    id: 1n,
    name: "Tomato",
    priceInINR: 30n,
    unit: Unit.kg,
    category: Category.fruits,
    available: true,
    imageEmoji: "🍅",
  },
  {
    id: 2n,
    name: "Potato",
    priceInINR: 25n,
    unit: Unit.kg,
    category: Category.roots,
    available: true,
    imageEmoji: "🥔",
  },
  {
    id: 3n,
    name: "Onion",
    priceInINR: 35n,
    unit: Unit.kg,
    category: Category.roots,
    available: true,
    imageEmoji: "🧅",
  },
  {
    id: 4n,
    name: "Garlic",
    priceInINR: 80n,
    unit: Unit.kg,
    category: Category.others,
    available: true,
    imageEmoji: "🧄",
  },
  {
    id: 5n,
    name: "Ginger",
    priceInINR: 60n,
    unit: Unit.kg,
    category: Category.others,
    available: true,
    imageEmoji: "🫚",
  },
  {
    id: 6n,
    name: "Carrot",
    priceInINR: 40n,
    unit: Unit.kg,
    category: Category.roots,
    available: true,
    imageEmoji: "🥕",
  },
  {
    id: 7n,
    name: "Cabbage",
    priceInINR: 20n,
    unit: Unit.kg,
    category: Category.leafy,
    available: true,
    imageEmoji: "🥬",
  },
  {
    id: 8n,
    name: "Cauliflower",
    priceInINR: 30n,
    unit: Unit.piece,
    category: Category.others,
    available: true,
    imageEmoji: "🥦",
  },
  {
    id: 9n,
    name: "Spinach",
    priceInINR: 20n,
    unit: Unit.bunch,
    category: Category.leafy,
    available: true,
    imageEmoji: "🌿",
  },
  {
    id: 10n,
    name: "Okra",
    priceInINR: 40n,
    unit: Unit.kg,
    category: Category.fruits,
    available: true,
    imageEmoji: "🫑",
  },
  {
    id: 11n,
    name: "Bottle Gourd",
    priceInINR: 25n,
    unit: Unit.kg,
    category: Category.fruits,
    available: true,
    imageEmoji: "🫙",
  },
  {
    id: 12n,
    name: "Bitter Gourd",
    priceInINR: 30n,
    unit: Unit.kg,
    category: Category.fruits,
    available: true,
    imageEmoji: "🥒",
  },
  {
    id: 13n,
    name: "Cucumber",
    priceInINR: 20n,
    unit: Unit.kg,
    category: Category.fruits,
    available: true,
    imageEmoji: "🥒",
  },
  {
    id: 14n,
    name: "Peas",
    priceInINR: 60n,
    unit: Unit.kg,
    category: Category.others,
    available: true,
    imageEmoji: "🫛",
  },
  {
    id: 15n,
    name: "Capsicum",
    priceInINR: 50n,
    unit: Unit.kg,
    category: Category.fruits,
    available: true,
    imageEmoji: "🫑",
  },
  {
    id: 16n,
    name: "Coriander",
    priceInINR: 15n,
    unit: Unit.bunch,
    category: Category.leafy,
    available: true,
    imageEmoji: "🌿",
  },
  {
    id: 17n,
    name: "Green Chilli",
    priceInINR: 30n,
    unit: Unit.kg,
    category: Category.others,
    available: true,
    imageEmoji: "🌶️",
  },
  {
    id: 18n,
    name: "Brinjal",
    priceInINR: 25n,
    unit: Unit.kg,
    category: Category.fruits,
    available: true,
    imageEmoji: "🍆",
  },
  {
    id: 19n,
    name: "Radish",
    priceInINR: 20n,
    unit: Unit.kg,
    category: Category.roots,
    available: true,
    imageEmoji: "🌱",
  },
  {
    id: 20n,
    name: "Fenugreek",
    priceInINR: 15n,
    unit: Unit.bunch,
    category: Category.leafy,
    available: true,
    imageEmoji: "🌿",
  },
];

function getHindiName(name: string): string | null {
  if (HINDI_NAMES[name]) return HINDI_NAMES[name];
  const key = Object.keys(HINDI_NAMES).find(
    (k) => k.toLowerCase() === name.toLowerCase(),
  );
  return key ? HINDI_NAMES[key] : null;
}

const WHATSAPP_BASE = "https://wa.me/917567198547?text=";

function buildSingleOrderMessage(veg: Vegetable, qty: string) {
  const hindi = getHindiName(veg.name);
  const displayName = hindi || veg.name;
  return encodeURIComponent(
    `नमस्ते Jay Ambe Vegetable! मुझे ऑर्डर करना है:\n${veg.imageEmoji} ${displayName} - ${qty} - ₹${veg.priceInINR}/${veg.unit}\n\nकृपया उपलब्धता और डिलीवरी समय बताएं। धन्यवाद!`,
  );
}

function buildMultiOrderMessage(
  items: Map<bigint, { veg: Vegetable; qty: string }>,
) {
  const lines = Array.from(items.values())
    .map(({ veg, qty }) => {
      const hindi = getHindiName(veg.name);
      const displayName = hindi || veg.name;
      return `${veg.imageEmoji} ${displayName} - ${qty} - ₹${veg.priceInINR}/${veg.unit}`;
    })
    .join("\n");
  return encodeURIComponent(
    `नमस्ते Jay Ambe Vegetable! मुझे ऑर्डर करना है:\n${lines}\n\nकृपया उपलब्धता और डिलीवरी समय बताएं। धन्यवाद!`,
  );
}

function VeggieCard({
  veg,
  index,
  selected,
  onToggleSelect,
}: {
  veg: Vegetable;
  index: number;
  selected: boolean;
  onToggleSelect: (id: bigint, qty: string) => void;
}) {
  const [qty, setQty] = useState("1 kg");
  const singleOrderUrl = `${WHATSAPP_BASE}${buildSingleOrderMessage(veg, qty)}`;
  const hindiName = getHindiName(veg.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      data-ocid={`catalog.item.${index + 1}`}
      onClick={() => veg.available && onToggleSelect(veg.id, qty)}
      className={`veggie-card-hover bg-card rounded-xl border-2 overflow-hidden flex flex-col cursor-pointer transition-all ${
        selected ? "border-primary shadow-lg scale-[1.02]" : "border-border"
      } ${!veg.available ? "opacity-60 cursor-not-allowed" : ""}`}
    >
      {/* Emoji area */}
      <div className="bg-gradient-to-br from-muted to-background flex items-center justify-center h-28 text-6xl relative">
        {veg.imageEmoji}
        {selected && (
          <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shadow">
            ✓
          </div>
        )}
        {!veg.available && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <Badge variant="secondary" className="text-xs font-semibold">
              उपलब्ध नहीं
            </Badge>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <div>
          <h3 className="font-display font-semibold text-base text-foreground leading-tight">
            {hindiName || veg.name}
          </h3>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="font-display text-2xl font-bold text-primary">
            ₹{veg.priceInINR.toString()}
          </span>
          <span className="text-muted-foreground text-sm font-body">
            / {veg.unit}
          </span>
        </div>

        {/* Quantity selector */}
        <div className="flex gap-1">
          {QTY_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQty(option);
                if (selected) {
                  onToggleSelect(veg.id, option);
                }
              }}
              data-ocid="catalog.toggle"
              className={`flex-1 text-xs py-1 px-1 rounded-md font-semibold border transition-all ${
                qty === option
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-1">
          {veg.available ? (
            <a
              href={singleOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-ocid="catalog.primary_button"
            >
              <Button
                size="sm"
                className="w-full gap-2 whatsapp-btn border-0 font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp ऑर्डर करें
              </Button>
            </a>
          ) : (
            <Button size="sm" disabled className="w-full gap-2 text-sm">
              <ShoppingCart className="w-4 h-4" />
              उपलब्ध नहीं
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function VegetableCatalog() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selectedItems, setSelectedItems] = useState<
    Map<bigint, { veg: Vegetable; qty: string }>
  >(new Map());

  const { data: liveVegetables, isError } = useGetAllVegetables();
  const vegetables =
    liveVegetables && liveVegetables.length > 0
      ? liveVegetables
      : SAMPLE_VEGETABLES;

  const filtered = useMemo(() => {
    let items = vegetables;
    if (activeCategory !== "all") {
      items = items.filter((v) => v.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          (getHindiName(v.name) || "").includes(q),
      );
    }
    return items;
  }, [vegetables, activeCategory, search]);

  function toggleSelect(id: bigint, qty: string) {
    setSelectedItems((prev) => {
      const next = new Map(prev);
      if (next.has(id)) {
        const existing = next.get(id)!;
        if (existing.qty !== qty) {
          next.set(id, { ...existing, qty });
        } else {
          next.delete(id);
        }
      } else {
        const veg = vegetables.find((v) => v.id === id);
        if (veg) next.set(id, { veg, qty });
      }
      return next;
    });
  }

  function clearSelection() {
    setSelectedItems(new Map());
  }

  const multiOrderUrl = `${WHATSAPP_BASE}${buildMultiOrderMessage(selectedItems)}`;

  return (
    <section id="catalog" className="py-14">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10">
          <p className="text-secondary font-body font-semibold text-sm uppercase tracking-widest mb-2">
            रोज़ ताज़ी सब्जियां
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            आज की सब्जियां 🛒
          </h2>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            सब्जी चुनें, मात्रा सेलेक्ट करें, और WhatsApp पर एक साथ ऑर्डर करें।
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 items-start sm:items-center justify-between">
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList
              className="bg-muted flex-wrap h-auto gap-1"
              data-ocid="catalog.filter.tab"
            >
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  data-ocid="catalog.tab"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="सब्जी खोजें..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-ocid="catalog.search_input"
            />
          </div>
        </div>

        {/* Error */}
        {isError && (
          <div className="text-center py-12" data-ocid="catalog.error_state">
            <p className="text-destructive font-body">
              सब्जियां लोड नहीं हो सकीं। कृपया दोबारा कोशिश करें।
            </p>
          </div>
        )}

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
              data-ocid="catalog.empty_state"
            >
              <div className="text-6xl mb-4">🥦</div>
              <p className="font-display text-xl font-semibold text-foreground mb-2">
                कोई सब्जी नहीं मिली
              </p>
              <p className="text-muted-foreground font-body text-sm">
                दूसरी कैटेगरी या नाम से खोजें
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.map((veg, i) => (
                <VeggieCard
                  key={veg.name}
                  veg={veg}
                  index={i}
                  selected={selectedItems.has(veg.id)}
                  onToggleSelect={toggleSelect}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* WhatsApp CTA */}
        {vegetables.length > 0 && selectedItems.size === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <a
              href="https://wa.me/917567198547?text=नमस्ते%2C%20मुझे%20Jay%20Ambe%20Vegetable%20से%20सब्जियां%20ऑर्डर%20करनी%20हैं"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="catalog.primary_button"
            >
              <Button
                size="lg"
                className="gap-3 whatsapp-btn border-0 font-semibold text-base px-8 py-6 shadow-orange"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp पर ऑर्डर करें
              </Button>
            </a>
          </motion.div>
        )}
      </div>

      {/* Floating multi-select cart bar */}
      <AnimatePresence>
        {selectedItems.size > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-lg"
            data-ocid="catalog.panel"
          >
            <div className="bg-card border border-border rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-sm">
                  {selectedItems.size} सब्जी चुनी गई
                </p>
                <p className="text-muted-foreground text-xs truncate">
                  {Array.from(selectedItems.values())
                    .map(
                      ({ veg, qty }) =>
                        `${veg.imageEmoji} ${getHindiName(veg.name) || veg.name} (${qty})`,
                    )
                    .join(", ")}
                </p>
              </div>
              <a
                href={multiOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="catalog.primary_button"
              >
                <Button
                  size="sm"
                  className="whatsapp-btn border-0 gap-2 font-semibold text-sm shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  सब ऑर्डर करें
                </Button>
              </a>
              <Button
                size="sm"
                variant="ghost"
                className="shrink-0 p-2"
                onClick={clearSelection}
                data-ocid="catalog.cancel_button"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
