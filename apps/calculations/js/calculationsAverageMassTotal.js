
/* =========================
   CALCULATE AVERAGE MASS
========================= */

function calculateAverageMassOfN() {

    const totalMass = Number(document.getElementById("totalMass").value);
    const N = Number(document.getElementById("N").value);

    if (
        !Number.isFinite(totalMass) ||
        !Number.isFinite(N) ||
        N <= 0 ||
        document.getElementById("totalMass").value.trim() === "" ||
        document.getElementById("N").value.trim() === ""
    ) {
        alert("Please enter valid Total Mass and N values.");
        return;
    }

    const averageMass = totalMass / N;

    return (averageMass);

}

/* =========================
   CALCULATE ASSAY
========================= */

function calculateAssay() {

    try {

        const result = calculateAverageMassOfN();

        // Additional card
        document.getElementById("avgMassOfN").value =
            result.toFixed(2);

        document.getElementById("additionalCard").hidden = false;

    } catch (error) {

        console.error(error);

        alert(error.message);

    }

}