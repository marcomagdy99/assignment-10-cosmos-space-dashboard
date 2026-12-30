
var navLinks = document.querySelectorAll(".nav-link");
var sections = document.querySelectorAll(".app-section");

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function (e) {
    var clickedLink = e.target.closest(".nav-link");
    var target = clickedLink.getAttribute("data-section");

    for (var j = 0; j < sections.length; j++) {
      if (sections[j].getAttribute("data-section") == target) {
        sections[j].classList.remove("hidden");
      } else {
        sections[j].classList.add("hidden");
      }
    }
  });
}


var apiKey = "hTjnCdMbmdGWJHMFkKtPWCCdQJWw6mMBdjwF6d7n";
var apodDateInput = document.getElementById("apod-date-input");
var apodLoading = document.getElementById("apod-loading");
var apodImage = document.getElementById("apod-image");

async function getApod(date) {
  var url = "https://api.nasa.gov/planetary/apod?api_key=" + apiKey;
  if (date) {
    url = url + "&date=" + date;
  }

  try {
    apodLoading.classList.remove("hidden");
    apodImage.classList.add("hidden");

    var response = await fetch(url);
    var data = await response.json();
    showApod(data);
  } catch (error) {
    console.log("Error:", error);
  } finally {
    apodLoading.classList.add("hidden");
    apodImage.classList.remove("hidden");
  }
}

function showApod(data) {
  apodImage.setAttribute("src", data.url);
  document.getElementById("apod-title").innerHTML = data.title;
  document.getElementById("apod-date").innerHTML = data.date;
  document.getElementById("apod-date-detail").innerHTML = data.date;
  document.getElementById("apod-date-info").innerHTML = data.date;
  document.getElementById("apod-explanation").innerHTML = data.explanation;
  document.getElementById("apod-media-type").innerHTML = data.media_type;

  if (data.copyright) {
    document.getElementById("apod-copyright").innerHTML = data.copyright;
  } else {
    document.getElementById("apod-copyright").innerHTML = "";
  }
}

document.getElementById("load-date-btn").addEventListener("click", function () {
  getApod(apodDateInput.value);
});

document.getElementById("today-apod-btn").addEventListener("click", function () {
  getApod();
});


var allLaunches = [];

async function getLaunches() {
  try {
    var response = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
    var dataFromApi = await response.json();
    allLaunches = dataFromApi.results;
    showLaunches();
  } catch (error) {
    console.log("Error:", error);
    document.getElementById("launches-grid").innerHTML = "<h2>Something went wrong</h2>";
  }
}

function showLaunches() {
  if (allLaunches.length == 0) {
    document.getElementById("launches-grid").innerHTML = "<h2>No Data</h2>";
    return;
  }

  var box = "";
  for (var i = 0; i < allLaunches.length; i++) {
    var launch = allLaunches[i];

    var img = "./assets/images/launch-placeholder.png";
    if (launch.image) {
      img = launch.image.image_url;
    }

    var agency = "";
    if (launch.launch_service_provider) {
      agency = launch.launch_service_provider.name;
    }

    var rocket = "";
    if (launch.rocket && launch.rocket.configuration) {
      rocket = launch.rocket.configuration.name;
    }

    var location = "";
    if (launch.pad && launch.pad.location) {
      location = launch.pad.location.name;
    }

    var status = "";
    if (launch.status) {
      status = launch.status.abbrev;
    }

    box += `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden">
        <img src="${img}" class="w-full h-48 object-cover" />
        <div class="p-5">
          <span class="text-xs text-blue-400">${status}</span>
          <h4 class="font-bold text-lg my-2">${launch.name}</h4>
          <p class="text-sm text-slate-400">${agency}</p>
          <p class="text-sm text-slate-300">${rocket}</p>
          <p class="text-sm text-slate-300">${launch.net}</p>
          <p class="text-sm text-slate-300">${location}</p>
        </div>
      </div>
    `;
  }

  document.getElementById("launches-count").innerHTML = allLaunches.length + " Launches";
  document.getElementById("launches-count-mobile").innerHTML = allLaunches.length;
  document.getElementById("featured-launch").innerHTML = "";
  document.getElementById("launches-grid").innerHTML = box;
}


var allPlanets = [];

async function getPlanets() {
  try {
    var response = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
    var dataFromApi = await response.json();
    allPlanets = dataFromApi.bodies;
    showPlanets();
    if (allPlanets.length > 0) {
      showPlanetDetails(allPlanets[0]);
    }
  } catch (error) {
    console.log("Error:", error);
    document.getElementById("planets-grid").innerHTML = "<h2>Something went wrong</h2>";
  }
}

