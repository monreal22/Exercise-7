function palindrome(number) {
    const original = number; // Guardamos el número original para compararlo al final
    let numreversa = 0; // Esta variable guardará el número invertido

    // Mientras el número sea mayor que 0, seguimos invirtiéndolo
    while (number > 0) {
        const lastD = number % 10; // Obtenemos el último dígito del número
        numreversa = numreversa * 10; // Hacemos espacio para agregar el dígito
        numreversa = numreversa + lastD; // Añadimos el último dígito al número invertido
        number = number - lastD; // Restamos el último dígito al número original
        number = number / 10; //dividimos entre 10 para eliminar el ultimo digito 
    }

    // Si el número original es igual al número invertido, es un palindromo
    if (original === numreversa) {
        console.log(true); // Si es palíndromo, imprimimos true
    } else {
        console.log(false); // Si no es palíndromo, imprimimos false
    }
}

palindrome(123); // Imprime false porque 123 no es un palíndromo
palindrome(121); // Imprime true porque 121 es un palíndromo