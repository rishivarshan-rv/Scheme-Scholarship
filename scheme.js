function checkEligibility() {
  const name = document.getElementById("sname").value;
  const gender = document.getElementById("gender").value;
  const category = document.getElementById("category").value;
  const level = document.getElementById("level").value;
  const income = Number(document.getElementById("income").value);
  const marks = Number(document.getElementById("marks").value);
  const result = document.getElementById("result");

  if (marks < 0 || marks > 100 || income < 0) {
    result.innerHTML = "Please enter marks between 0 and 100 and a valid income.";
    return false;
  }

  result.innerHTML = "Checking, please wait...";
  setTimeout(() => {
    let list = "";
    let count = 0;

    if (marks >= 75 && income <= 800000) {
      list += `<li>Merit Scholarship - <span class="yes">ELIGIBLE</span></li>`;
      count++;
    } else {
      list += `<li>Merit Scholarship - <span class="no">Not eligible</span></li>`;
    }

    if ((category === "SC" || category === "ST") && income <= 250000) {
      list += `<li>SC/ST Scholarship - <span class="yes">ELIGIBLE</span></li>`;
      count++;
    } else {
      list += `<li>SC/ST Scholarship - <span class="no">Not eligible</span></li>`;
    }

    if (category === "OBC" && income <= 150000) {
      list += `<li>OBC Scholarship - <span class="yes">ELIGIBLE</span></li>`;
      count++;
    } else {
      list += `<li>OBC Scholarship - <span class="no">Not eligible</span></li>`;
    }

    if (gender === "female" && (level === "ug" || level === "pg") && income <= 600000) {
      list += `<li>Girls Higher Education Scholarship - <span class="yes">ELIGIBLE</span></li>`;
      count++;
    } else {
      list += `<li>Girls Higher Education Scholarship - <span class="no">Not eligible</span></li>`;
    }

    if (marks >= 80 && income <= 450000) {
      list += `<li>Means-cum-Merit Scholarship - <span class="yes">ELIGIBLE</span></li>`;
      count++;
    } else {
      list += `<li>Means-cum-Merit Scholarship - <span class="no">Not eligible</span></li>`;
    }

    result.innerHTML = `<h3>${name}, you are eligible for ${count} scholarship(s)</h3><ul>${list}</ul>`;
  }, 2000);

  return false;
}