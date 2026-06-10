const quotes = [
    "Travel far enough to find yourself",
    "Adventure awaits",
    "Explore the beautiful world"
];

const destinationCatalog = {
    thailand: {
        name: "Thailand",
        continent: "Asia",
        image: "https://images.openai.com/static-rsc-4/5nkhPqm1JuBoZ3muo8Bt-hSKkdKxh4cP444cDU2OrSECYijCaMdohq7g8fA7HUZmsiraeUAXr-0ZWuxU0AoXusb2oRjwvQKUk0XYc37UaJ8IiBn__Ux8TEhtqKMtqGp4KDJSUOhJGVkNfRYVM_QQm73K0ySCXBLClxdBxC2w6ke8TslivvDlJk4eM1N9juLK?purpose=fullsize",
        description: "A vibrant destination known for its busy streets.",
        attractions: ["Wat Arun", "The White Temple"],
        budget: "$2500"
    },
    paris: {
        name: "Paris",
        continent: "Europe",
        image: "https://www.franceguide.info/wp-content/uploads/sites/18/paris-disneyworld-castle-hd.jpg",
        description: "The romantic capital of France with beautiful landmarks.",
        attractions: ["Eiffel Tower", "Louvre Museum"],
        budget: "$2000"
    },
    switzerland: {
        name: "Switzerland",
        continent: "Europe",
        image: "https://ciaobambino.com/wp-content/uploads/2018/02/switzerland-with-kids-mannlichen.jpg",
        description: "A breathtaking alpine destination with lakes, villages, and scenic mountain views.",
        attractions: ["Chapel Bridge", "Chillon Castle"],
        budget: "$3000"
    },
    sriLanka: {
        name: "Sri Lanka",
        continent: "South Asia",
        image: "https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/246c20bb-9b41-4177-bd14-b9942884b5c6/The_Common_Wanderer_-2.jpg",
        description: "A tropical island with rich culture, tea plantations, and stunning nature.",
        attractions: ["Sigiriya", "Nuwara Eliya"],
        budget: "$1500"
    },

    tokyo: {
        name: "Tokyo",
        continent: "Asia",
        image: "https://t3.ftcdn.net/jpg/04/98/23/10/360_F_498231018_6w6Zt0h2PdU4Muy5Tvph2VeNG67yTuwl.jpg",
        description: "Modern city in Japan.",
        attractions: ["Shibuya", "Tokyo Tower"],
        budget: "$2500"
    }
};

const homepageDestinations = [
    destinationCatalog.thailand,
    destinationCatalog.paris,
    destinationCatalog.switzerland,
    destinationCatalog.sriLanka,
    destinationCatalog.tokyo
];

const moodDestinations = {
    forest: [
        {
            ...destinationCatalog.sriLanka,
            description: "Lush tea plantations and tropical rainforests.",
            tag: "🌿 Tropical Nature"
        },
        {
            ...destinationCatalog.switzerland,
            description: "Alpine forests, mountain trails and fresh air.",
            tag: "🏔️ Alpine Forest"
        }
    ],
    ocean: [
        {
            ...destinationCatalog.thailand,
            description: "Crystal clear waters and stunning beach islands.",
            tag: "🏖️ Beach Paradise"
        },
        {
            ...destinationCatalog.sriLanka,
            description: "Beautiful southern coastline with golden beaches.",
            tag: "🌊 Coastal Escape"
        }
    ],
    city: [
        {
            ...destinationCatalog.tokyo,
            description: "A buzzing metropolis full of energy and culture.",
            tag: "🌆 Urban Adventure"
        },
        {
            ...destinationCatalog.paris,
            description: "Iconic city streets, cafés and grand boulevards.",
            tag: "🗼 City Culture"
        }
    ]
};

