function send() {
    console.log("a, b, c")
    let a = parseInt(elementA.value)
    let b = parseInt(elementB.value)
    let c = parseInt(elementC.value)
    console.log(a, b, c) 

    if (a < b && b < c) {
        result="Выполняется A<B<C";
        submit(result)
    }
    else if (a < b && b > c) {
        result = "Выполняется A<B>C";
        submit(result)
    }
    else {
        result = "Ни одно из указанных неравенств не выполняется";
        alert(result);
    }

    document.getElementById("result").value = result;
}
function submit(data) {
    document.getElementById("q").value = data +" html решение"
    document.getElementById("UserEnter").submit()
}

// function send() {
//     if (check) {
//      getElementById("UserEnter").sumbit();
//     } else {
//     alert("Условия не выполнены");
//     }
// }

let result;
let check;

const elementA = document.getElementById("a");
const elementB = document.getElementById("b");
const elementC = document.getElementById("c");


// document.getelementById("verify").addEventListener("click, verify");
document.getElementById("send").addEventListener("click", send);
