function temperatura() {
    var F = document.getElementById('temperatura').value;
    const resultado = (F - 32)*(5/9);
    alert(document.getElementById('resultado').innerHTML = resultado);
    }