function renderMoodDestinations(type) {
    const grid = document.getElementById('moodDestGrid');
    const section = document.getElementById('moodDestinations');
    if (!grid || !section) return;

    const places = moodDestinations[type];
    if (!places) return;

    grid.innerHTML = places.map(place => `
        <a class="mood-dest-card" href="explorer.html" title="Explore ${place.name}">
            <img src="${place.image}" alt="${place.name}" loading="lazy">
            <div class="mood-dest-card-body">
                <h3>${place.name}</h3>
                <p>${place.description}</p>
                <span class="mood-dest-tag">${place.tag}</span>
            </div>
        </a>
    `).join('');

    
    section.style.opacity = '0';
    section.style.transition = 'opacity 0.5s ease';
    setTimeout(() => section.style.opacity = '1', 50);
}

const destinationName =
    document.getElementById("destinationName");

const destinationImage =
    document.getElementById("destinationImage");

const destinationText =
    document.getElementById("destinationText");

if (destinationName && destinationImage) {

    const today = new Date().getDay();

    const todayDestination =
        homepageDestinations[today % homepageDestinations.length];

    destinationName.innerText =
        todayDestination.name;

    destinationImage.src =
        todayDestination.image;

    destinationText.innerText =
        todayDestination.description;
}

let quoteIndex = 0;

function rotateQuotes() {

    const quote = document.getElementById("quote");

    if (quote) {
        quote.innerText = quotes[quoteIndex];

        quoteIndex = (quoteIndex + 1) % quotes.length;
    }
}

setInterval(rotateQuotes, 3000);

const destinations = [
    destinationCatalog.paris,
    destinationCatalog.switzerland,
    destinationCatalog.sriLanka,
    destinationCatalog.tokyo,
    destinationCatalog.thailand
];

const container = document.getElementById("destinationContainer");

function displayDestinations(data) {

    if (!container) return;

    container.innerHTML = "";

    data.forEach(destination => {

        container.innerHTML += `
        <div class="card" onclick="openModal('${destination.name}')">
            <img src="${destination.image}" alt="${destination.name}">
            <div class="card-content">
                <h3>${destination.name}</h3>
                <p>${destination.continent}</p>
            </div>
        </div>
        `;
    });
}

if (container) {
    displayDestinations(destinations);
}

function openModal(name) {

    const destination = destinations.find(d => d.name === name);
    if (!destination) return;

    document.getElementById("modal").style.display = "block";

    document.getElementById("modalDetails").innerHTML = `
        <h2>${destination.name}</h2>
        <p>${destination.description || 'No description available.'}</p>

        <h3>Popular Attractions</h3>
        <ul>
            ${destination.attractions.map(item => `<li>${item}</li>`).join('')}
        </ul>

        <h3>Travel Cost Comparison</h3>
        <table border="1">
            <tr>
                <th>Item</th>
                <th>Cost</th>
            </tr>
            <tr>
                <td>Estimated Budget</td>
                <td>${destination.budget}</td>
            </tr>
        </table>
    `;
}

const closeModal = document.getElementById("closeModal");

if (closeModal) {

    closeModal.addEventListener("click", () => {
        document.getElementById("modal").style.display = "none";
    });
}

const searchInput = document.getElementById("searchInput");
const continentFilter = document.getElementById("continentFilter");

function applyFilters() {
    const value = searchInput ? searchInput.value.toLowerCase() : "";
    const continent = continentFilter ? continentFilter.value : "all";

    const filtered = destinations.filter(destination => {
        const matchesSearch = destination.name.toLowerCase().includes(value);
        const matchesContinent = continent === "all" || destination.continent === continent;
        return matchesSearch && matchesContinent;
    });

    displayDestinations(filtered);
}

if (searchInput) {

    searchInput.addEventListener("keyup", applyFilters);
}

if (continentFilter) {

    continentFilter.addEventListener("change", applyFilters);
}

function calculateBudget() {

    const days = document.getElementById("days").value;
    const dailyBudget = document.getElementById("dailyBudget").value;

    const total = days * dailyBudget;

    let status = "";

    if (total < 500) {
        status = "Low";
    } else if (total < 2000) {
        status = "Moderate";
    } else {
        status = "Luxury";
    }

    document.getElementById("budgetResult").innerHTML = `
        Total Cost: $${total} <br>
        Budget Type: ${status}
    `;

    localStorage.setItem("tripBudget", total);
}

