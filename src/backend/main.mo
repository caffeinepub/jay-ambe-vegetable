import List "mo:core/List";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Vegetable types
  public type Unit = {
    #kg;
    #bunch;
    #piece;
  };

  public type Category = {
    #leafy;
    #roots;
    #fruits;
    #others;
  };

  public type Vegetable = {
    id : Nat;
    name : Text;
    priceInINR : Nat;
    unit : Unit;
    category : Category;
    available : Bool;
    imageEmoji : Text;
  };

  // Vegetable store
  let vegetables = Map.empty<Nat, Vegetable>();
  var nextId = 1;

  // Seed with common vegetables
  func seedVegetables() {
    let initialVeggies = [
      {
        name = "Tomato";
        priceInINR = 40;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🍅";
      },
      {
        name = "Potato";
        priceInINR = 25;
        unit = #kg;
        category = #roots;
        available = true;
        imageEmoji = "🥔";
      },
      {
        name = "Onion";
        priceInINR = 35;
        unit = #kg;
        category = #roots;
        available = true;
        imageEmoji = "🧅";
      },
      {
        name = "Spinach";
        priceInINR = 20;
        unit = #bunch;
        category = #leafy;
        available = true;
        imageEmoji = "🥬";
      },
      {
        name = "Carrot";
        priceInINR = 30;
        unit = #kg;
        category = #roots;
        available = true;
        imageEmoji = "🥕";
      },
      {
        name = "Cauliflower";
        priceInINR = 45;
        unit = #piece;
        category = #fruits;
        available = true;
        imageEmoji = "🥦";
      },
      {
        name = "Cabbage";
        priceInINR = 25;
        unit = #kg;
        category = #leafy;
        available = true;
        imageEmoji = "🥬";
      },
      {
        name = "Brinjal";
        priceInINR = 35;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🍆";
      },
      {
        name = "Ladies Finger";
        priceInINR = 40;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🦑";
      },
      {
        name = "Coriander";
        priceInINR = 10;
        unit = #bunch;
        category = #leafy;
        available = true;
        imageEmoji = "🌿";
      },
      {
        name = "Peas";
        priceInINR = 50;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🥦";
      },
      {
        name = "Capsicum";
        priceInINR = 60;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🫑";
      },
      {
        name = "Beans";
        priceInINR = 45;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🌱";
      },
      {
        name = "Radish";
        priceInINR = 30;
        unit = #kg;
        category = #roots;
        available = true;
        imageEmoji = "🌰";
      },
      {
        name = "Pumpkin";
        priceInINR = 20;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🎃";
      },
      {
        name = "Bottle Gourd";
        priceInINR = 25;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🥒";
      },
      {
        name = "Methi";
        priceInINR = 15;
        unit = #bunch;
        category = #leafy;
        available = true;
        imageEmoji = "🌿";
      },
      {
        name = "Ginger";
        priceInINR = 80;
        unit = #kg;
        category = #roots;
        available = true;
        imageEmoji = "🥔";
      },
      {
        name = "Garlic";
        priceInINR = 120;
        unit = #kg;
        category = #roots;
        available = true;
        imageEmoji = "🧄";
      },
      {
        name = "Cucumber";
        priceInINR = 30;
        unit = #kg;
        category = #fruits;
        available = true;
        imageEmoji = "🥒";
      },
    ];

    for (veg in initialVeggies.values()) {
      let veggie : Vegetable = {
        id = nextId;
        name = veg.name;
        priceInINR = veg.priceInINR;
        unit = veg.unit;
        category = veg.category;
        available = veg.available;
        imageEmoji = veg.imageEmoji;
      };
      vegetables.add(nextId, veggie);
      nextId += 1;
    };
  };

  seedVegetables();

  // Public queries (no authentication required)
  public query ({ caller }) func getAllVegetables() : async [Vegetable] {
    vegetables.values().toArray();
  };

  public query ({ caller }) func getVegetablesByCategory(category : Category) : async [Vegetable] {
    let filtered = List.empty<Vegetable>();
    for (veg in vegetables.values()) {
      if (veg.category == category) {
        filtered.add(veg);
      };
    };
    filtered.toArray();
  };

  public query ({ caller }) func getVegetableById(id : Nat) : async ?Vegetable {
    vegetables.get(id);
  };

  // Admin-only methods
  public shared ({ caller }) func addVegetable(name : Text, priceInINR : Nat, unit : Unit, category : Category, imageEmoji : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add vegetables");
    };

    let newVeg : Vegetable = {
      id = nextId;
      name;
      priceInINR;
      unit;
      category;
      available = true;
      imageEmoji;
    };

    vegetables.add(nextId, newVeg);
    nextId += 1;
  };

  public shared ({ caller }) func updateVegetable(id : Nat, name : Text, priceInINR : Nat, unit : Unit, category : Category, available : Bool, imageEmoji : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update vegetables");
    };

    switch (vegetables.get(id)) {
      case (null) { Runtime.trap("Vegetable not found") };
      case (?_) {
        let updatedVeg : Vegetable = {
          id;
          name;
          priceInINR;
          unit;
          category;
          available;
          imageEmoji;
        };
        vegetables.add(id, updatedVeg);
      };
    };
  };

  public shared ({ caller }) func deleteVegetable(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete vegetables");
    };

    if (not vegetables.containsKey(id)) {
      Runtime.trap("Vegetable not found");
    };

    vegetables.remove(id);
  };

  public shared ({ caller }) func toggleAvailability(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can change availability");
    };

    switch (vegetables.get(id)) {
      case (null) { Runtime.trap("Vegetable not found") };
      case (?veg) {
        let updatedVeg : Vegetable = {
          id = veg.id;
          name = veg.name;
          priceInINR = veg.priceInINR;
          unit = veg.unit;
          category = veg.category;
          available = not veg.available;
          imageEmoji = veg.imageEmoji;
        };
        vegetables.add(id, updatedVeg);
      };
    };
  };
};
