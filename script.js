const armario = [
    "Leite Condensado",
    "Açúcar",
    "Farinha de Trigo",
    "Fermento em Pó",
    "Chocolate em Pó",
    "Margarina",
    "Ovos",
    "Essência de Baunilha",
    "Sal",
    "Cacau em Pó",
    "Leite"
];

const receita = [
    "Leite Condensado",
    "Leite",
    "Ovos",
    "Margarina",
    "Açúcar",
    "Essência de Baunilha",
    "Pistache"
];

const verificarIngredientes = (armario, receita) => 
    receita.filter(ingredientes => !armario.includes(ingredientes));    


const comprarIngredientes = (faltantes) => {
    faltantes.forEach(ingredientes => armario.push(ingredientes));
};

const usarIngredientes = (armario, receita) => {
    receita.forEach(ingrediente => {
        const index = armario.indexOf(ingrediente);
        if (index > -1) {
            armario.splice(index, 1);
        }
    })
}

const prepararReceita = () => {
    let faltantes = verificarIngredientes(armario, receita);
    if (faltantes.length > 0) {
        console.log("Ingredientes faltando:", faltantes);
        console.log("Comprando ingredientes faltantes...");
        comprarIngredientes(faltantes);
        faltantes = verificarIngredientes(armario, receita);
    };

    if (faltantes.length === 0) {
        usarIngredientes(armario, receita);
        console.log("Receita preparada com sucesso!");
    } else {
        console.log("Não foi possível preparar a receita. Ingredientes faltando:", faltantes);
    }

}

prepararReceita();
console.log("Ingredientes restantes no armário:", armario);


const btn = document.querySelector("#verificar");
const saida = document.querySelector("#saida");
const cozinhar = document.querySelector("#cozinhar");
const comprar = document.querySelector("#comprar");

const render = (mensagens) => {
    saida.innerHTML = "";
    mensagens.forEach(msg => {
        const li = document.createElement("li");
        li.textContent = msg;
        saida.appendChild(li);
    });
}

btn.addEventListener("click", () => {
    let faltantes = verificarIngredientes(armario, receita);

    if (faltantes.length > 0) {
        render(["Ingredientes faltando: " + faltantes.join(", ")]);
    } else {
        render(["Receita pronta para ser preparada!"]);
    }
});

comprar.addEventListener("click", () => {
    let faltantes = verificarIngredientes(armario, receita);
    
    if (faltantes.length === 0) {
        render(["Nenhum ingrediente faltando para comprar."]);
        return;
    }
   
    comprarIngredientes(faltantes);
    render(["Ingredientes faltantes comprados: " + faltantes.join(", ")]);
});

cozinhar.addEventListener("click", () => {
    let faltantes = verificarIngredientes(armario, receita);

    if (faltantes.length > 0) {
        render(["Não é possível preparar a receita. Ingredientes faltando: " + faltantes.join(", ")]);
        return
    };

    usarIngredientes(armario, receita);
    render(["Receita preparada com sucesso!\n\nIngredientes restantes no armário: " + armario.join(", ")]);
});