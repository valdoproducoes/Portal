// Configuração da URL base do seu futuro Backend
const API_BASE_URL = 'http://localhost:3000/api/v1'; 
// OBS: Você mudará 'localhost:3000' para a URL do seu servidor Node.js (Ex: https://api.motovaldo.com.br)

/**
 * Função genérica para realizar requisições ao Backend
 * @param {string} endpoint - O caminho da API (ex: '/condutores')
 * @param {string} method - O método HTTP (GET, POST, PUT, DELETE)
 * @param {object} data - Dados a serem enviados no corpo da requisição
 */
async function apiFetch(endpoint, method = 'GET', data = null) {
    const url = `${API_BASE_URL}${endpoint}`;
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
            // Adicione aqui token de autenticação se necessário (Ex: 'Authorization': `Bearer ${token}`)
        },
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            // Lança um erro se a resposta não for 200-299
            const errorData = await response.json();
            throw new Error(errorData.message || `Erro na requisição: ${response.status}`);
        }
        return response.json();
    } catch (error) {
        console.error('Erro na API:', error.message);
        // Exemplo de erro amigável caso o backend não esteja rodando
        if (error.message.includes('Failed to fetch')) {
             throw new Error("Não foi possível conectar ao servidor Moto Valdo. Verifique se o Backend está online.");
        }
        throw error;
    }
}

// *************** FUNÇÕES CRUD PARA CONDUTORES ***************

export async function salvarCondutor(condutorData) {
    // Endpoint do Backend para cadastro de condutores
    return apiFetch('/condutores', 'POST', condutorData);
}

export async function buscarCondutores() {
    // Endpoint do Backend para listar condutores
    return apiFetch('/condutores', 'GET');
}

// *************** FUNÇÕES CRUD PARA PASSAGEIROS ***************

export async function salvarPassageiro(passageiroData) {
    // Endpoint do Backend para cadastro de passageiros
    return apiFetch('/passageiros', 'POST', passageiroData);
}

// *************** FUNÇÃO PARA REGISTROS DE CHAMADAS ***************
// OBS: Esta função exigirá integração com um serviço de telefonia (ex: Twilio, PABX VoIP) no seu Backend.

export async function buscarRegistrosDeChamadas(dataInicial, dataFinal) {
    return apiFetch(`/chamadas?start=${dataInicial}&end=${dataFinal}`, 'GET');
}

// *************** FUNÇÕES PARA RELATÓRIOS (PLANILHAS) ***************

export async function buscarRelatorioFinanceiro(periodo, ano) {
    // O backend seria responsável por processar e retornar os dados agregados
    return apiFetch(`/relatorios/financeiro?periodo=${periodo}&ano=${ano}`, 'GET');
}