const cidadesPorEstado = {
    'SP': ['São Paulo', 'Campinas', 'Santos', 'São José dos Campos', 'Ribeirão Preto'],
    'RJ': ['Rio de Janeiro', 'Niterói', 'Duque de Caxias', 'Nova Iguaçu', 'São Gonçalo'],
    'MG': ['Belo Horizonte', 'Uberlândia', 'Contagem', 'Juiz de Fora', 'Betim'],
    'RS': ['Porto Alegre', 'Caxias do Sul', 'Pelotas', 'Canoas', 'Santa Maria']
};


const estadoFormulario = {
    nome: { valido: false, mensagem: '' },
    email: { valido: false, mensagem: '' },
    estado: { valido: false, mensagem: '' },
    cidade: { valido: false, mensagem: '' },
    senha: { valido: false, mensagem: '', forca: '' },
    curso: { valido: false, mensagem: '' },
    termos: { valido: false, mensagem: '' }
};

//DOM 
const elementos = {
    form: document.getElementById('formCadastro'),
    resumoErros: document.getElementById('resumoErros'),
    listaErros: document.getElementById('listaErros'),
    mensagemSucesso: document.getElementById('mensagemSucesso'),
    btnEnviar: document.getElementById('btnEnviar')
};


document.addEventListener('DOMContentLoaded', function() {
    inicializarEventos();
});

//Config Eventos
function inicializarEventos() 
{
    //Contador de caracteres
    const campoNome = document.getElementById('nome');
    campoNome.addEventListener('input', manipularInputNome);
    campoNome.addEventListener('focus', () => aplicarEstiloFoco(campoNome));
    campoNome.addEventListener('blur', () => removerEstiloFoco(campoNome));
    
    //Select dependente
    const selectEstado = document.getElementById('estado');
    const selectCidade = document.getElementById('cidade');
    selectEstado.addEventListener('change', manipularMudancaEstado);
    selectCidade.addEventListener('change', () => validarCampo('cidade', selectCidade.value));
    
    //Campo com foco e blur
    const campoEmail = document.getElementById('email');
    campoEmail.addEventListener('focus', () => aplicarEstiloFoco(campoEmail));
    campoEmail.addEventListener('blur', () => {
        removerEstiloFoco(campoEmail);
        validarEmail(campoEmail.value);
    });
    
    //Força da senha
    const campoSenha = document.getElementById('senha');
    campoSenha.addEventListener('input', manipularInputSenha);
    campoSenha.addEventListener('focus', () => aplicarEstiloFoco(campoSenha));
    campoSenha.addEventListener('blur', () => removerEstiloFoco(campoSenha));
    
    
    document.getElementById('curso').addEventListener('change', function() {
        validarCampo('curso', this.value);
    });
    
    document.getElementById('termos').addEventListener('change', function() {
        validarCampo('termos', this.checked);
    });
    
    elementos.form.addEventListener('submit', manipularEnvioFormulario);
}

//cont caracteres 
function manipularInputNome(event) {
    const valor = event.target.value;
    const contador = document.getElementById('contadorNome');
    const espelho = document.getElementById('espelhoNome');
    const maxCaracteres = 50;
    
    //Att cont
    contador.textContent = `${valor.length}/${maxCaracteres}`;
    
    //Espelho
    espelho.textContent = valor || 'Digite seu nome acima...';
    
    // Validar e aplicar estilos
    if (valor.length > maxCaracteres) {
        event.target.classList.add('campo-invalido');
        contador.classList.add('excedido');
        estadoFormulario.nome.valido = false;
        estadoFormulario.nome.mensagem = `Limite de ${maxCaracteres} caracteres excedido`;
    } else {
        event.target.classList.remove('campo-invalido');
        contador.classList.remove('excedido');
        validarCampo('nome', valor);
    }
    
    atualizarEstadoFormulario();
}

