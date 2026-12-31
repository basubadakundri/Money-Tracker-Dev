// DEV ONLY dummy data. This file exists only in Money-Tracker-Dev.
// Never copy it (or its <script> tag) into Test2/main/production.
(function(){
  var SEED_FLAG = "ledger.dev.seeded.v2";
  var OLD_SEED_FLAG = "ledger.dev.seeded.v1";
  function dstr(offsetDays){
    var d = new Date(); d.setDate(d.getDate() - offsetDays);
    return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
  }
  function ymOffset(months){
    var d = new Date(); d.setMonth(d.getMonth() + months);
    return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0");
  }
  var id = 900000;
  function tx(type, amt, cat, mode, note, daysAgo){
    return { id: id++, type:type, amt:amt, cat:cat, mode:mode, note:"[DEV] " + note, date:dstr(daysAgo) };
  }
  function hasDevTx(){
    return (S.tx || []).some(function(x){ return x && typeof x.note === "string" && x.note.indexOf("[DEV]") === 0; });
  }
  function seed(){
    if (typeof S === "undefined" || !S) return;
    // v2: an old flag / existing empty-or-test state must not block seeding.
    // Only actual [DEV] transactions count as "already seeded".
    if (hasDevTx()) {
      try { localStorage.setItem(SEED_FLAG, "2"); } catch(x){}
      return;
    }
    var dummyTx = [
      tx("income", 85000, "Salary", "Bank", "Monthly salary", 24),
      tx("income", 5000, "Freelance", "UPI", "Freelance project", 10),
      tx("expense", 18000, "Rent and Bills", "Bank", "House rent", 23),
      tx("expense", 1499, "Rent and Bills", "UPI", "Electricity + internet", 20),
      tx("expense", 3200, "Groceries and Daily Food", "UPI", "Monthly groceries", 18),
      tx("expense", 640, "Groceries and Daily Food", "UPI", "Vegetables and milk", 3),
      tx("expense", 450, "Groceries and Daily Food", "Cash", "Eggs and fruits", 1),
      tx("expense", 1200, "Dining and Orders", "Card", "Dinner with friends", 6),
      tx("expense", 380, "Dining and Orders", "UPI", "Online food order", 2),
      tx("expense", 2500, "Family Support", "UPI", "Family help", 15),
      tx("expense", 1000, "Fuel and Travel", "Card", "Petrol", 8),
      tx("expense", 220, "Fuel and Travel", "UPI", "Cab ride", 4),
      tx("expense", 1999, "Shopping", "Card", "Shoes", 12),
      tx("expense", 799, "Home Essentials", "UPI", "Cleaning supplies", 9),
      tx("expense", 1500, "Health and Fitness", "UPI", "Gym membership", 14),
      tx("expense", 10000, "SIP & Market Investments", "Bank", "Monthly SIP", 5),
      tx("expense", 500, "Charity and Aid", "UPI", "Donation", 7),
      tx("expense", 1500, "Family and Gifts", "UPI", "Birthday gift", 11),
      tx("expense", 2600, "Fun and Trips", "Card", "Weekend trip", 16),
      tx("expense", 350, "Others", "Cash", "Misc", 0),
      tx("income", 85000, "Salary", "Bank", "Monthly salary (prev month)", 54),
      tx("expense", 18000, "Rent and Bills", "Bank", "House rent (prev month)", 53),
      tx("expense", 2900, "Groceries and Daily Food", "UPI", "Groceries (prev month)", 45),
      tx("expense", 900, "Dining and Orders", "UPI", "Eating out (prev month)", 40)
    ];
    S.tx = dummyTx.concat(S.tx || []);
    S.budgets = Object.assign({}, S.budgets, {
      "Rent and Bills": 20000, "Groceries and Daily Food": 8000,
      "Dining and Orders": 4000, "Shopping": 5000, "Fuel and Travel": 3000
    });
    if (!(S.goals||[]).some(function(g){return g && String(g.name||"").indexOf("[DEV]")===0;})) S.goals = (S.goals||[]).concat([
      { id:id++, name:"[DEV] Emergency fund", target:200000, saved:65000, by:ymOffset(8) },
      { id:id++, name:"[DEV] New bike", target:150000, saved:42000, by:ymOffset(5) }
    ]);
    if (!(S.debts||[]).some(function(g){return g && String(g.who||"").indexOf("[DEV]")===0;})) S.debts = (S.debts||[]).concat([
      { id:id++, kind:"lent", who:"[DEV] Friend A", amt:5000, rate:0, term:0, emi:0, due:dstr(-15), note:"Lent for test", paid:2000,
        pays:[{date:dstr(5), amt:2000, int:0}], adds:[{date:dstr(20), amt:5000, note:"Initial"}] },
      { id:id++, kind:"owe", who:"[DEV] Friend B", amt:3000, rate:0, term:0, emi:0, due:dstr(-10), note:"Owe for test", paid:0,
        pays:[], adds:[{date:dstr(9), amt:3000, note:"Initial"}] },
      { id:id++, kind:"lent", who:"[DEV] Friend C (net test)", amt:4000, rate:0, term:0, emi:0, due:"", note:"I took 2000, he took 4000", paid:2000,
        pays:[], adds:[],
        moves:[
          { id:"dev-net-1", type:"borrow", date:dstr(6), amt:2000, int:0, note:"I took", delta:2000 },
          { id:"dev-net-2", type:"lend", date:dstr(2), amt:4000, int:0, note:"He took", delta:-4000 }
        ] }
    ]);
    if (!(S.rules||[]).some(function(g){return g && String(g.note||"").indexOf("[DEV]")===0;})) S.rules = (S.rules||[]).concat([
      { id:id++, type:"expense", amt:18000, cat:"Rent and Bills", mode:"Bank", note:"[DEV] Rent", day:1, gen:ymOffset(0) },
      { id:id++, type:"expense", amt:10000, cat:"SIP & Market Investments", mode:"Bank", note:"[DEV] SIP", day:5, gen:ymOffset(0) }
    ]);
    S.updatedAt = Date.now();
    try { localStorage.setItem(SEED_FLAG, "2"); localStorage.setItem(KEY, JSON.stringify(S)); } catch(x){}
  }
  window.__devResetDummy = function(){
    try { localStorage.removeItem(KEY); localStorage.removeItem(SEED_FLAG); localStorage.removeItem(OLD_SEED_FLAG); localStorage.removeItem(BACKUP_KEY); } catch(x){}
    location.reload();
  };
  seed();
  document.addEventListener("DOMContentLoaded", function(){
    seed(); // re-check: covers existing empty/test state and late state load
    if (typeof render === "function") { try { render(); } catch(x){} }
    var existing = document.getElementById("dev-reset");
    if (existing) { existing.onclick = window.__devResetDummy; return; }
    var b = document.getElementById("dev-banner");
    if (b) {
      var btn = document.createElement("button");
      btn.id = "dev-reset"; btn.type = "button"; btn.textContent = "Reset dummy data";
      btn.style.cssText = "margin-left:10px;background:#fff;color:#b91c1c;border:0;border-radius:99px;padding:3px 10px;font:700 12px system-ui;cursor:pointer";
      btn.onclick = window.__devResetDummy;
      b.appendChild(btn);
    }
  });
})();
