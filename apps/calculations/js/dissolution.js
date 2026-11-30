
/* =========================
   ASSAY INITIALIZATION
========================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Assay initialized");

});

/* =========================
   APPLY DEFAULT VALUES
========================= */

function applyDefaults() {

    // STANDARD
    document.getElementById("standardM").value =
        STANDARD_DEFAULTS.standardM;

    document.getElementById("standardAssay").value =
        STANDARD_DEFAULTS.standardAssay;

    document.getElementById("standardLoD").value =
        STANDARD_DEFAULTS.standardLoD;

    document.getElementById("standardDilution").value =
        STANDARD_DEFAULTS.standardDilution;


    // SAMPLES
    document.getElementById("sampleLabelContent").value =
        SAMPLES_DEFAULTS.sampleLabelContent;

    document.getElementById("sampleAverageWeight").value =
        SAMPLES_DEFAULTS.sampleAverageWeight;

    document.getElementById("sampleDilution").value =
        SAMPLES_DEFAULTS.sampleDilution;

    document.getElementById("sampleDissM1").value =
        SAMPLES_DEFAULTS.sampleDissM;

    document.getElementById("sampleArea1").value =
        SAMPLES_DEFAULTS.sampleArea;

    document.getElementById("sampleMolarMass1").value =
        SAMPLES_DEFAULTS.sampleMolarMass1;

    document.getElementById("sampleMolarMass2").value =
        SAMPLES_DEFAULTS.sampleMolarMass2;
}


document.addEventListener("DOMContentLoaded", applyDefaults);