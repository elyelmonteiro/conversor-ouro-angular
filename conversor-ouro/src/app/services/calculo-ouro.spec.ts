import { CalculoOuro } from './calculo-ouro';

describe('CalculoOuro', () => {
  let servico: CalculoOuro;

  beforeEach (() => {
    servico = new CalculoOuro();
  });
  describe('calcularTotal',()=> {
    it('2 g de 18k a R$ 600 resultam em 900', () => {
      expect(servico.calcularTotal(600,2,24)).toBe(1200);
    });
    it('2 g de 24k a R$ 600 resultan em 1200', () => {
      expect(servico.calcularTotal(600,2,24)).toBe(1200);
    });
  });

  describe('ValidarPeso', () => {
    it('aceita 1 g', () => {
      expect(servico.validarPeso(1)).toBeNull();
    });
    it('aceita 1000 g', () => {
      expect(servico.validarPeso(1000)).toBeNull();
    });
    it('recusa 0,9999 g', () => {
      expect(servico.validarPeso(0.9999)).not.toBeNull();
    });
    it('recusa 1000,0001 g', () => {
        expect(servico.validarPeso(1000.0001)).not.toBeNull();
    });
    it('recusa peso com 5 casas decimais', () => {
      expect(servico.validarPeso(1.23456)).not.toBeNull();
    });
    it('recusa valor que não é número', () => {
      expect(servico.validarPeso(NaN)).not.toBeNull();
    });
  });
});