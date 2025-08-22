
  function handleSubmit(event) {
    event.preventDefault();
    alert("Thank you for reaching out! We'll get back to you soon.");
  }

 function changeBackgroundColor() {
  const section = document.getElementById("portfolio");
  const colors = ["#f9f9f9", "#fff0f5", "#e6f7ff", "#fffbe6"];
  const current = section.style.backgroundColor;
  let newColor = colors[Math.floor(Math.random() * colors.length)];
  while (newColor === current) {
    newColor = colors[Math.floor(Math.random() * colors.length)];
  }

  section.style.backgroundColor = newColor;

 
}