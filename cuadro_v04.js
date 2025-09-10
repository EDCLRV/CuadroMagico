function backtracking(tablero, usado, posicion, n, soluciones) {
    numRecursiones++;

    // if(posicion>=8) return;

    let fila = Math.floor(posicion / n);
    let col = posicion % n;

    // Comprobación por avance de posición para columnas, filas y diagonales completas
    // Si la fila actual es diferente de la primera
    if (fila > 0) {
      // Si columna es la primera entonces ya hay una fila llena, verificar la fila anterior. Esto verifica todas las filas del cuadro
      if (col == 0) {
        let sumaFila = 0;
        for (let j = 0; j < n; j++) {
          sumaFila += tablero[fila-1][j];
        }
        if (sumaFila !== sumaObjetivo) return; // detener búsqueda y regresar

        // Si la fila es mayor al lado del cuadrado, verifica la última columna y la diagonal principal
        if (fila == n ) {
          let sumaCol = 0;
          let sumaDiag1 = 0;
          for (let i = 0; i < n; i++) {  // verificar última columna y diagonal principal
            sumaCol += tablero[i][n - 1];
            sumaDiag1 += tablero[i][i];
          }
          if (sumaCol !== sumaObjetivo) return; // detener búsqueda y regresar
          if (sumaDiag1 !== sumaObjetivo) return; // detener búsqueda y regresar
          // Se pasaron todas las verificaciones de cuadro mágico y se agrega a soluciones
          const solucion = tablero.map(fila => fila.slice());  // Hacer una copia para guardar la solución
          soluciones.push(solucion);

          // retorna la función de backtrack con cuadro completo
          return; // detener búsqueda y regresar
        }
      
      // La columna no es el la primera, pero si la fila es la última a llenar
      } else if (fila == n-1 ) { 
        // verificar columna anterior que debe estar llena
        let sumaCol = 0;
        for (let i = 0; i < n; i++) {
          sumaCol += tablero[i][col-1];
        }
        if (sumaCol !== sumaObjetivo) return; // detener búsqueda y regresar
        // Si columna es la segunda, verifica la diagonal secundaria
        if(col == 1){
          let sumaDiag2 = 0;
          for (let i = 0; i < n; i++) {
            sumaDiag2 += tablero[i][n - 1 - i];
          }
          if (sumaDiag2 !== sumaObjetivo) return; // detener búsqueda y regresar
        }
      }
    }

    // Verificar fila parcial actual
    if(col > 1){
      let sumaFila = 0;
      for (let j = 0; j < col; j++) {
        sumaFila += tablero[fila][j];
      }
      if (sumaFila >= sumaObjetivo ) return; // detener búsqueda y regresar
    }

    for (let num = 1; num <= n * n; num++) {
      if (usado[num]==false) {
          tablero[fila][col] = num;
          usado[num] = true;
          // imprimirTablero(tablero);
          
          backtracking(tablero, usado, posicion + 1, n, soluciones);

          tablero[fila][col] = 0;
          usado[num] = false;
      }
    }
}

function imprimirTablero(tablero) {
    tablero.forEach(fila => consolaEscribe(fila.join(' ')));
    consolaEscribe('---------------------');
}

function generarCuadrosMagicos(n) {
    const tablero = Array.from({ length: n }, () => Array.from({ length: n }, () => Array(n).fill(0)));
    const usado = Array(n * n + 1).fill(false); // Para números del 1 a n*n
    const soluciones = [];
    const usados = Array.from({ length: n }, () => Array.from({ length: n }, () => Array(n).fill(0)));

    sumaObjetivo = (n * (n * n + 1)) / 2;
    backtracking(tablero, usado, 0, n, soluciones);
    return soluciones;
}


function consolaEscribe(cadena){
  // console.log(cadena+nl);
  consola.append(cadena+nl);
}

function buscarCuadros(){
  // Ejecutar y mostrar todas las soluciones para nxn
  const ladoN = document.getElementById("cuadros").value;
  consola = document.getElementById("resultados");
  consola.innerHTML = '';
  numRecursiones = 0;
  
  const tiempoInicial = performance.now();
  const cuadradosMagicos = generarCuadrosMagicos(ladoN);
  consolaEscribe(`Se encontraron ${cuadradosMagicos.length} soluciones de cuadrados mágicos ${ladoN}x${ladoN}:`);
  consolaEscribe(`Se llamó ${numRecursiones} veces a la función de backtrack`);
  const tiempoEjecucion = performance.now() - tiempoInicial;
  consolaEscribe(`Tiempo de ejecución: ${tiempoEjecucion} ms`);

  cuadradosMagicos.forEach((solucion, i) => {
      consolaEscribe(`Solución #${i + 1}:`);
      imprimirTablero(solucion);
  });
}

const nl = '\n';
var consola = null;
var sumaObjetivo = null;
var numRecursiones = null;
