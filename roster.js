
const players = [
  { name: "Laura South", position: "Goalie", number: 1 },
  { name: "Falon Forrest", position: "Defense", number: 3 },
  { name: "Camryn Poulin (A)", position: "Forward", number: 4 },
  { name: "Rachel Palmer", position: "Forward", number: 5 },
  { name: "Tess Parke", position: "Defense", number: 6 },
  { name: "Isabel Donza", position: "Forward", number: 7 },
  { name: "Samantha Kimball (C)", position: "Forward", number: 9 },
  { name: "Cate Mclean", position: "Forward", number: 11 },
  { name: "Lydia Koscinski", position: "Forward", number: 12 },
  { name: "Liv Vazquez", position: "Forward", number: 13 },
  { name: "Reece Fabrizio", position: "Defense", number: 14 },
  { name: "Caroline Banks", position: "Defense", number: 16 },
  { name: "Allie Nelson", position: "Forward", number: 18 },
  { name: "Grace Campbell", position: "Forward", number: 19 },
  { name: "Julia Heintz", position: "Defense", number: 20 },
  { name: "Brielle Anderson", position: "Forward", number: 21 },
  { name: "Lola Randolph", position: "Defense", number: 22 },
  { name: "Ellie Corken", position: "Forward", number: 24 },
  { name: "Lana Piretti", position: "Forward", number: 26 },
  { name: "Riley Randall", position: "Forward", number: 30 },
  { name: "Bianca Musgrave (A)", position: "Defense", number: 33 }
];

const rosterList = document.getElementById("rosterList");
const filter = document.getElementById("positionFilter");


function showRoster() {
  rosterList.innerHTML = ""; 
  const chosen = filter.value;

 
  for (let i = 0; i < players.length; i++) {
    
    if (chosen === "All" || players[i].position === chosen) {
      const item = document.createElement("li");
      item.textContent = "#" + players[i].number + " " + players[i].name + " - " + players[i].position;
      rosterList.appendChild(item);
    }
  }
}

filter.addEventListener("change", showRoster);


showRoster();