function analyze() {

    let skills = [];
    let checkboxes = document.querySelectorAll("input[type=checkbox]");

    checkboxes.forEach(cb => {
        if (cb.checked) {
            skills.push(cb.value);
        }
    });

    let output = "";

    if (skills.includes("ccna") && skills.includes("linux")) {
        output = "You are suitable for Network Engineer";
    }
    else if (skills.includes("python") && skills.includes("sql")) {
        output = "You are suitable for Data Analyst";
    }
    else {
        output = "Need more skills";
    }

    document.getElementById("output").innerText = output;
}