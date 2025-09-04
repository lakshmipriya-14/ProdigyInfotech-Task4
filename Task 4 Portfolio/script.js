// Typing effect for hero tagline
const text = "Passionate about creating innovative solutions...";
let index = 0;
const typingElement = document.getElementById("typing-text");

function typeWriter() {
  if (index < text.length) {
    typingElement.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter, 50);
  }
}
setTimeout(typeWriter, 1000);
