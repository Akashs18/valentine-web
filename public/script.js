const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");

yesBtn.addEventListener("click", () => {
  result.textContent = "🎉 Congratulations! 💖🥰";
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300;
  const y = Math.random() * 200;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});
