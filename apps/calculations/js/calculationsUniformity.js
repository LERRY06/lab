
/* =========================
   STANDARD AVERAGE
========================= */


function calculateStandardAverage() {

    const areas = [];

    document.querySelectorAll('#areaFields input').forEach(input => {

        const value = Number(input.value);

        if (
            input.dataset.dynamic !== "true" ||
            input.dataset.userEntered === "true"
        ) {
            if (input.value.trim() !== "" && Number.isFinite(value)) {
                areas.push(value);
            }
        }

    });

    if (areas.length === 0) {
        throw new Error("No Standard Area values entered.");
    }

    const sum = areas.reduce((total, value) => total + value, 0);

    return sum / areas.length;
}

/* =========================
   SAMPLE ASSAY
========================= */

function calculateSampleAssay(
    sampleArea,
    sampleM,
    standardAreaAverage
) {

    const standardM = Number(
        document.getElementById("standardM").value
    );

    const standardAssay = Number(
        document.getElementById("standardAssay").value
    );

    const standardLoD = Number(
        document.getElementById("standardLoD").value
    );

    const standardDilution = Number(
        document.getElementById("standardDilution").value
    );

    const sampleDilution = Number(
        document.getElementById("sampleDilution").value
    );

    const averageWeight = Number(
        document.getElementById("sampleAverageWeight").value
    );

    const numerator =
        sampleArea *
        standardM *
        (standardAssay / 100) *
        ((100 - standardLoD) / 100) *
        sampleDilution *
        averageWeight;

    const denominator =
        standardAreaAverage *
        standardDilution *
        sampleM;

    if (denominator === 0) {
        throw new Error("Denominator cannot be zero.");
    }

    return numerator / denominator;
}

function calculateSampleAssayPercent(
    sampleArea,
    sampleM,
    standardAreaAverage
) {

    const standardM = Number(
        document.getElementById("standardM").value
    );

    const standardAssay = Number(
        document.getElementById("standardAssay").value
    );

    const standardLoD = Number(
        document.getElementById("standardLoD").value
    );

    const standardDilution = Number(
        document.getElementById("standardDilution").value
    );

    const sampleDilution = Number(
        document.getElementById("sampleDilution").value
    );

    const averageWeight = Number(
        document.getElementById("sampleAverageWeight").value
    );

    const labelContent = Number(
        document.getElementById("sampleLabelContent").value
    );

    const numerator =
        sampleArea *
        standardM *
        (standardAssay / 100) *
        ((100 - standardLoD) / 100) *
        sampleDilution *
        averageWeight *
        100;

    const denominator =
        standardAreaAverage *
        standardDilution *
        sampleM *
        labelContent;

    if (denominator === 0) {
        throw new Error("Denominator cannot be zero.");
    }

    return numerator / denominator;
}

function calculateSampleAssayWithMolarMass(
    sampleArea,
    sampleM,
    standardAreaAverage
) {

    const standardM = Number(
        document.getElementById("standardM").value
    );

    const standardAssay = Number(
        document.getElementById("standardAssay").value
    );

    const standardLoD = Number(
        document.getElementById("standardLoD").value
    );

    const standardDilution = Number(
        document.getElementById("standardDilution").value
    );

    const sampleDilution = Number(
        document.getElementById("sampleDilution").value
    );

    const averageWeight = Number(
        document.getElementById("sampleAverageWeight").value
    );

    const molarMass1 = Number(
        document.getElementById("sampleMolarMass1").value
    );

    const molarMass2 = Number(
        document.getElementById("sampleMolarMass2").value
    );

    const numerator =
        sampleArea *
        standardM *
        (standardAssay / 100) *
        ((100 - standardLoD) / 100) *
        sampleDilution *
        averageWeight *
        molarMass1;

    const denominator =
        standardAreaAverage *
        standardDilution *
        sampleM *
        molarMass2;

    if (denominator === 0) {
        throw new Error("Denominator cannot be zero.");
    }

    return numerator / denominator;
}

