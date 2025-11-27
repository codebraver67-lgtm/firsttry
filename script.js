function mes(){
    document.getElementById("hh").style.color = "black";
    let name = prompt("what is ur name");
    document.getElementById("hh").innerHTML = "hello " + name + " this is my web :)";
    let textt = "“Nice to meet you,"+name+"!”"
    alert(textt)
}
function color(){
    document.body.style.backgroundColor = "pink";
    document.body.style.color = "white";
}
function colorbox(){
    document.getElementById("div1").style.backgroundColor = "#c08db3ff";
    document.getElementById("div1").style.width = "300px";
    document.getElementById("div1").style.height = "300px";
    document.getElementById("div1").style.borderRadius = "5px";
    }
function reset(){
    document.getElementById("div1").style.backgroundColor = "black";
    document.getElementById("div1").style.width = "100px";
    document.getElementById("div1").style.height = "100px";
    document.getElementById("div1").style.borderRadius = "0";
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    document.getElementById("hh").style.color = "white";
    
    }