//Select dependente
function manipularMudancaEstado(event) {
    const estadoSelecionado = event.target.value;
    const selectCidade = document.getElementById('cidade');
    
    //Limpar select cidade
    selectCidade.innerHTML = '';
    
    if (estadoSelecionado) 
    {
        //Habilitar cidades
        selectCidade.disabled = false;
        selectCidade.innerHTML = '<option value="">Selecione uma cidade</option>';
        
        cidadesPorEstado[estadoSelecionado].forEach(cidade => {
            const option = document.createElement('option');
            option.value = cidade;
            option.textContent = cidade;
            selectCidade.appendChild(option);
        });
        
        validarCampo('estado', estadoSelecionado);
    } 
    
    else 
    {
        // Desabilitar e resetar
        selectCidade.disabled = true;
        selectCidade.innerHTML = '<option value="">Primeiro selecione um estado</option>';
        estadoFormulario.estado.valido = false;
        estadoFormulario.cidade.valido = false;
    }
    
    estadoFormulario.cidade.valido = false;
    atualizarEstadoFormulario();
}

//Validar email
function validarEmail(email) {
    const mensagemElemento = document.getElementById('mensagemEmail');
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) 
    {
        mostrarMensagem(mensagemElemento, 'Por favor, insira seu e-mail', 'erro');
        estadoFormulario.email.valido = false;
    } 
    
    else if (!regexEmail.test(email)) 
    {
        mostrarMensagem(mensagemElemento, 'Por favor, insira um e-mail válido', 'erro');
        estadoFormulario.email.valido = false;
    } 
    
    else 
    {
        mostrarMensagem(mensagemElemento, 'E-mail válido', 'sucesso');
        estadoFormulario.email.valido = true;
    }
    
    atualizarEstadoFormulario();
}

//Forca senha
function manipularInputSenha(event) 
{
    const senha = event.target.value;
    const indicadorForca = document.getElementById('indicadorForca');
    const textoForca = document.getElementById('textoForca');
    const mensagemSenha = document.getElementById('mensagemSenha');
    
    const forca = calcularForcaSenha(senha);
    
    //Visual forca senha
    indicadorForca.className = 'forca-senha-interna';
    if (senha) 
    {
        indicadorForca.classList.add(forca.nivel);
        textoForca.textContent = forca.texto;
        textoForca.style.color = forca.cor;
    } 

    else 
    {
        textoForca.textContent = '';
    }
    
    // Validar senha
    if (!senha) 
    {
        mostrarMensagem(mensagemSenha, 'Por favor, crie uma senha', 'erro');
        estadoFormulario.senha.valido = false;
    } 
    
    else if (senha.length < 6) 
    {
        mostrarMensagem(mensagemSenha, 'A senha deve ter pelo menos 6 caracteres', 'erro');
        estadoFormulario.senha.valido = false;
    } 
    
    else 
    {
        mostrarMensagem(mensagemSenha, 'Senha válida', 'sucesso');
        estadoFormulario.senha.valido = true;
    }
    
    estadoFormulario.senha.forca = forca.nivel;
    atualizarEstadoFormulario();
}

function calcularForcaSenha(senha) {
    let pontos = 0;
    
    if (senha.length >= 8) pontos++;
    if (/[A-Z]/.test(senha)) pontos++;
    if (/[a-z]/.test(senha)) pontos++;
    if (/[0-9]/.test(senha)) pontos++;
    if (/[^A-Za-z0-9]/.test(senha)) pontos++;
    
    if (senha.length === 0) return { nivel: '', texto: '', cor: '' };
    if (pontos < 3) return { nivel: 'fraca', texto: 'Senha fraca', cor: 'var(--cor-erro)' };
    if (pontos < 5) return { nivel: 'media', texto: 'Senha média', cor: 'var(--cor-aviso)' };
    return { nivel: 'forte', texto: 'Senha forte', cor: 'var(--cor-sucesso)' };
}

//Validar campos
function validarCampo(campo, valor) {
    const mensagemElemento = document.getElementById(`mensagem${capitalize(campo)}`);
    
    switch (campo) 
    {
        case 'nome':
            if (!valor || valor.length < 3) {
                mostrarMensagem(mensagemElemento, 'Nome deve ter pelo menos 3 caracteres', 'erro');
                estadoFormulario.nome.valido = false;
            } 
            
            else 
            {
                mostrarMensagem(mensagemElemento, 'Nome válido', 'sucesso');
                estadoFormulario.nome.valido = true;
            }
            break;
            
        case 'estado':
            if (!valor) 
            {
                estadoFormulario.estado.valido = false;
            } 
            
            else 
            {
                estadoFormulario.estado.valido = true;
            }
            break;
            
        case 'cidade':
            if (!valor) 
            {
                estadoFormulario.cidade.valido = false;
            } 
            
            else 
            {
                estadoFormulario.cidade.valido = true;
            }
            break;
            
        case 'curso':
            if (!valor) 
            {
                mostrarMensagem(mensagemElemento, 'Por favor, selecione um curso', 'erro');
                estadoFormulario.curso.valido = false;
            } 
            
            else 
            {
                mostrarMensagem(mensagemElemento, 'Curso selecionado', 'sucesso');
                estadoFormulario.curso.valido = true;
            }
            break;
            
        case 'termos':
            if (!valor) 
            {
                mostrarMensagem(mensagemElemento, 'Você deve aceitar os termos', 'erro');
                estadoFormulario.termos.valido = false;
            } 
            
            else 
            {
                mostrarMensagem(mensagemElemento, 'Termos aceitos', 'sucesso');
                estadoFormulario.termos.valido = true;
            }
            break;
    }
    
    atualizarEstadoFormulario();
}


