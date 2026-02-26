const videoInput = document.getElementById("videoInput");
const lessonInput = document.getElementById("lessonInput");
const contentArea = document.getElementById("contentArea");
const formArea = document.getElementById("formArea");

let lessonCounter = 0;
let quizCounter = 0;

/* ================= VIDEO ================= */

document.getElementById("addVideoBtn").addEventListener("click", () => {
    videoInput.click();
});

videoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    formArea.innerHTML = `
        <div class="form-box">
            <h3>Add Video Details</h3>
            <input type="text" id="videoTitle" placeholder="Video Title">
            <textarea id="videoDesc" placeholder="Video Description"></textarea>
            <button onclick="publishVideo('${file.name}')">Publish</button>
        </div>
    `;

    formArea.dataset.videoUrl = URL.createObjectURL(file);
});

function publishVideo(fileName) {
    const title = document.getElementById("videoTitle").value;
    const desc = document.getElementById("videoDesc").value;
    const url = formArea.dataset.videoUrl;

    if (!title || !desc) return;

    const box = document.createElement("div");
    box.className = "content-box";
    box.innerHTML = `
        <h3>🎥 ${title}</h3>
        <p>${desc}</p>
        <video controls width="100%">
            <source src="${url}">
        </video>
        <small>${fileName}</small>
    `;

    contentArea.prepend(box);
    formArea.innerHTML = "";
}

/* ================= LESSON ================= */

document.getElementById("addLessonBtn").addEventListener("click", () => {
    lessonInput.click();
});

lessonInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    formArea.innerHTML = `
        <div class="form-box">
            <h3>Add Lesson Details</h3>
            <input type="text" id="lessonTitle" placeholder="Lesson Title">
            <textarea id="lessonDesc" placeholder="Lesson Description"></textarea>
            <button onclick="publishLesson('${file.name}')">Publish</button>
        </div>
    `;

    formArea.dataset.lessonUrl = URL.createObjectURL(file);
});

function publishLesson(fileName) {
    const title = document.getElementById("lessonTitle").value;
    const desc = document.getElementById("lessonDesc").value;
    const url = formArea.dataset.lessonUrl;

    if (!title || !desc) return;

    lessonCounter++;
    document.getElementById("lessonCount").innerText = lessonCounter;

    const box = document.createElement("div");
    box.className = "content-box";
    box.innerHTML = `
        <h3> ${title}</h3>
        <p>${desc}</p>
        <a href="${url}" download class="download-btn">Download File</a>
        <small>${fileName}</small>
    `;

    contentArea.prepend(box);
    formArea.innerHTML = "";
}

/* ================= QUIZ ================= */

function showQuizForm() {
    formArea.innerHTML = `
        <div class="form-box">
            <input type="text" id="question" placeholder="Question">
            <input type="text" id="opt1" placeholder="Option 1">
            <input type="text" id="opt2" placeholder="Option 2">
            <select id="correct">
                <option value="1">Correct: Option 1</option>
                <option value="2">Correct: Option 2</option>
            </select>
            <button onclick="publishQuiz()">Publish</button>
        </div>
    `;
}

function publishQuiz() {
    const q = document.getElementById("question").value;
    const o1 = document.getElementById("opt1").value;
    const o2 = document.getElementById("opt2").value;
    const correct = document.getElementById("correct").value;

    if (!q || !o1 || !o2) return;

    quizCounter++;
    document.getElementById("quizCount").innerText = quizCounter;

    const id = "quiz" + Date.now();

    const box = document.createElement("div");
    box.className = "content-box";
    box.innerHTML = `
        <h3> ${q}</h3>
        <label>
            <input type="radio" name="${id}" onclick="checkAnswer(this,1,${correct})"> ${o1}
        </label><br>
        <label>
            <input type="radio" name="${id}" onclick="checkAnswer(this,2,${correct})"> ${o2}
        </label>
        <p class="result"></p>
    `;

    contentArea.prepend(box);
    formArea.innerHTML = "";
}

function checkAnswer(el, chosen, correct) {
    const result = el.closest(".content-box").querySelector(".result");

    if (chosen == correct) {
        result.innerHTML = "✅ Correct Answer";
        result.style.color = "#00ff88";
    } else {
        result.innerHTML = "❌ Wrong Answer";
        result.style.color = "red";
    }
}