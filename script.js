


const labels = document.querySelectorAll('.form-controls label')

for(const label of labels){
  
  label.innerHTML= label.innerText.split("").map((letter, index) =>
  `<span style="transition-delay:${index*100}ms">${letter}</span>`).join("")
}