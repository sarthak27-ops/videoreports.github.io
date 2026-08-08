const form = document.getElementById("reportForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const video = document.getElementById("video").files[0];

  if (!video) {
    showMessage("Please select an evidence video.", true);
    return;
  }

  showMessage(
    "Demo submission successful! The real video upload and staff database will be connected in the next stage."
  );

  form.reset();
});

function showMessage(text, error = false) {
  message.hidden = false;
  message.textContent = text;

  message.style.background = error ? "#2a1515" : "#162416";
  message.style.borderColor = error ? "#713131" : "#315b31";
  message.style.color = error ? "#ffaaa8" : "#a8e6a8";
}
