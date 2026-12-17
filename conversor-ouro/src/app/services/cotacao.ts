import { Service } from '@angular/core';

export interface DadosCotacao {
    precoGrama24k: number;
    dataHora: string;
}

@Service()
export class Cotacao{
    readonly CHAVE = 'ultimaCotacao';
    readonly VALIDADE_HORAS = 24;

    obterCotacaoSimulada(): DadosCotacao {
        return {precoGrama24k: 600, dataHora: new Date().toISOString() };
    }
    salvar(cotacao: DadosCotacao): void {
        localStorage.setItem(this.CHAVE, JSON.stringify(cotacao));
    }
    lerSalva(): DadosCotacao | null {
        const texto = localStorage.getItem(this.CHAVE);
        if (texto == null) {
            return null; 
        }
        return JSON.parse(texto);
    }
    estaValida(cotacao: DadosCotacao, agora: Date = new Date()): boolean {
        const passado = agora.getTime() - new Date(cotacao.dataHora).getTime();
        const horas = passado / (1000* 60 * 60);
        return horas <= this.VALIDADE_HORAS;
    }
}