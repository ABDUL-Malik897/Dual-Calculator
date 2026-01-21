/** SIMPLE CALCULATOR **/

let simpleExp = "";

function simpleInput(val) {
  simpleExp += val;
  document.getElementById("simpleExpression").innerText = simpleExp;
}

function simpleCalculate() {
  if (simpleExp.trim() === "") return;
  try {
    let result = eval(simpleExp);
    document.getElementById("simpleResult").innerText = "= " + result;
  } catch {
    document.getElementById("simpleResult").innerText = "= Error";
  }
}

function simpleClear() {
  simpleExp = "";
  document.getElementById("simpleExpression").innerText = "";
  document.getElementById("simpleResult").innerText = "";
}


/** SCIENTIFIC A **/

let sciExp = "";

function sciInput(v) {
  if (v === "x²") {
    sciExp += "^2";
  } else {
    sciExp += v;
  }
  document.getElementById("scienceExpression").innerText = sciExp;
}

function sciClear() {
  sciExp = "";
  document.getElementById("scienceExpression").innerText = "";
  document.getElementById("scienceResult").innerText = "";
}

function sciCalculate() {
  if (sciExp.trim() === "") return;

  let expression = sciExp;

  expression = expression.replace(/π/g, "Math.PI");
  expression = expression.replace(/e/g, "Math.E");
  expression = expression.replace(/√\(/g, "Math.sqrt(");
  expression = expression.replace(/sin\(/g, "Math.sin(");
  expression = expression.replace(/cos\(/g, "Math.cos(");
  expression = expression.replace(/tan\(/g, "Math.tan(");
  expression = expression.replace(/log\(/g, "Math.log10(");
  expression = expression.replace(/\^/g, "**");

  try {
    let result = eval(expression);
    document.getElementById("scienceResult").innerText = "= " + result;
  } catch {
    document.getElementById("scienceResult").innerText = "= Error";
  }
}


/** TOGGLE **/

let mode = "simple";

function toggleMode() {
  const s = document.getElementById("simpleCalc");
  const c = document.getElementById("scientificCalcA");
  const arrow = document.getElementById("switchBtn");

  if (mode === "simple") {
    s.classList.remove("active");
    s.classList.add("inactive");
    c.classList.remove("inactive");
    c.classList.add("active");
    arrow.classList.add("rotate");
    mode = "science";
  } else {
    c.classList.remove("active");
    c.classList.add("inactive");
    s.classList.remove("inactive");
    s.classList.add("active");
    arrow.classList.remove("rotate");
    mode = "simple";
  }
}


/** SCIENTIFIC B (FULLY COMMENTED VERSION) **/


// function sciB_advancedFeatures() {
//    sin^-1, cos^-1, tan^-1, factorial, memory registers,
//    DEG/RAD system, exp, 10^x etc
// }
