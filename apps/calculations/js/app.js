/* =========================
   INITIAL COUNTERS
========================= */

let standardAreaCount =
    document.querySelectorAll('#areaFields input').length;

let sampleMCount =
    document.querySelectorAll('#sampleMFields input').length;

let sampleAreaCount =
    document.querySelectorAll('#sampleAreaFields input').length;


/* =========================
   STANDARD
========================= */

function addArea() {

    standardAreaCount++;

    const container = document.getElementById("areaFields");

    const field = createNumberField(
        `Area ${standardAreaCount}`,
        `standardArea${standardAreaCount}`,
        STANDARD_DEFAULTS.standardArea
    );

    container.appendChild(field);

    updateDeleteButtons();
}



/* =========================
   SAMPLES
========================= */


// Add m field
function addSampleM() {

    sampleMCount++;

    const container = document.getElementById("sampleMFields");

    const field = createNumberField(
        `m ${sampleMCount}, mg`,
        `sampleM${sampleMCount}`,
        SAMPLES_DEFAULTS.sampleM
    );

    container.appendChild(field);

    updateDeleteButtons();
}


// Add Area field
function addSampleArea() {

    sampleAreaCount++;

    const container = document.getElementById("sampleAreaFields");

    const field = createNumberField(
        `Area ${sampleAreaCount}`,
        `sampleArea${sampleAreaCount}`,
        SAMPLES_DEFAULTS.sampleArea
    );

    container.appendChild(field);

    updateDeleteButtons();
}


/* =========================
   CREATE NUMBER FIELD
========================= */


function createNumberField(labelText, inputId, defaultValue = 0) {

    const field = document.createElement("div");
    field.className = "field";

    const label = document.createElement("label");
    label.textContent = labelText;
    label.htmlFor = inputId;

    const input = document.createElement("input");
    input.id = inputId;
    input.type = "number";
    input.step = "any";
    input.placeholder = "0.00";

    input.value = defaultValue;

    input.dataset.dynamic = "true";
    input.dataset.userEntered = "false";

    input.addEventListener("input", function () {
        input.dataset.userEntered = "true";
    });

    field.appendChild(label);
    field.appendChild(input);

    return field;
}



/* =========================
   DELETE BUTTON VISIBILITY
========================= */

function updateDeleteButtons() {

    const standardDelete = document.getElementById("deleteStandardAreaBtn");
    const sampleMDelete = document.getElementById("deleteSampleMBtn");
    const sampleAreaDelete = document.getElementById("deleteSampleAreaBtn");

    if (standardDelete) {
        standardDelete.hidden = standardAreaCount <= 3;
    }

    if (sampleMDelete) {
        sampleMDelete.hidden = sampleMCount <= 1;
    }

    if (sampleAreaDelete) {
        sampleAreaDelete.hidden = sampleAreaCount <= 1;
    }
}

function deleteArea() {

    if (standardAreaCount <= 3) return;

    const input = document.getElementById(
        `standardArea${standardAreaCount}`
    );

    if (input) {
        input.closest(".field").remove();
        standardAreaCount--;
    }

    updateDeleteButtons();
}

/* =========================
   DELETE LAST SAMPLE PAIR
========================= */

function deleteLastSamplePair() {

    // Remove last m if it is dynamically added
    if (sampleMCount > 1) {

        const mInput = document.getElementById(
            `sampleM${sampleMCount}`
        );

        if (mInput) {
            mInput.closest(".field").remove();
            sampleMCount--;
        }
    }

    // Remove last Area if it is dynamically added
    if (sampleAreaCount > 1) {

        const areaInput = document.getElementById(
            `sampleArea${sampleAreaCount}`
        );

        if (areaInput) {
            areaInput.closest(".field").remove();
            sampleAreaCount--;
        }
    }

    updateDeleteButtons();
}


function deleteSampleM() {

    if (sampleMCount <= 1) return;

    deleteLastSamplePair();
}


function deleteSampleArea() {

    if (sampleAreaCount <= 1) return;

    deleteLastSamplePair();
}

/* =========================
   INITIALIZE DELETE BUTTONS
========================= */

document.addEventListener("DOMContentLoaded", function () {
    updateDeleteButtons();
});