var events = [
  {
    id: 1,
    name: "Tech Summit 2025",
    date: "2025-11-15",
    desc: "A conference for developers and designers to share ideas and innovations."
  },
  {
    id: 2,
    name: "UET Hackathon",
    date: "2025-08-10",
    desc: "A 24-hour coding competition for students to solve real-world problems."
  },
  {
    id: 3,
    name: "AI Workshop",
    date: "2024-05-20",
    desc: "Hands-on workshop covering basics of machine learning and AI tools."
  },
  {
    id: 4,
    name: "Web Dev Bootcamp",
    date: "2025-12-01",
    desc: "Three-day bootcamp teaching HTML, CSS and JavaScript from scratch."
  }
];

var nextId = 5;

document.getElementById("year").textContent = new Date().getFullYear();

function isPast(dateStr) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dateStr) < today;
}

function sortByDate(arr) {
  return arr.slice().sort(function(a, b) {
    return new Date(a.date) - new Date(b.date);
  });
}

function renderEvents(filter) {
  var list = document.getElementById("eventList");
  var noResults = document.getElementById("noResults");

  var sorted = sortByDate(events);

  if (filter) {
    sorted = sorted.filter(function(e) {
      return e.name.toLowerCase().includes(filter.toLowerCase()) || e.date.includes(filter);
    });
  }

  if (sorted.length === 0) {
    list.innerHTML = "";
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");
  list.innerHTML = "";

  for (var i = 0; i < sorted.length; i++) {
    var e = sorted[i];
    var card = document.createElement("div");
    card.className = "event-card" + (isPast(e.date) ? " past" : "");

    card.innerHTML =
      "<h3>" + e.name + "</h3>" +
      "<p class='date'>Date: " + e.date + "</p>" +
      "<p class='desc'>" + e.desc + "</p>" +
      "<button onclick='deleteEvent(" + e.id + ")'>Delete</button>";

    list.appendChild(card);
  }
}

function addEvent() {
  var name = document.getElementById("eventName").value.trim();
  var date = document.getElementById("eventDate").value.trim();
  var desc = document.getElementById("eventDesc").value.trim();
  var warning = document.getElementById("formWarning");

  if (name === "" || date === "" || desc === "") {
    warning.classList.remove("hidden");
    return;
  }

  warning.classList.add("hidden");

  events.push({ id: nextId, name: name, date: date, desc: desc });
  nextId++;

  document.getElementById("eventName").value = "";
  document.getElementById("eventDate").value = "";
  document.getElementById("eventDesc").value = "";

  renderEvents();
}

function deleteEvent(id) {
  events = events.filter(function(e) {
    return e.id !== id;
  });
  var search = document.getElementById("searchInput").value;
  renderEvents(search);
}

document.getElementById("searchInput").addEventListener("input", function() {
  renderEvents(this.value);
});

renderEvents();
