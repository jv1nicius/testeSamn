export interface IAluno {
    id: number;
    nome: string;
    matricula: number;
    cpf: string;
    email: string;
    telefone: string;
    dataNascimento: string;
    curso: {
        nome: string;
        codigo: string;
    };
    status: 'ativo' | 'trancado' | 'formado' | 'desvinculado';
    endereco: {
        rua: string;
        numero: string;
        bairro: string;
        cidade: string;
        estado: string;
        cep: string;
        complemento?: string;
    };
}