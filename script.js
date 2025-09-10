function showFunFact() {
  const facts = [
    "By 2030, it's estimated there will be over 25 billion IoT devices worldwide.",
    "Smart homes are one of the fastest-growing segments in IoT.",
    "IoT helps reduce energy consumption by optimizing usage in real time.",
    "Wearable IoT devices can monitor health and fitness 24/7."
  ];
  
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  
  document.getElementById("funFact").textContent = randomFact;
}