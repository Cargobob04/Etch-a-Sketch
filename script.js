let container = document.querySelector(".container")

function changeColor(){
    
    let randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return `#${randomColor.padStart(6, "0")}`

}

function makeGrid(size){

    for (i = 0; i < size ** 2 ; i++){
        let box = document.createElement("div")
        box.classList.add("box")
        container.append(box)
        box.style.height = `${960 / size}px`
        box.style.width = `${960 / size}px`

        box.addEventListener("mouseleave", ()=>{
        box.style.backgroundColor = changeColor()
    })
    }   
}


let btn = document.querySelector("button")
btn.addEventListener("click", ()=>{
    input = parseInt((prompt("Enter a number for the number of squares per side of the new grid")))
    if (!Number.isInteger(input)  || input > 100 || input == null){
       confirm("Error! Please enter a correct input")
    } else {
        container.innerHTML = "";
        for (i = 0; i < input ** 2 ; i++){
            let box = document.createElement("div")
            box.classList.add("box")
            container.append(box)
            box.style.height = `${960 / input}px`
            box.style.width = `${960 / input}px`
        
            box.addEventListener("mouseleave", ()=>{
            box.style.backgroundColor = changeColor()
        })
        }


    }
})

makeGrid(16)