import Principal "mo:core/Principal";

actor AIActor {
  public query ({ caller }) func greet() : async Text {
    "AI Cloud Backend is exclusively backend logic and stateless, as all persistent data for generated apps is stored in their respective canisters.";
  };
};