function generateTrip() {

    const random = destinations[Math.floor(Math.random() * destinations.length)];

    document.getElementById("tripResult").innerText = random.name;
}

function saveWishlist() {

    const result = document.getElementById("tripResult").innerText;

    if (!result) {
        alert("Please generate a trip first.");
        return;
    }

    localStorage.setItem("wishlist", result);

    alert("Saved To Wishlist");
}

function playSound(type) {

    const player = document.getElementById("audioPlayer");

    if (!player) return;

    player.src = `sounds/${type}.mp3`;

    player.play();
}

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        localStorage.setItem("feedback", JSON.stringify({
            name,
            email,
            message
        }));

        document.getElementById("confirmation").innerText = "Feedback Submitted";
    });
}

const accordions = document.querySelectorAll(".accordion");

accordions.forEach(item => {

    item.addEventListener("click", () => {

        const panel = item.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});

function saveNewsletter() {

    const email = document.getElementById("newsletterEmail").value;

    localStorage.setItem("newsletter", email);

    alert("Subscribed Successfully");
}

const destinationDay = document.getElementById("destinationDay");

if (destinationDay) {

    const today = new Date().getDay();

    destinationDay.innerText = destinations[today % destinations.length].name;
}

// Fixed: removed duplicate hamburger/navLinks declarations that caused runtime error
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger) {

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

/* ===========================
   AMBIENT SOUND PLAYER
   =========================== */

const soundConfig = {
    forest: {
        icon: "🌲",
        name: "Forest",
        desc: "Birds, wind, rustling leaves"
    },
    ocean: {
        icon: "🌊",
        name: "Ocean",
        desc: "Waves, seagulls, water ambience"
    },
    city: {
        icon: "🏙️",
        name: "City",
        desc: "Light traffic, urban ambience"
    }
};

let currentSound = "forest";
let isPlaying = false;
let fallbackContext = null;
let fallbackNodes = null;

function getAudio(type) {
    return document.getElementById("audio-" + type);
}

function getFallbackContext() {
    if (!fallbackContext) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        fallbackContext = new AudioContextClass();
    }

    return fallbackContext;
}

function createNoiseBuffer(context) {
    const bufferSize = context.sampleRate * 2;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const output = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
        output[i] = Math.random() * 2 - 1;
    }

    return buffer;
}

function stopFallbackSound() {
    if (!fallbackNodes) return;

    try {
        fallbackNodes.source.stop();
    } catch (error) {
        // Source may already be stopped.
    }

    fallbackNodes.source.disconnect();

    if (fallbackNodes.filter) {
        fallbackNodes.filter.disconnect();
    }

    if (fallbackNodes.lfo) {
        fallbackNodes.lfo.stop();
        fallbackNodes.lfo.disconnect();
    }

    if (fallbackNodes.lfoGain) {
        fallbackNodes.lfoGain.disconnect();
    }

    fallbackNodes.gain.disconnect();
    fallbackNodes = null;
}

function startFallbackSound(type) {
    const context = getFallbackContext();
    if (!context) return false;

    if (context.state === "suspended") {
        context.resume();
    }

    stopFallbackSound();

    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    const lfo = context.createOscillator();
    const lfoGain = context.createGain();

    source.buffer = createNoiseBuffer(context);
    source.loop = true;

    if (type === "forest") {
        filter.type = "bandpass";
        filter.frequency.value = 1200;
        filter.Q.value = 0.8;
        gain.gain.value = 0.14;
        lfo.frequency.value = 0.18;
        lfoGain.gain.value = 0.05;
    } else if (type === "ocean") {
        filter.type = "lowpass";
        filter.frequency.value = 700;
        filter.Q.value = 0.7;
        gain.gain.value = 0.16;
        lfo.frequency.value = 0.08;
        lfoGain.gain.value = 0.07;
    } else {
        filter.type = "bandpass";
        filter.frequency.value = 500;
        filter.Q.value = 0.9;
        gain.gain.value = 0.12;
        lfo.frequency.value = 0.25;
        lfoGain.gain.value = 0.04;
    }

    source.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);

    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);

    source.start();
    lfo.start();

    fallbackNodes = {
        source,
        filter,
        gain,
        lfo,
        lfoGain
    };

    return true;
}

