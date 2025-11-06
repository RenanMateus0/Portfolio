function validacao(){
    var name = document.getElementById("nome");
    var email = document.getElementById("email");
    var mensagem = document.getElementById("mensagem");
    if(name.value == ""){
        alert("Campo Nome está vazio");
        return false;
    }else if(email.value == ""){
        alert("Campo E-mail está vazio");
        return false;
    }else if(mensagem.value == ""){
        alert("Campo Mensagem está vazio");
        return false;
    }



    //Verificação do e-mail
    /*
        Essa é a primeira verificação.
        O email não pode ter mais de 2 @.
        O @ usado apenas para a separação do nome do endereço, com o dominio @dominio.com.
    */
    var verifInicial = 0;
    for(i = 0; i < email.value.length; i++){ //Pega a Quantidade de caracteres do email
        if(email.value.charAt(i) == "@"){ // O charAt(i) Acessa cada caractere do email, se o indice for igual a @, ele vai somar uma variavel contadora.
            verifInicial++;
            if(verifInicial >= 2){ // Caso o verifInicial for igual a 2, significa que o e-mail é inválido.
                alert("E-mail Inválido");
                return false;
            }
        }
    }

    var beginEmail= email.value.indexOf("@"); // Retorna o indíce do @ do email, a partir disso, será verificado o e-mail
    if(email.value[beginEmail] != "@"){ // Se o inicio do dominio não tiver @, email será invalido.
        alert("E-mail inválido");
        return false;
    }

    var dominioCompleto = email.value.length; // Retorna o tamanho do email
    var dominioEmail = email.value.slice(beginEmail, dominioCompleto); // o slice retorna o dominio a partir do inicio do dominio, que foi definido na linha 33, beginEmail, e o endereço completo, retornando todo o dominio.

    // Para verificar o Local part do email ".com", será necessário pegar o indice do ponto final do .com

    var endEmail = dominioEmail.indexOf("."); // retorna o indice do inicio do Local part
    var total = endEmail + dominioEmail.length; // Faz a soma do inicio do indice do incio de local part + o tamanho do dominio do email. 
    var localPart = dominioEmail.slice(endEmail, total); // Retorna todo Local part
    if(localPart != ".com"){ // Caso a variável localpart for diferente de .com, o email será invalido.
        alert("E-mail Inválido");
        return false;
    }
    alert("Mensagem Enviada com Sucesso");

    

    //Limpar os campos após o envio
    name.value = "";
    email.value = "";
    mensagem.value = "";


}