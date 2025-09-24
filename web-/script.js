document.addEventListener("DOMContentLoaded", () => {
    let password = '';  // Senha que o usuário vai digitar

    const passwordField = document.getElementById('passwordField');  // Campo onde a senha aparece (com asteriscos)
    const enterButton = document.getElementById('enterButton');  // Botão "Entrar"
    const clearButton = document.getElementById('clearButton');  // Botão "C" (Limpar)

    // Função para adicionar número à senha
    const addToPassword = (digit) => {
        if (password.length < 6) {
            password += digit;
            passwordField.value = '*'.repeat(password.length);  // Exibe a senha como asteriscos
        }

        // Habilita ou desabilita o botão "Entrar" baseado no comprimento da senha
        enterButton.disabled = password.length !== 6;
    };

    // Função para limpar a senha
    const clearPassword = () => {
        password = '';
        passwordField.value = '';  // Limpa o campo de senha
        enterButton.disabled = true;  // Desabilita o botão "Entrar"
    };

    // Função de login
    const handleLogin = async () => {
        if (password.length === 6) {
            // Chama a função de validação de senha
            const result = await validatePassword(password);

            if (result) {
                // Se a resposta for válida, redireciona para a página de equipamentos
                window.location.href = 'equipamentos.html';  // Redireciona para a página de equipamentos
            } else {
                // Caso a senha seja incorreta, exibe a mensagem de erro
                alert("ERRO: Senha incorreta.");
                clearPassword();  // Limpa a senha digitada
            }
        }
    };const validatePassword = async (password) => {
    const response = await fetch("http://localhost:5000/api/login", {  // URL atualizada
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ senha: password })  // Envia a senha no corpo da requisição
    });

    if (response.ok) {
        return await response.json();  // Retorna a resposta caso a requisição tenha sido bem-sucedida
    } else {
        console.error('Erro no login');
        return null;
    }
};



    // Event listeners para os botões
    document.querySelectorAll('.numberButton').forEach(button => {
        button.addEventListener('click', () => addToPassword(button.textContent));
    });

    clearButton.addEventListener('click', clearPassword);
    enterButton.addEventListener('click', handleLogin);
});
