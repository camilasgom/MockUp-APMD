let btnPreview = document.querySelector(".btnShowPreview");
let btnYaml = document.querySelector(".btnShowYaml");
let preview = document.querySelector(".componentPreview");
let yaml = document.querySelector(".componentYaml");

btnPreview.addEventListener("click", function(){
    btnPreview.classList.add("active");
    btnYaml.classList.remove("active");
    preview.classList.remove("display-none");
    yaml.classList.add("display-none");
});

btnYaml.addEventListener("click", function(){
    btnPreview.classList.remove("active");
    btnYaml.classList.add("active"); 
    preview.classList.add("display-none");
    yaml.classList.remove("display-none");
});

let btnCopy = document.querySelector("#btnCopy");
let code = document.getElementById("code").innerText;

btnCopy.addEventListener("click", ()=> {
    navigator.clipboard.writeText(code)
    .then(showSuccess())
    .catch(showFailure());
});

function showSuccess() {
    btnCopy.textContent = 'Copiado!';
    setTimeout(reset, 2500);
};

function showFailure() {
    btnCopy.textContent = 'Tente novamente';
    setTimeout(reset, 2500);
};