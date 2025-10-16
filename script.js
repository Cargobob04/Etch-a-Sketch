let container = document.querySelector(".container")
let size = 16
let box = document.createElement("div")
box.classList.add("box")
container.append(box)

function changeColor(){
    
    let randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return `#${randomColor.padStart(6, "0")}`

}


for (i = 0; i < size * size - 1; i++){
    let box = document.createElement("div")
    box.classList.add("box")
    container.append(box)

    box.addEventListener("mouseleave", ()=>{
    box.style.backgroundColor = changeColor()
})
}

let btn = document.querySelector("button")

btn.addEventListener("click", ()=>{
    input = parseInt((prompt("Enter a number for the number of squares per side of the new grid")))
    
    if (!Number.isInteger(input)  || input > 100 || input == null){
       confirm("Error! Please enter a correct input")
    } else {
        container.innerHTML = "";
        for (i = 0; i < input * input ; i++){
            let box = document.createElement("div")
            box.classList.add("box")
            container.append(box)
        
            box.addEventListener("mouseleave", ()=>{
            box.style.backgroundColor = changeColor()
        })
        }


    }
})
