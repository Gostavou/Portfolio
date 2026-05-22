const btnTema = document.getElementById("btn-tema");
const body = document.body;

btnTema.addEventListener("click", () => {
  if (body.classList.contains("tema-escuro")) {
    body.classList.remove("tema-escuro");
    body.classList.add("tema-claro");
  } else {
    body.classList.remove("tema-claro");
    body.classList.add("tema-escuro");
  }
});
