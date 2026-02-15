var list = document.querySelector("ul")
function add(){
    var item = document.createElement("li");
    item.innerHTML = document.getElementById("text-content").value + "<button onclick = 'rem(event)'>Delete</button>"
    list.append(item)
    }
    function rem(event){
        event.target.parentElement.remove();
    }