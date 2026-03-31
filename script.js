// 1. CRIAÇÃO DOS ELEMENTOS DA INTERFACE
let btnModo = document.createElement("button");
btnModo.innerText = "Alternar Tema";
btnModo.id = "btnModo";
btnModo.style.position = "fixed";
btnModo.style.top = "10px";
btnModo.style.right = "10px";
document.body.appendChild(btnModo);

btnModo.addEventListener("click", () => {
    document.body.classList.toggle("darkMode");
});

let form = document.createElement("form");
form.id = "formCadastro";
document.body.appendChild(form); 

let inputNome = document.createElement("input");
inputNome.type = "text";
inputNome.placeholder = "Digite seu Nome";
inputNome.id = "nome";
form.appendChild(inputNome);

let inputEmail = document.createElement("input");
inputEmail.type = "text";
inputEmail.placeholder = "Digite seu Email";
inputEmail.id = "email";
form.appendChild(inputEmail);

let inputTelefone = document.createElement("input");
inputTelefone.type = "tel";
inputTelefone.placeholder = "Digite seu Telefone";
inputTelefone.id = "telefone";
form.appendChild(inputTelefone);

let Inputcpf = document.createElement("input");
Inputcpf.type = "text"; // Usar text para validar manualmente os dígitos
Inputcpf.placeholder = "Digite seu CPF"; 
Inputcpf.id = "CPF"; 
form.appendChild(Inputcpf);

let InputEndereco = document.createElement("input");
InputEndereco.type = "text";
InputEndereco.placeholder = "Digite seu Endereço"; 
InputEndereco.id = "endereco"; 
form.appendChild(InputEndereco);

let btnEnviar = document.createElement("button");
btnEnviar.innerText = "Enviar";
btnEnviar.type = "submit";
form.appendChild(btnEnviar);

let p = document.createElement("p");
p.id = "mensagem";
document.body.appendChild(p);

let tituloLista = document.createElement("h2");
tituloLista.innerText = "Lista Confirmados";
document.body.appendChild(tituloLista);

let listaConvidados = document.createElement("div");
listaConvidados.id = "listaConvidados";
document.body.appendChild(listaConvidados);

// 2. LÓGICA DE VALIDAÇÃO
const numeros = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

// Função para validar campos individualmente (o "quadradinho" mudando de cor)
const validarInterface = (input, condicao, msgErro) => {
    let msgElemento = document.getElementById("mensagem");
    if (condicao) {
        input.style.border = "2px solid red";
        msgElemento.innerText = msgErro;
        msgElemento.style.color = "red";
    } else {
        input.style.border = "2px solid green";
        msgElemento.innerText = "";
    }
};

// Validação em tempo real (Input)
form.addEventListener("input", (e) => {
    if (e.target.id === "nome") {
        const temNumero = numeros.some(n => e.target.value.includes(n));
        validarInterface(e.target, e.target.value.length < 3 || temNumero, "Nome inválido (mínimo 3 letras, sem números)");
    }
    if (e.target.id === "CPF") {
        const temLetra = e.target.value.split('').some(char => !numeros.includes(char));
        validarInterface(e.target, e.target.value.length !== 11 || temLetra, "CPF deve ter 11 números");
    }
});

// Evento de Submit
form.addEventListener("submit", (event) => {
    event.preventDefault();
    
    let nomeValue = document.getElementById("nome").value;
    let emailValue = document.getElementById("email").value;
    let telefoneValue = document.getElementById("telefone").value;
    let cpfValue = document.getElementById("CPF").value;
    let enderecoValue = document.getElementById("endereco").value;
    let mensagem = document.getElementById("mensagem");

    // Lógica dos vetores pedida
    const temNumeroNoNome = numeros.some(num => nomeValue.includes(num));
    const cpfContemLetras = cpfValue.split('').some(char => !numeros.includes(char));

    if (nomeValue === "" || emailValue === "" || telefoneValue === "" || cpfValue === "" || enderecoValue === "") {
        mensagem.innerText = "Erro: Todos os campos são obrigatórios!";
        mensagem.style.color = "red";
    } 
    else if (nomeValue.length < 3 || nomeValue.length > 50 || temNumeroNoNome) {
        mensagem.innerText = "Erro: Nome inválido (3-50 caracteres e sem números)!";
        mensagem.style.color = "red";
    }
    else if (!emailValue.includes("@")) {
        mensagem.innerText = "Erro: Digite um e-mail válido!";
        mensagem.style.color = "red";
    }
    else if (cpfValue.length !== 11 || cpfContemLetras) {
        mensagem.innerText = "Erro: CPF deve conter exatamente 11 números!";
        mensagem.style.color = "red";
    }
    else {
        mensagem.innerText = "Cadastro Realizado!";
        mensagem.style.color = "green";

        let card = document.createElement("div");
        card.className = "card-convidado";
        card.style.border = "1px solid #ccc";
        card.style.margin = "5px 0";
        card.style.padding = "10px";
        card.innerHTML = `<span><strong>${nomeValue}</strong> - CPF: ${cpfValue}</span>`;

        let btnRemover = document.createElement("button");
        btnRemover.innerText = "Remover";
        btnRemover.style.marginLeft = "15px";
        btnRemover.onclick = () => card.remove();

        card.appendChild(btnRemover);
        listaConvidados.appendChild(card);
        
        form.reset();
        // Limpa as bordas após sucesso
        Array.from(form.elements).forEach(el => el.style.border = "");
    }
});

// Atalho ESC para limpar
window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        form.reset();
        let msg = document.getElementById("mensagem");
        msg.innerText = "Formulário limpo!";
        msg.style.color = "orange";
        Array.from(form.elements).forEach(el => el.style.border = "");
    }
});