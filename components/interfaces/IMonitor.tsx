import { IAluno } from "./IAluno";

export interface IMonitor extends IAluno{
    disciplina: {
        nome: string;
        codigo: string;
    };
    disponibilidade: {
        diaSemana: string;
        horarioInicio: string;
        horarioFim: string;
    }[];
}
