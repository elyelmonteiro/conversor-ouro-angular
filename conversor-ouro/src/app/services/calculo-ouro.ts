import { Service } from '@angular/core';
export type Pureza = 18 | 24;

@Service()
export class CalculoOuro {
    readonly PESO_MINIMO = 1;
    readonly PESO_MAXIMO = 1000;
    readonly MAX_CASAS_DECIMAIS = 4;

    calcularTotal(precoGrama24k: number, peso: number , pureza: Pureza):number {
        const fator = pureza / 24;
        const total = precoGrama24k * fator * peso;
        return Math.round(total * 100)/100;
    }

    validarPeso(peso: number): string | null{
        //retorna null se o peso for válido
        if(Number.isNaN(peso)){
            return 'Informe um peso válido.';
        }
        //ou uma mensagem de erro(RN02 E RN03)
        if(peso < this.PESO_MINIMO || peso > this.PESO_MAXIMO){
            return 'Peso não suportado.'
        }
        const casas = peso.toString().split('.')[1]?.length ?? 0;
            if(casas > this.MAX_CASAS_DECIMAIS ) {
                return '0 peso pode ter no  máximo 4 casas decimais.';
            }
        return null;
    }
}