function calculateSampleAssayWithMolarMassPercent(
    sampleArea,
    sampleM,
    standardAreaAverage
) {

    const standardM = Number(
        document.getElementById("standardM").value
    );

    const standardAssay = Number(
        document.getElementById("standardAssay").value
    );

    const standardLoD = Number(
        document.getElementById("standardLoD").value
    );

    const standardDilution = Number(
        document.getElementById("standardDilution").value
    );

    const sampleDilution = Number(
        document.getElementById("sampleDilution").value
    );

    const averageWeight = Number(
        document.getElementById("sampleAverageWeight").value
    );

    const molarMass1 = Number(
        document.getElementById("sampleMolarMass1").value
    );

    const molarMass2 = Number(
        document.getElementById("sampleMolarMass2").value
    );

    const labelContent = Number(
        document.getElementById("sampleLabelContent").value
    );

    const numerator =
        sampleArea *
        standardM *
        (standardAssay / 100) *
        ((100 - standardLoD) / 100) *
        sampleDilution *
        averageWeight *
        molarMass1 * 100;

    const denominator =
        standardAreaAverage *
        standardDilution *
        sampleM *
        molarMass2 *
        labelContent;

    if (denominator === 0) {
        throw new Error("Denominator cannot be zero.");
    }

    return numerator / denominator;
}


/* =========================
   MAIN ASSAY CALCULATION
========================= */


function calculateAssay() {

    try {

        const standardAreaAverage = calculateStandardAverage();

        const results = [];

        let index = 1;

        while (
            document.getElementById(`sampleM${index}`) &&
            document.getElementById(`sampleArea${index}`)
        ) {

            const sampleM = Number(
                document.getElementById(`sampleM${index}`).value
            );

            const sampleArea = Number(
                document.getElementById(`sampleArea${index}`).value
            );

            if (
                !Number.isFinite(sampleM) ||
                !Number.isFinite(sampleArea) ||
                sampleM <= 0
            ) {
                throw new Error(`Invalid values for sample ${index}.`);
            }

            const assay = calculateSampleAssay(
                sampleArea,
                sampleM,
                standardAreaAverage
            );

            const assayPercent = calculateSampleAssayPercent(
                sampleArea,
                sampleM,
                standardAreaAverage
            );

            const assayWithMolarMass = calculateSampleAssayWithMolarMass(
                sampleArea,
                sampleM,
                standardAreaAverage
            );

            const assayWithMolarMassPercent = calculateSampleAssayWithMolarMassPercent(
                sampleArea,
                sampleM,
                standardAreaAverage
            );

            results.push({
    sample: index,
    m: sampleM,
    area: sampleArea,

    assay: assay,
    assayPercent: assayPercent,
    assayWithMolarMass: assayWithMolarMass,
    assayWithMolarMassPercent: assayWithMolarMassPercent,

    formulaData: {
        standardAreaAverage,
        sampleArea,
        sampleM,

        standardM: Number(document.getElementById("standardM").value),
        standardAssay: Number(document.getElementById("standardAssay").value),
        standardLoD: Number(document.getElementById("standardLoD").value),

        standardDilution: Number(document.getElementById("standardDilution").value),
        sampleDilution: Number(document.getElementById("sampleDilution").value),

        averageWeight: Number(document.getElementById("sampleAverageWeight").value),

        labelContent: Number(document.getElementById("sampleLabelContent").value),

        molarMass1: Number(document.getElementById("sampleMolarMass1").value),
        molarMass2: Number(document.getElementById("sampleMolarMass2").value)
    }
});

index++;
        }

        // Save results for formula display
window.assayResults = results;

// Calculate average of Assay with Molar Mass %
if (results.length > 0) {

    const averageAssayWithMolarMassPercent =
        results.reduce(
            (sum, result) => sum + result.assayWithMolarMassPercent,
            0
        ) / results.length;

    document.getElementById("avgPercent").value =
        averageAssayWithMolarMassPercent.toFixed(2);

        // Calculate M
const M = Math.min(
    101.5,
    Math.max(98.5, averageAssayWithMolarMassPercent)
);

// Calculate standard deviation (sample standard deviation)

const values = results.map(
    result => result.assayWithMolarMassPercent
);

let standardDeviation = 0;

if (values.length > 1) {

    const mean = values.reduce(
        (sum, value) => sum + value, 0
    ) / values.length;

    const variance = values.reduce(
        (sum, value) => sum + Math.pow(value - mean, 2), 0
    ) / (values.length - 1);

    standardDeviation = Math.sqrt(variance);
}

document.getElementById("M").value = M.toFixed(2);

document.getElementById("s").value =
    standardDeviation.toFixed(2);

    // Calculate AV

const avgPercent = Number(
    document.getElementById("avgPercent").value
);

const k = Number(
    document.getElementById("k").value
);

const s = Number(
    document.getElementById("s").value
);

const AV = Math.abs(avgPercent - M) + k * s;

document.getElementById("AV").value = AV.toFixed(2);
}

// Display results
displayAssayResults(results);

// Show Additional Parameters card
document.getElementById("additionalCard").hidden =
    results.length === 0;

    } catch (error) {

        alert(error.message);

    }
}

