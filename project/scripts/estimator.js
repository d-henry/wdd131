// Print Estimator: a JavaScript port of my CSE111 final project (project.py).
// Each Python function became a JavaScript function that does the same job.
// Where Python raised ValueError, these functions throw an Error, and the
// submit handler shows its message on the page instead of crashing.

// ---------- Helpers ----------

// Round to 2 decimal places exactly like Python's round(x, 2).
// toFixed rounds the stored value the way Python does (1.305 is really
// 1.30499..., so it becomes 1.30). The one difference is a value sitting
// exactly halfway between two cents, like 0.625: Python picks the even
// cent (0.62), so this does too. Only multiples of 1/8 can be exact halves.
function roundTo2(value) {
    const isExactHalfCent = Number.isInteger(value * 8) && !Number.isInteger(value * 4);

    if (isExactHalfCent) {
        const lowerCents = Math.floor(value * 100);
        const evenCents = lowerCents % 2 === 0 ? lowerCents : lowerCents + 1;
        return evenCents / 100;
    }

    return Number(value.toFixed(2));
}

function isPositive(value) {
    return Number.isFinite(value) && value > 0;
}

function isNonNegative(value) {
    return Number.isFinite(value) && value >= 0;
}

function money(amount) {
    return `$${amount.toFixed(2)}`;
}

// ---------- Calculations (ported from project.py) ----------

function filamentCost(grams, spoolPrice, spoolGrams) {
    if (!isPositive(grams) || !isPositive(spoolPrice) || !isPositive(spoolGrams)) {
        throw new Error(`Model weight, spool price, and spool weight must all be greater than 0.`);
    }
    const costPerGram = spoolPrice / spoolGrams;
    return roundTo2(costPerGram * grams);
}

function electricityCost(hours, watts, kwhRate) {
    if (!isPositive(hours) || !isPositive(watts) || !isNonNegative(kwhRate)) {
        throw new Error(`Printer power must be greater than 0, and the electricity rate can't be negative.`);
    }
    const costPerHour = (watts / 1000) * kwhRate;
    return roundTo2(costPerHour * hours);
}

function machineWear(hours, printerPrice, lifespanHours) {
    if (!isPositive(hours) || !isNonNegative(printerPrice) || !isPositive(lifespanHours)) {
        throw new Error(`Printer lifespan must be greater than 0, and the printer price can't be negative.`);
    }
    const costPerHour = printerPrice / lifespanHours;
    return roundTo2(hours * costPerHour);
}

function addFailureBuffer(goodPrintCost, failureRate = 0.10) {
    if (!isNonNegative(failureRate) || failureRate >= 1) {
        throw new Error(`The failure rate must be at least 0% and less than 100%.`);
    }
    return roundTo2(goodPrintCost / (1 - failureRate));
}

function totalCost(material, electricity, wear) {
    if (!isNonNegative(material) || !isNonNegative(electricity) || !isNonNegative(wear)) {
        throw new Error(`Filament, electricity, and printer wear can't be negative.`);
    }
    return roundTo2(material + electricity + wear);
}

function suggestRetailPrice(adjustedCost, markupFraction = 1.00) {
    if (!isNonNegative(adjustedCost) || !isPositive(markupFraction)) {
        throw new Error(`The markup must be greater than 0%.`);
    }
    return roundTo2(adjustedCost + adjustedCost * markupFraction);
}

function estimatePrintHours(grams, feedRateGrams) {
    if (!isPositive(grams) || !isPositive(feedRateGrams)) {
        throw new Error(`Model weight and feed rate must be greater than 0.`);
    }
    return roundTo2(grams / feedRateGrams);
}

function formatDuration(hours) {
    if (!isPositive(hours)) {
        throw new Error(`Print time must be greater than 0.`);
    }
    let wholeHours = Math.trunc(hours);
    let minutes = Math.round((hours % 1) * 60);

    if (minutes === 60) {
        wholeHours = wholeHours + 1;
        minutes = 0;
    }

    return `${wholeHours}h ${String(minutes).padStart(2, "0")}m`;
}

