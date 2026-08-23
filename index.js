function sayGreat(){
    try{
        const a = 5 + 6;
        alert (" I AM GOOD");
        console.log("hi")
    } catch(err){
        alert("something went wrong")
    }
}

const weatherRes = new Promise((resolve, reject) => {
    resolve({
        ok: true,
        customers: ["ali"]
    });
});
weatherRes
.then((data)=>{
    console.log("Then");
    console.log(data);
})
.catch((error) => {
    console.log("catch");
    console.log(error);
});
const recipeRef=new Promise((resolve,reject)=>{
    resolve({
        ok: true,
        recipes:["abc"]
    })
});
setTimeout(() => {
    console.log("i am time out")
}, 1000);

console.log("A")
setTimeout(() => {
    console.log("B")
}, 1000);
console.log("c")

setInterval(() => {
    console.log("i am interval every 5 ")
    
}, 5000);
localStorage.setItem("userId","1234");
sessionStorage.setItem("loginkey","1234")
console.log(localStorage.getItem("userId"));
console.log(sessionStorage.getItem("loginkey"));



