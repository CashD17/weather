const btn = document.querySelector(".btn")

console.log(btn)

const text = document.querySelector(".p")

console.log(text)

const box = document.querySelector(".box")

console.log(box)

const input = document.querySelector(".txt")

console.log(input)

const body = document.querySelector("body")

console.log(body)

btn.addEventListener("click", () => {
    
    let txt = input.value
    console.log(txt)
    text.textContent = input.value
    text.style.display = "block"
    text.style.height = "70px"
    text.style.width = "430px"
    text.style.display = "flex"
    text.style.justifyContent = "center"
    text.style.alignItems = "center"
    text.style.marginLeft = "25px"
    text.style.borderRadius = "15px"
    box.style.height = "500px"
    box.style.transition = "0.3s"
    body.style.transition = "0.3s"
    
    if(txt >= 40) {
        text.textContent = "HOT! Stay indoors!"
        body.style.backgroundColor = "orange"
    } else if(txt >= 20 ) {
        text.textContent = "Perfect Day"
        body.style.backgroundColor = "lime"
    } else if(txt >= 7 ) {
        text.textContent = "Windy Day, a bit Chilly"
        body.style.backgroundColor = "cyan"   
    } else if(txt >= 1 ) {
        text.textContent = "Freezing!"
        body.style.backgroundColor = "lightblue"  
    } else if(txt >= -100 ) {
        text.textContent = "FREEZING! Stay Home!"
        body.style.backgroundColor = "white" 
    }
})