// Runs one job through every step, like the loop in main().
function estimateJob(job) {
    const hours = estimatePrintHours(job.grams, job.feedRate);
    const filament = filamentCost(job.grams, job.spoolPrice, job.spoolGrams);
    const power = electricityCost(hours, job.watts, job.kwhRate);
    const wear = machineWear(hours, job.printerPrice, job.lifespanHours);
    const cost = addFailureBuffer(totalCost(filament, power, wear), job.failureRate);
    const price = suggestRetailPrice(cost, job.markup);

    return {
        name: job.name,
        hours: hours,
        filament: filament,
        power: power,
        wear: wear,
        cost: cost,
        price: price,
        profit: roundTo2(price - cost),
        date: new Date().toLocaleDateString()
    };
}

// ---------- Page ----------

const form = document.querySelector("#estimate-form");
const formError = document.querySelector("#form-error");
const result = document.querySelector("#result");
const historyList = document.querySelector("#history-list");
const historyTotal = document.querySelector("#history-total");
const clearButton = document.querySelector("#clear-history");

const STORAGE_KEY = "printEstimates";
let estimates = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];

function readNumber(id) {
    return Number(document.querySelector(`#${id}`).value);
}

// Shows one estimate, like display_estimate() in Python.
function showResult(estimate) {
    document.querySelector("#result-name").textContent = `${estimate.name}`;
    document.querySelector("#result-time").textContent = formatDuration(estimate.hours);
    document.querySelector("#result-filament").textContent = money(estimate.filament);
    document.querySelector("#result-power").textContent = money(estimate.power);
    document.querySelector("#result-wear").textContent = money(estimate.wear);
    document.querySelector("#result-cost").textContent = money(estimate.cost);
    document.querySelector("#result-price").textContent = money(estimate.price);
    document.querySelector("#result-profit").textContent = money(estimate.profit);
    result.hidden = false;
}

function makeListItem(text) {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
}

function renderHistory() {
    if (estimates.length === 0) {
        const empty = makeListItem(`No saved estimates yet.`);
        empty.classList.add("empty");
        historyList.replaceChildren(empty);
        historyTotal.hidden = true;
        clearButton.hidden = true;
        return;
    }

    const items = estimates.map(estimate =>
        makeListItem(`${estimate.date}: ${estimate.name}, ${formatDuration(estimate.hours)}, costs ${money(estimate.cost)}, sells for ${money(estimate.price)}`)
    );
    historyList.replaceChildren(...items);

    const totalProfit = estimates.reduce((sum, estimate) => sum + estimate.profit, 0);
    historyTotal.textContent = `${estimates.length} saved, ${money(totalProfit)} total profit.`;
    historyTotal.hidden = false;
    clearButton.hidden = false;
}

function handleSubmit(event) {
    event.preventDefault();

    const modelName = document.querySelector("#model-name").value.trim();
    const job = {
        name: modelName.length > 0 ? modelName : `Untitled print`,
        grams: readNumber("grams"),
        spoolPrice: readNumber("spool-price"),
        spoolGrams: readNumber("spool-grams"),
        feedRate: readNumber("feed-rate"),
        watts: readNumber("watts"),
        kwhRate: readNumber("rate"),
        printerPrice: readNumber("printer-price"),
        lifespanHours: readNumber("lifespan"),
        failureRate: readNumber("failure-rate") / 100,
        markup: readNumber("markup") / 100
    };

    try {
        const estimate = estimateJob(job);
        formError.hidden = true;
        estimates.push(estimate);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(estimates));
        showResult(estimate);
        renderHistory();
    } catch (error) {
        formError.textContent = `Check your numbers. ${error.message}`;
        formError.hidden = false;
        result.hidden = true;
    }
}

function clearHistory() {
    estimates = [];
    localStorage.removeItem(STORAGE_KEY);
    result.hidden = true;
    renderHistory();
}

form.addEventListener("submit", handleSubmit);
clearButton.addEventListener("click", clearHistory);

renderHistory();