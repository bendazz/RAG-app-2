const form = document.getElementById("ask-form");
const submitBtn = document.getElementById("submit-btn");
const collectionSelect = document.getElementById("collection");
const questionInput = document.getElementById("question");
const answerSection = document.getElementById("answer-section");
const answerDiv = document.getElementById("answer");
const errorSection = document.getElementById("error-section");
const errorP = document.getElementById("error");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const question = questionInput.value.trim();
  const collection = collectionSelect.value;
  if (!question) return;

  answerSection.hidden = true;
  errorSection.hidden = true;
  submitBtn.disabled = true;
  submitBtn.textContent = "Thinking…";

  try {
    const response = await fetch("/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, collection }),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Server returned ${response.status}: ${detail}`);
    }

    const data = await response.json();
    answerDiv.textContent = data.answer;
    answerSection.hidden = false;
  } catch (err) {
    errorP.textContent = err.message;
    errorSection.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Ask";
  }
});