function syncFallbackVolume(value) {
    if (fallbackNodes) {
        fallbackNodes.gain.gain.value = Math.max(0.02, parseFloat(value) * 0.2);
    }
}

function selectSound(type) {
    if (!soundConfig[type]) return;

    // Stop currently playing audio if switching
    if (currentSound !== type && isPlaying) {
        const prev = getAudio(currentSound);
        if (prev) {
            prev.pause();
            prev.currentTime = 0;
        }
        stopFallbackSound();
        isPlaying = false;
    }

    currentSound = type;

    // Update selector button states
    document.querySelectorAll(".btn-sound").forEach(btn => {
        btn.classList.remove("active");
    });
    const activeBtn = document.getElementById("btn-" + type);
    if (activeBtn) activeBtn.classList.add("active");

    // Update player info
    const config = soundConfig[type];
    const iconEl = document.getElementById("soundIcon");
    const nameEl = document.getElementById("soundName");
    const descEl = document.getElementById("soundDesc");
    if (iconEl) iconEl.textContent = config.icon;
    if (nameEl) nameEl.textContent = config.name;
    if (descEl) descEl.textContent = config.desc;

    // Apply current volume to newly selected audio
    const audio = getAudio(type);
    if (audio) {
        const slider = document.getElementById("volumeSlider");
        if (slider) audio.volume = parseFloat(slider.value);
    }

    renderMoodDestinations(type);
    playAmbient();
}

function playAmbient() {
    const audio = getAudio(currentSound);
    if (!audio) return;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            isPlaying = true;
            stopFallbackSound();
            updatePlayerUI();
        }).catch(() => {
            const fallbackStarted = startFallbackSound(currentSound);
            isPlaying = fallbackStarted;
            updatePlayerUI();
        });
    }
}

function pauseAmbient() {
    const audio = getAudio(currentSound);
    if (!audio) return;
    audio.pause();
    stopFallbackSound();
    isPlaying = false;
    updatePlayerUI();
}

function togglePlayPause() {
    if (isPlaying) {
        pauseAmbient();
    } else {
        playAmbient();
    }
}

function setVolume(value) {
    const audio = getAudio(currentSound);
    if (audio) audio.volume = parseFloat(value);

    syncFallbackVolume(value);

    const display = document.getElementById("volumeDisplay");
    if (display) display.textContent = Math.round(value * 100) + "%";
}

function updatePlayerUI() {
    const btn = document.getElementById("playPauseBtn");
    const status = document.getElementById("soundStatus");

    if (btn) {
        btn.textContent = isPlaying ? "⏸ Pause" : "▶ Play";
    }

    if (status) {
        status.textContent = isPlaying ? "Playing" : "Paused";
        if (isPlaying) {
            status.classList.add("playing");
        } else {
            status.classList.remove("playing");
        }
    }
}

// Initialise mood page defaults
(function initMoodPage() {
    const soundPlayer = document.getElementById("soundPlayer");
    if (!soundPlayer) return;

    // Set default volume on all audio elements
    ["forest", "ocean", "city"].forEach(type => {
        const audio = getAudio(type);
        if (audio) audio.volume = 0.7;
    });

    syncFallbackVolume(0.7);

    renderMoodDestinations(currentSound);

    // Highlight default button
    const defaultBtn = document.getElementById("btn-" + currentSound);
    if (defaultBtn) defaultBtn.classList.add("active");
})();
