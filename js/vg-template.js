function FillTemplate(gameName) {
    var index = videoGameDatas.findIndex((item) => item.name === gameName);
    
    var mainTitle = document.getElementById("main-title");
    mainTitle.innerText = videoGameDatas[index].name;

    var hashtags = document.getElementById("hashtags");
    for (var i = 0;  i < videoGameDatas[index].tags.length; i++) {
        tag = document.createElement("b");
        tag.innerHTML = videoGameDatas[index].tags[i];
        if (tag.innerHTML == "Technical") tag.setAttribute("class", "technical-tag");
        if (tag.innerHTML == "Steam 🤖") tag.setAttribute("class", "steam-tag");
        hashtags.appendChild(tag);
        hashtags.innerHTML += " ";
    }
}