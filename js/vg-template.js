var MainTitle = document.getElementById("main-title");
var hashtags = document.getElementById("hashtags");

function FillTemplate(gameName) {
    var index = videoGameDatas.findIndex((item) => item.name === gameName);
    console.log("fill template");
    // var MainTitle = document.getElementById("main-title");
    var hashtags = document.getElementById("hashtags");
    console.log(hashtags);
    // console.log("main title : " + MainTitle);
    // MainTitle.innerText = videoGameDatas[index].name;
    for (var i = 0;  i < videoGameDatas[index].tags.length; i++) {
        tag = document.createElement("b");
        tag.innerHTML = videoGameDatas[index].tags[i];
        if (tag.innerHTML == "Technical") tag.setAttribute("class", "technical-tag");
        if (tag.innerHTML == "Steam 🤖") tag.setAttribute("class", "steam-tag");

        hashtags.appendChild(tag);
        hashtags.innerHTML += " ";
    }
}