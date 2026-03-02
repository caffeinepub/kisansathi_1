import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import AccessControl "./authorization/access-control";
import MixinAuth "./authorization/MixinAuthorization";
import BlobMixin "./blob-storage/Mixin";
import HttpOutcall "./http-outcalls/outcall";

persistent actor KisanSathi {
  let accessControlState = AccessControl.initState();
  include MixinAuth accessControlState;
  include BlobMixin ();

  // ---- Types ----
  type FarmerProfile = {
    id : Principal;
    name : Text;
    phone : Text;
    state : Text;
    district : Text;
    createdAt : Int;
  };

  type FamilyMember = {
    id : Nat;
    farmerId : Principal;
    name : Text;
    role : Text;
    phone : Text;
  };

  type Expense = {
    id : Nat;
    owner : Principal;
    category : Text;
    amount : Float;
    description : Text;
    date : Text;
    cropName : Text;
    createdAt : Int;
  };

  type EquipmentListing = {
    id : Nat;
    ownerPrincipal : Principal;
    name : Text;
    description : Text;
    pricePerDay : Float;
    location : Text;
    state : Text;
    district : Text;
    ownerContact : Text;
    available : Bool;
    category : Text;
    createdAt : Int;
  };

  type RentalRequest = {
    id : Nat;
    equipmentId : Nat;
    requesterName : Text;
    requesterPhone : Text;
    fromDate : Text;
    toDate : Text;
    message : Text;
    status : Text;
    createdAt : Int;
  };

  // ---- State ----
  var farmerProfiles : [FarmerProfile] = [];
  var familyMembers : [FamilyMember] = [];
  var expenses : [Expense] = [];
  var equipmentListings : [EquipmentListing] = [];
  var rentalRequests : [RentalRequest] = [];

  var nextFamilyId : Nat = 1;
  var nextExpenseId : Nat = 1;
  var nextEquipmentId : Nat = 4;
  var nextRentalId : Nat = 1;
  var seeded : Bool = false;

  // ---- Seed Sample Equipment ----
  func seedData() {
    if (seeded) return;
    seeded := true;
    equipmentListings := [
      {
        id = 1;
        ownerPrincipal = Principal.fromText("2vxsx-fae");
        name = "Mahindra Tractor 35HP";
        description = "Well maintained tractor with rotavator attachment.";
        pricePerDay = 1500.0;
        location = "Village Rampur";
        state = "Punjab";
        district = "Ludhiana";
        ownerContact = "9876543210";
        available = true;
        category = "tractor";
        createdAt = 0;
      },
      {
        id = 2;
        ownerPrincipal = Principal.fromText("2vxsx-fae");
        name = "Paddy Transplanter";
        description = "8-row paddy transplanter. Reduces labor cost.";
        pricePerDay = 800.0;
        location = "Village Khatkar";
        state = "Punjab";
        district = "Patiala";
        ownerContact = "9876543211";
        available = true;
        category = "other";
        createdAt = 0;
      },
      {
        id = 3;
        ownerPrincipal = Principal.fromText("2vxsx-fae");
        name = "Diesel Water Pump 5HP";
        description = "Portable water pump for irrigation.";
        pricePerDay = 300.0;
        location = "Village Bassi";
        state = "Haryana";
        district = "Hisar";
        ownerContact = "9876543212";
        available = true;
        category = "pump";
        createdAt = 0;
      },
    ];
  };

  seedData();

  // ---- Farmer Profile ----
  public shared ({ caller }) func registerFarmer(name : Text, phone : Text, state : Text, district : Text) : async Bool {
    let existing = farmerProfiles.find(func(p : FarmerProfile) : Bool { p.id == caller });
    switch (existing) {
      case (?_) { false };
      case null {
        let profile : FarmerProfile = {
          id = caller;
          name;
          phone;
          state;
          district;
          createdAt = Time.now();
        };
        farmerProfiles := farmerProfiles.concat([profile]);
        true;
      };
    };
  };

  public query ({ caller }) func getFarmerProfile() : async ?FarmerProfile {
    farmerProfiles.find(func(p : FarmerProfile) : Bool { p.id == caller });
  };

  public shared ({ caller }) func updateFarmerProfile(name : Text, phone : Text, state : Text, district : Text) : async Bool {
    farmerProfiles := farmerProfiles.map(func(p : FarmerProfile) : FarmerProfile {
      if (p.id == caller) { { p with name; phone; state; district } } else p;
    });
    true;
  };

  // ---- Family Members ----
  public shared ({ caller }) func addFamilyMember(name : Text, role : Text, phone : Text) : async Nat {
    let id = nextFamilyId;
    nextFamilyId += 1;
    let member : FamilyMember = { id; farmerId = caller; name; role; phone };
    familyMembers := familyMembers.concat([member]);
    id;
  };

  public query ({ caller }) func getFamilyMembers() : async [FamilyMember] {
    familyMembers.filter(func(m : FamilyMember) : Bool { m.farmerId == caller });
  };

  public shared ({ caller }) func removeFamilyMember(memberId : Nat) : async Bool {
    let before = familyMembers.size();
    familyMembers := familyMembers.filter(func(m : FamilyMember) : Bool {
      not (m.id == memberId and m.farmerId == caller);
    });
    familyMembers.size() < before;
  };

  // ---- Expense Tracker ----
  public shared ({ caller }) func createExpense(category : Text, amount : Float, description : Text, date : Text, cropName : Text) : async Nat {
    let id = nextExpenseId;
    nextExpenseId += 1;
    let expense : Expense = {
      id;
      owner = caller;
      category;
      amount;
      description;
      date;
      cropName;
      createdAt = Time.now();
    };
    expenses := expenses.concat([expense]);
    id;
  };

  public query ({ caller }) func getExpenses() : async [Expense] {
    expenses.filter(func(e : Expense) : Bool { e.owner == caller });
  };

  public shared ({ caller }) func updateExpense(id : Nat, category : Text, amount : Float, description : Text, date : Text, cropName : Text) : async Bool {
    expenses := expenses.map(func(e : Expense) : Expense {
      if (e.id == id and e.owner == caller) {
        { e with category; amount; description; date; cropName };
      } else e;
    });
    true;
  };

  public shared ({ caller }) func deleteExpense(id : Nat) : async Bool {
    let before = expenses.size();
    expenses := expenses.filter(func(e : Expense) : Bool {
      not (e.id == id and e.owner == caller);
    });
    expenses.size() < before;
  };

  // ---- Equipment Rental ----
  public shared ({ caller }) func addEquipmentListing(
    name : Text,
    description : Text,
    pricePerDay : Float,
    location : Text,
    state : Text,
    district : Text,
    ownerContact : Text,
    category : Text,
  ) : async Nat {
    let id = nextEquipmentId;
    nextEquipmentId += 1;
    let listing : EquipmentListing = {
      id;
      ownerPrincipal = caller;
      name;
      description;
      pricePerDay;
      location;
      state;
      district;
      ownerContact;
      available = true;
      category;
      createdAt = Time.now();
    };
    equipmentListings := equipmentListings.concat([listing]);
    id;
  };

  public query func getEquipmentListings(stateFilter : Text, categoryFilter : Text) : async [EquipmentListing] {
    equipmentListings.filter(func(e : EquipmentListing) : Bool {
      let stateOk = stateFilter == "" or e.state == stateFilter;
      let catOk = categoryFilter == "" or e.category == categoryFilter;
      stateOk and catOk;
    });
  };

  public shared ({ caller }) func updateEquipmentAvailability(id : Nat, available : Bool) : async Bool {
    equipmentListings := equipmentListings.map(func(e : EquipmentListing) : EquipmentListing {
      if (e.id == id and e.ownerPrincipal == caller) { { e with available } } else e;
    });
    true;
  };

  public shared func requestRental(
    equipmentId : Nat,
    requesterName : Text,
    requesterPhone : Text,
    fromDate : Text,
    toDate : Text,
    message : Text,
  ) : async Nat {
    let id = nextRentalId;
    nextRentalId += 1;
    let req : RentalRequest = {
      id;
      equipmentId;
      requesterName;
      requesterPhone;
      fromDate;
      toDate;
      message;
      status = "pending";
      createdAt = Time.now();
    };
    rentalRequests := rentalRequests.concat([req]);
    id;
  };

  public query ({ caller }) func getMyRentalRequests() : async [RentalRequest] {
    let myIds = equipmentListings
      .filter(func(e : EquipmentListing) : Bool { e.ownerPrincipal == caller })
      .map(func(e : EquipmentListing) : Nat { e.id });
    rentalRequests.filter(func(r : RentalRequest) : Bool {
      myIds.find(func(id : Nat) : Bool { id == r.equipmentId }) != null;
    });
  };

  // ---- HTTP Transform (required for outcalls) ----
  public query func transform(input : HttpOutcall.TransformationInput) : async HttpOutcall.TransformationOutput {
    HttpOutcall.transform(input);
  };
};
