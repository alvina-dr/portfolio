let videoGameElements = [];
let videoGameLinks = [];
let blogContainer = document.getElementById("blog-container");
var articleTemplate = document.getElementById("article-row");

for (let i = 0; i < blogArticlesDataList.length; i++) {
  
  var clone = document.importNode(articleTemplate.content, true);
  clone.querySelectorAll("h3")[0].textContent = blogArticlesDataList[i].name; 
  clone.querySelectorAll("p")[0].textContent = blogArticlesDataList[i].description; 
  clone.querySelectorAll("img")[0].src = blogArticlesDataList[i].image1; 
  clone.querySelectorAll("a")[0].href = blogArticlesDataList[i].link; 
  clone.children[0].setAttribute("class", "div-row video-game-row text-zone " + blogArticlesDataList[i]["filter-type"]);
  if (blogArticlesDataList[i]["tags"] != "") 
  {
    for (let j = 0; j < blogArticlesDataList[i].tags.length; j++) 
    {
      tag = document.createElement("b");
      tag.innerHTML = blogArticlesDataList[i].tags[j];
      if (tag.innerHTML == "Technical") tag.setAttribute("class", "technical-tag");
      if (tag.innerHTML == "Steam 🤖") tag.setAttribute("class", "steam-tag");
      clone.querySelectorAll(".tag-list")[0].appendChild(tag);
    }
  }
  blogContainer.appendChild(clone);
}