function showPlanets() {
  if (allPlanets.length == 0) {
    document.getElementById("planets-grid").innerHTML = "<h2>No Data</h2>";
    return;
  }

  var cardsBox = "";
  var tableBox = "";

  for (var i = 0; i < allPlanets.length; i++) {
    var planet = allPlanets[i];

    var moonsCount = 0;
    if (planet.moons) {
      moonsCount = planet.moons.length;
    }

    var planetType = planet.bodyType;
    if (planet.type) {
      planetType = planet.type;
    }

    cardsBox += `
      <div class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 cursor-pointer" data-index="${i}">
        <img src="${planet.image}" class="w-20 h-20 object-contain mx-auto mb-3" />
        <h4 class="font-semibold text-center text-sm">${planet.englishName}</h4>
        <p class="text-xs text-slate-400 text-center">${planet.semimajorAxis} km</p>
      </div>
    `;

    tableBox += `
      <tr>
        <td class="px-4 py-3 font-semibold">${planet.englishName}</td>
        <td class="px-4 py-3">${planet.semimajorAxis} km</td>
        <td class="px-4 py-3">${planet.meanRadius * 2} km</td>
        <td class="px-4 py-3">${planet.mass.massValue} × 10^${planet.mass.massExponent}</td>
        <td class="px-4 py-3">${planet.sideralOrbit} days</td>
        <td class="px-4 py-3">${moonsCount}</td>
        <td class="px-4 py-3">${planetType}</td>
      </tr>
    `;
  }

  document.getElementById("planets-grid").innerHTML = cardsBox;
  document.getElementById("planet-comparison-tbody").innerHTML = tableBox;

  var cards = document.querySelectorAll(".planet-card");
  for (var j = 0; j < cards.length; j++) {
    cards[j].addEventListener("click", function (e) {
      var clickedCard = e.target.closest(".planet-card");
      var index = clickedCard.getAttribute("data-index");
      showPlanetDetails(allPlanets[index]);
    });
  }
}

function showPlanetDetails(planet) {
  var moonsCount = 0;
  if (planet.moons) {
    moonsCount = planet.moons.length;
  }

  var discoveredBy = "N/A";
  if (planet.discoveredBy) {
    discoveredBy = planet.discoveredBy;
  }

  var discoveryDate = "N/A";
  if (planet.discoveryDate) {
    discoveryDate = planet.discoveryDate;
  }

  document.getElementById("planet-detail-image").setAttribute("src", planet.image);
  document.getElementById("planet-detail-name").innerHTML = planet.englishName;
  document.getElementById("planet-detail-description").innerHTML = planet.description;
  document.getElementById("planet-distance").innerHTML = planet.semimajorAxis + " km";
  document.getElementById("planet-radius").innerHTML = planet.meanRadius + " km";
  document.getElementById("planet-mass").innerHTML = planet.mass.massValue + " × 10^" + planet.mass.massExponent + " kg";
  document.getElementById("planet-density").innerHTML = planet.density + " g/cm³";
  document.getElementById("planet-orbital-period").innerHTML = planet.sideralOrbit + " days";
  document.getElementById("planet-rotation").innerHTML = planet.sideralRotation + " hours";
  document.getElementById("planet-moons").innerHTML = moonsCount;
  document.getElementById("planet-gravity").innerHTML = planet.gravity + " m/s²";
  document.getElementById("planet-discoverer").innerHTML = discoveredBy;
  document.getElementById("planet-discovery-date").innerHTML = discoveryDate;
  document.getElementById("planet-body-type").innerHTML = planet.bodyType;
  document.getElementById("planet-volume").innerHTML = planet.vol.volValue + " × 10^" + planet.vol.volExponent + " km³";
  document.getElementById("planet-perihelion").innerHTML = planet.perihelion + " km";
  document.getElementById("planet-aphelion").innerHTML = planet.aphelion + " km";
  document.getElementById("planet-eccentricity").innerHTML = planet.eccentricity;
  document.getElementById("planet-inclination").innerHTML = planet.inclination + "°";
  document.getElementById("planet-axial-tilt").innerHTML = planet.axialTilt + "°";
  document.getElementById("planet-temp").innerHTML = planet.avgTemp + " K";
  document.getElementById("planet-escape").innerHTML = planet.escape + " m/s";
}

// تشغيل الـ 3 APIs
getApod();
getLaunches();
getPlanets();
