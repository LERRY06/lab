
/* =========================
   AVERAGE MASS OF N
========================= */

function calculateAverageMassOfN() {

    const masses = [];

    document.querySelectorAll('#mFields input').forEach(input => {

        const value = Number(input.value);

        if (
            input.value.trim() !== "" &&
            Number.isFinite(value)
        ) {
            masses.push(value);
        }

    });

    if (masses.length === 0) {
        throw new Error("Please enter at least one mass.");
    }

    const totalMass = masses.reduce(
        (sum, value) => sum + value, 0
    );

    const count = masses.length;

    const averageMass = totalMass / count;

    const minMass = Math.min(...masses);

    const maxMass = Math.max(...masses);

    const minPercent = totalMass !== 0
        ? minMass / totalMass * 100
        : 0;

    const maxPercent = totalMass !== 0
        ? maxMass / totalMass * 100
        : 0;

    return {
        totalMass,
        count,
        averageMass,
        minMass,
        minPercent,
        maxMass,
        maxPercent
    };
}


/* =========================
   CALCULATE ASSAY
========================= */

function calculateAssay() {

    try {

        const result = calculateAverageMassOfN();

        // Additional card
        document.getElementById("avgMassOfN").value =
            result.averageMass.toFixed(2);

        document.getElementById("Min").value =
            result.minPercent.toFixed(2);

        document.getElementById("Max").value =
            result.maxPercent.toFixed(2);

        document.getElementById("additionalCard").hidden = false;

        // Results table
        displayAssayResults(result);

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

}


/* =========================
   DISPLAY RESULTS
========================= */

function displayAssayResults(result) {

    const tbody = document.getElementById("assayResultsBody");

    const resultsCard = document.getElementById("resultsCard");

    tbody.innerHTML = "";

    const row = document.createElement("tr");

    const values = [
        result.totalMass.toFixed(2),
        result.count,
        result.averageMass.toFixed(2),
        result.minMass.toFixed(2),
        result.minPercent.toFixed(2) + "%",
        result.maxMass.toFixed(2),
        result.maxPercent.toFixed(2) + "%"
    ];

    values.forEach(value => {

        const cell = document.createElement("td");

        cell.textContent = value;

        row.appendChild(cell);

    });

    tbody.appendChild(row);

    resultsCard.hidden = false;

}