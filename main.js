const validacion = /^[0-9]+[+\-*/][0-9]+|[0-9]+[+\-*/]\([0-9]+[+\-*/][0-9]+\)|\([0-9]+[+\-*/][0-9]+\)[+\-*/][0-9]+|\([0-9]+[+\-*/][0-9]+\)[+\-*/]\([0-9]+[+\-*/][0-9]+\)$/;


let btn1 = document.getElementById("btn_generar");
let arbol = document.getElementById("contenido_arbol");
let dibujo = "";

const estilos = {
    color: '#fff',
    outline: false,
    endPlugOutline: false,
    endPlugSize: 1,
    startPlug: 'behind',
    endPlug: 'behind'
};

// Crear nodo hoja (números)
const nodo = (valor, id) => `
    <div class='col-2 align-self-end'>
        <span id="${id}" class='btn btn-success rounded-circle'>${valor}</span>
    </div>`;

// Crear nodo operador (+, -, *, /)
const nodo2 = (valor, id) => `
    <div class='col-2'>
        <span id="${id}" class='btn btn-primary rounded-circle'>${valor}</span>
    </div>`;

// Generar estructura del árbol
const generar_arbol = (expresion, id) => {
    let hojas = expresion.split(/[+\-*/]/);
    let operador = expresion.replace(/[0-9]+/g, "");

    dibujo = `<div class="row justify-content-around" style="height: 100px;">`;
    if (hojas[0]) dibujo += nodo(hojas[0], "a" + id);
    dibujo += nodo2(operador, "o" + id);
    if (hojas[1]) dibujo += nodo(hojas[1], "b" + id);
    dibujo += `</div>`;

    arbol.innerHTML += `<div class="col">${dibujo}</div>`;
};

// Conectar nodos con LeaderLine
const conectar = (expresion, id) => {
    let hojas = expresion.split(/[+\-*/]/);

    // Conectar las hojas a los nodos
    ['a', 'b'].forEach((hoja, index) => {
        // Si la hoja existe, conectar con el operador
        if (hojas[index]) {
            new LeaderLine(
                document.getElementById("o" + id),
                document.getElementById(hoja + id),
                estilos
            ); 
           
          
        } else {
            // Si la hoja no existe, conectar con el nodo del operador anterior
            new LeaderLine(
                document.getElementById("o" + id),
                document.getElementById(hoja + (id - 1)),
                estilos

            );
        }
    });
    }


// Determinar operaciones dentro de paréntesis
const determinar_operaciones = (expresion) => {
    let op = expresion.split(/\)+|\(+/g);
    return op.filter((operacion) => operacion.trim() !== "");
};

// Evento principal
btn1.addEventListener("click", () => {
    arbol.innerHTML = "";
    let cont = 0;
    let expresion = document.getElementById("expresion").value;

    if (validacion.test(expresion)) {
    if (/^([0-9]+[+\-*/][0-9]+|[0-9]+[+\-*/]\([0-9]+[+\-*/][0-9]+\)|\([0-9]+[+\-*/][0-9]+\)[+\-*/][0-9]+|\([0-9]+[+\-*/][0-9]+\)[+\-*/]\([0-9]+[+\-*/][0-9]+\))$/.test(expresion)) {
  
}
        if (/\(/.test(expresion)) {   
            let operaciones = determinar_operaciones(expresion);

            operaciones.forEach((op) => {
                generar_arbol(op, cont);
                cont++;
            });

            cont = 0;
            operaciones.forEach((op) => {
                if (/^[0-9]+[+\-*/]{1}[0-9]+$/.test(op)) {
                    conectar(op, cont);
                    cont++;
                }
            });

            if (cont > 2) {
                new LeaderLine(
                    document.getElementById("o0"),
                    document.getElementById("o1"),
                    estilos
                );
                new LeaderLine(
                    document.getElementById("o1"),
                    document.getElementById("o2"),
                    estilos
                );
            }

        } else {
            generar_arbol(expresion, 0);
        }
    } else {
        alert ("Expresion matematica no valida!!");
    }
    
  } 
);
