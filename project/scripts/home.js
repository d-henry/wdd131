// ---------- Did you know? ----------

const facts = [
    { topic: "How it works", text: "Desktop printers lay down plastic 0.1 to 0.3 mm at a time, so a part 5 cm tall can take 250 layers or more." },
    { topic: "History", text: "Scott Crump came up with fused deposition modeling while making a toy frog for his daughter with a hot glue gun." },
    { topic: "Words", text: "Stratasys owns the trademark on “FDM,” so hobbyists call the same process fused filament fabrication, or FFF." },
    { topic: "Open source", text: "RepRap printers were designed to print about 70% of their own parts." },
    { topic: "Materials", text: "PLA, the most popular hobby filament, is made from fermented plant starch such as corn." },
    { topic: "Files", text: "The STL file format was developed for 3D Systems in 1987, and slicers still open STL files today." },
    { topic: "Medicine", text: "In 2015 the FDA approved Spritam, the first prescription drug made by 3D printing." },
    { topic: "Aerospace", text: "GE prints the fuel nozzle tip for its LEAP jet engine as one piece instead of welding together 20 parts." }
];

const factTopic = document.querySelector("#fact-topic");
const factText = document.querySelector("#fact-text");
const nextFactButton = document.querySelector("#next-fact");
let lastIndex = -1;

function showFact() {
    let index = Math.floor(Math.random() * facts.length);

    // Never show the same fact twice in a row.
    if (index === lastIndex) {
        index = (index + 1) % facts.length;
    }

    lastIndex = index;
    factTopic.textContent = `${facts[index].topic}`;
    factText.textContent = `${facts[index].text}`;
}

showFact();
nextFactButton.addEventListener("click", showFact);

// ---------- Newsletter (demo only: nothing is sent) ----------

const newsletterForm = document.querySelector("#newsletter-form");
const newsletterThanks = document.querySelector("#newsletter-thanks");

function signUp(event) {
    event.preventDefault();
    const email = document.querySelector("#email").value.trim();
    newsletterThanks.textContent = `Thanks! ${email} is on the list.`;
    newsletterThanks.hidden = false;
    newsletterForm.hidden = true;
}

newsletterForm.addEventListener("submit", signUp);