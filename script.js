const text = "Frontend Developer • App & ML Enthusiast";
let i = 0;
const typedText = document.getElementById("typed-text");

function type() {
  if(i <= text.length){
    typedText.innerHTML = text.slice(0,i+1);
    i++;
    setTimeout(type,60);
  }
}
type();
