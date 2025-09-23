const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log("\nCALCULADORA");
    console.log("1. Sumar");
    console.log("2. Restar");
    console.log("3. Multiplicar");
    console.log("4. Dividir");
    console.log("5. Salir");

    rl.question("Elige una opcion: ", function(opcion) {
        if (opcion == "5") {
            console.log("Adios!");
            rl.close();
            return;
        }

        rl.question("Primer numero: ", function(a) {
            rl.question("Segundo numero: ", function(b) {
                var num1 = parseFloat(a);
                var num2 = parseFloat(b);
                var resultado;

                if (opcion == "1") {
                    resultado = num1 + num2;
                    console.log("Resultado: " + resultado);
                }
                else if (opcion == "2") {
                    resultado = num1 - num2;
                    console.log("Resultado: " + resultado);
                }
                else if (opcion == "3") {
                    resultado = num1 * num2;
                    console.log("Resultado: " + resultado);
                }
                else if (opcion == "4") {
                    if (num2 != 0) {
                        resultado = num1 / num2;
                        console.log("Resultado: " + resultado);
                    } else {
                        console.log("Error: no se puede dividir por cero");
                    }
                }
                else {
                    console.log("Opcion no valida");
                }
                
                mostrarMenu();
            });
        });
    });
}

mostrarMenu();