/* =========================
   DISPLAY RESULTS
========================= */

function displayAssayResults(results) {

    const tbody = document.getElementById("assayResultsBody");
    const resultsCard = document.getElementById("resultsCard");

    tbody.innerHTML = "";

    results.forEach((result, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${result.sample}</td>
            <td>${result.m}</td>
            <td>${result.area}</td>
            <td>${result.assay.toFixed(2)}</td>
            <td>${result.assayPercent.toFixed(2)}</td>
            <td>${result.assayWithMolarMass.toFixed(2)}</td>
            <td>${result.assayWithMolarMassPercent.toFixed(2)}</td>
            <td>
                <button
                    type="button"
                    class="formula-button"
                    onclick="showFormula(${index})">
                    Покажи формулата
                </button>
            </td>
        `;

        tbody.appendChild(row);
    });

    // Average row
    if (results.length > 0) {

        const average = key =>
            results.reduce((sum, result) => sum + result[key], 0) / results.length;

        const averageRow = document.createElement("tr");

        averageRow.innerHTML = `
            <td></td>
            <td></td>
            <td><strong>Average</strong></td>
            <td><strong>${average("assay").toFixed(2)}</strong></td>
            <td><strong>${average("assayPercent").toFixed(2)}</strong></td>
            <td><strong>${average("assayWithMolarMass").toFixed(2)}</strong></td>
            <td><strong>${average("assayWithMolarMassPercent").toFixed(2)}</strong></td>
            <td></td>
        `;

        averageRow.style.borderTop = "2px solid black";
        averageRow.style.backgroundColor = "#f0f0f0";

        tbody.appendChild(averageRow);
    }

    resultsCard.hidden = results.length === 0;

    closeFormula();
}

function showFormula(index) {

    const result = window.assayResults[index];

    if (!result) return;

    const d = result.formulaData;

    const card = document.getElementById("formulaCard");
    const title = document.getElementById("formulaTitle");
    const content = document.getElementById("formulaContent");

    const n = value => Number(value).toPrecision(6).replace(/\.?0+$/, "");

    title.textContent = `Formulas – Sample ${result.sample}`;

    const formula = (name, numerator, denominator, value) => `
        <div class="formula-section">
            <h4>${name}</h4>

            <div class="formula-equation">
                <div class="fraction">
                    <div class="numerator">${numerator}</div>
                    <div class="denominator">${denominator}</div>
                </div>
            </div>

            <p class="formula-result">
                <strong>Result = ${value.toFixed(2)} %</strong>
            </p>
        </div>
    `;

    const commonNumerator = `
        ${n(d.sampleArea)} ×
        ${n(d.standardM)} ×
        (${n(d.standardAssay)} / 100) ×
        ((100 − ${n(d.standardLoD)}) / 100) ×
        ${n(d.sampleDilution)} ×
        ${n(d.averageWeight)}
    `;

    const commonDenominator = `
        ${n(d.standardAreaAverage)} ×
        ${n(d.standardDilution)} ×
        ${n(d.sampleM)}
    `;

    content.innerHTML = `

        ${formula(
            "1. Assay",
            commonNumerator,
            commonDenominator,
            result.assay
        )}

        ${formula(
            "2. Assay %",
            commonNumerator + ` × 100`,
            commonDenominator + ` × ${n(d.labelContent)}`,
            result.assayPercent
        )}

        ${formula(
            "3. Assay with Molar Mass",
            commonNumerator + ` × ${n(d.molarMass1)}`,
            commonDenominator + ` × ${n(d.molarMass2)}`,
            result.assayWithMolarMass
        )}

        ${formula(
            "4. Assay with Molar Mass %",
            commonNumerator + ` × ${n(d.molarMass1)} × 100`,
            commonDenominator + ` × ${n(d.molarMass2)} × ${n(d.labelContent)}`,
            result.assayWithMolarMassPercent
        )}

    `;

    card.hidden = false;

    card.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


function closeFormula() {

    const card = document.getElementById("formulaCard");

    if (card) {
        card.hidden = true;
    }
}