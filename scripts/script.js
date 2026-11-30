const form = document.getElementById('formulario'); //criei uma variável para o formulário e selecionei-o pelo id único.

form.addEventListener('submit', function(event) { //apliquei um evento para escutar o envio do formulário.
    event.preventDefault(); //este evento é para prevenir uma ação comum de recarregar a página. Impede que o formulário seja enviado incompleto.

    const nome = document.getElementById('nome').value; // as 3 consts a seguir são variáveis para as tags nome, email e mensagem do html, elas são selecionadas pelo id único e o js capta o valor inserido nelas.
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    if (nome === '' || email === '' || mensagem === '') { //uma condicional para verificar se os campos estão preenchidos e avisar, com um alert, caso algum campo do formulário esteja vazio. Impede que o formulário seja enviado sem os dados inseridos.
        alert('Por favor, todos os campos precisam estar preechidos!');
        return;
    }

    alert('Mensagem enviada com sucesso! Obrigada, ' + nome + '.'); //um alert para avisar que o formulário foi enviado, em seguida ele é resetado.
    form.reset();
})
