let titleInput = document.getElementById("postTitle");
let contentInput = document.getElementById("postContent");
let imageInput = document.getElementById("postImage");
let addBtn = document.getElementById("addPostBtn");
let cardsContainer = document.querySelector(".cards");


let existingCards = document.querySelectorAll(".cards .card");
existingCards.forEach(function(card) {
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.style.background = "red";
    deleteBtn.style.color = "white";
    deleteBtn.style.marginTop = "5px";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.addEventListener("click", function() {
        card.remove();
    });

    card.appendChild(deleteBtn);
});


addBtn.addEventListener("click", function() {

  let title = titleInput.value;
  let content = contentInput.value;
  let image = imageInput.value;

  if (title === "" || content === "" || image === "") {
      alert("please fill all fields!");
      return;
  }

  let card = document.createElement("div");
  card.classList.add("card");

  let img = document.createElement("img");
  img.src = image;
  img.alt = "post";
  card.appendChild(img);

  let h3 = document.createElement("h3");
  h3.innerText = title;
  card.appendChild(h3);

  let p = document.createElement("p");
  p.innerText = content;
  card.appendChild(p);

  let btn = document.createElement("button");
  btn.innerText = "Read More";
  card.appendChild(btn);

 
  cardsContainer.addEventListener("click", function(e) {

    if (e.target.tagName === "BUTTON" && e.target.innerText !== "Delete") {

        let card = e.target.parentElement;
        let paragraph = card.querySelector("p");

        if (paragraph.style.display === "none") {
            paragraph.style.display = "block";
            e.target.innerText = "Read More";
        } else {
            paragraph.style.display = "none";
            e.target.innerText = "Show Less";
        }
    }

});

      

  // Append card
  cardsContainer.appendChild(card);

  // Clear inputs
  titleInput.value = "";
  contentInput.value = "";
  imageInput.value = "";

});