function atualizarEstadoFormulario() 
{
os
    const todosValidos = Object.values(estadoFormulario).every(campo => campo.valido);
    
    elementos.btnEnviar.disabled = !todosValidos;
    
    atualizarResumoErros();
}

function atualizarResumoErros() 
{
    const erros = [];
    
    for (const [campo, estado] of Object.entries(estadoFormulario)) 
    {
        if (!estado.valido && estado.mensagem) {
            erros.push(estado.mensagem);
        }
    }
    
    //Atualizar DOM
    elementos.listaErros.innerHTML = '';
    
    if (erros.length > 0) 
    {
        elementos.resumoErros.classList.remove('oculto');
        erros.forEach(erro => {
            const li = document.createElement('li');
            li.textContent = erro;
            elementos.listaErros.appendChild(li);
        });
    } 
    
    else 
    {
        elementos.resumoErros.classList.add('oculto');
    }
}

//Envio
function manipularEnvioFormulario(event) 
{
    event.preventDefault();
    
    //Verificação final
    if (!elementos.btnEnviar.disabled) 
    {
        elementos.mensagemSucesso.classList.add('mostrar');
                
        resetarFormularioCompleto();
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        setTimeout(() => {
            elementos.mensagemSucesso.classList.remove('mostrar');
        }, 5000);
    }
}

function resetarFormularioCompleto() 
{
    elementos.form.reset();
    
    //Reset estado
    for (const campo in estadoFormulario) {
        estadoFormulario[campo].valido = false;
        estadoFormulario[campo].mensagem = '';
    }
    
    resetarMensagensVisuais();
    
    document.getElementById('espelhoNome').textContent = '';
    document.getElementById('contadorNome').textContent = '0/50';
    document.getElementById('contadorNome').classList.remove('excedido');
    document.getElementById('indicadorForca').className = 'forca-senha-interna';
    document.getElementById('textoForca').textContent = '';
    
    document.getElementById('cidade').disabled = true;
    document.getElementById('cidade').innerHTML = '<option value="">Primeiro selecione um estado</option>';
    
    const campos = document.querySelectorAll('input, select');
    campos.forEach(campo => {
        campo.classList.remove('campo-invalido', 'campo-valido', 'campo-focado');
    });
    
    elementos.btnEnviar.disabled = true;
    
    elementos.resumoErros.classList.add('oculto');
}

function resetarMensagensVisuais() {
    const mensagens = [
        'mensagemNome', 'mensagemEmail', 'mensagemSenha', 
        'mensagemCurso', 'mensagemTermos'
    ];
    
    mensagens.forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) 
        {
            elemento.textContent = '';
            elemento.className = 'mensagem';
            
            if (id === 'mensagemNome') 
            {
                elemento.innerHTML = `
                    <svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="16" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    Mínimo de 3 caracteres
                `;
                elemento.classList.add('mensagem-info');
            }
        }
    });
}

//Outras funcoes
function aplicarEstiloFoco(elemento) {
    elemento.classList.add('campo-focado');
}

function removerEstiloFoco(elemento) {
    elemento.classList.remove('campo-focado');
}

function mostrarMensagem(elemento, texto, tipo) {
    elemento.textContent = texto;
    elemento.className = 'mensagem';
    
    if (tipo === 'sucesso') 
    {
        elemento.classList.add('mensagem-sucesso');
    } 
    
    else if (tipo === 'erro') 
    {
        elemento.classList.add('mensagem-erro');
    } 

    else 
    {
        elemento.classList.add('mensagem-info');
    }
}

function capitalize(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}