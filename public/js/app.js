const ulElement = document.querySelector(".content ul.demo");
const liElementCollection = ulElement.querySelectorAll("li");

liElementCollection.forEach((liElement) => {
    liElement.addEventListener("click", (event) => {
        // sempre pega o <li>, mesmo que clique em <span> ou <strong>
        const clickedLi = event.currentTarget;

        // remove 'selected' de todos
        liElementCollection.forEach((li) => {
            li.classList.remove("selected");
        });

        // adiciona 'selected' no clicado
        clickedLi.classList.add("selected");
    });
});
