// Upload Resume
document.getElementById("upload").onclick = async () => {

    const file = document.getElementById("resume").files[0];

    if (!file) {
        alert("Select resume first");
        return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    await fetch("http://localhost:9000/storeResume", {
        method: "POST",
        body: formData
    });

    document.getElementById("status").innerText = "Resume uploaded ✔";
};

// Check Resume Status
document.addEventListener("DOMContentLoaded", async () => {

    const status = document.getElementById("status");

    const res = await fetch("http://localhost:9000/checkResume");
    const data = await res.json();

    if (!data.uploaded) {
        status.innerText = "Upload resume first";
        status.style.color = "red";
    } else {
        status.innerText = "Resume ready ✔";
        status.style.color = "green";
    }

    // Load Result
    chrome.storage.local.get("atsResult", (res) => {

        const data = res.atsResult;

        if (!data || data.error) return;

        document.getElementById("score").innerText = "Score: " + data.score;

        data.missingSkills.forEach(s => {
            const li = document.createElement("li");
            li.innerText = s;
            li.style.color = "red";
            document.getElementById("missing").appendChild(li);
        });

        data.matchingSkills.forEach(s => {
            const li = document.createElement("li");
            li.innerText = s;
            li.style.color = "green";
            document.getElementById("matched").appendChild(li);
        });
    });
});