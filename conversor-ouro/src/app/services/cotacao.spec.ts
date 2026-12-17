import {Cotacao, DadosCotacao} from './cotacao';

describe('Cotacao', () => {
  let servico: Cotacao;

  beforeEach(() => {
    localStorage.clear();
    servico = new Cotacao();
  });
  it('devolve a cotação simulada de R$ 600', () => {
    expect(servico.obterCotacaoSimulada().precoGrama24k).toBe(600);
  });
  it('não tem cotação salva no inicio', () => {
    expect(servico.lerSalva()).toBeNull();
  });
  it('salva e lê a cotação', () => {
    const cotacao: DadosCotacao = {
      precoGrama24k: 600,
      dataHora: new Date().toISOString(),
    };
    servico.salvar(cotacao);
    expect(servico.lerSalva()).toEqual(cotacao);
  });
  it('cotação de 23 horas atrás está válida', () => {
    const agora = new Date('2026-12-17T12:00:00Z');
    const cotacao: DadosCotacao = {
      precoGrama24k : 600,
      dataHora: new Date(agora.getTime() - 23 * 60 * 60 * 1000).toISOString(),
    };
    expect(servico.estaValida(cotacao, agora)).toBe(true);
  });
  it('cotação de 25 horas atrás não está válida', () => {
    const agora = new Date('2026-12-17T12:00:00Z');
    const cotacao: DadosCotacao = {
      precoGrama24k: 600,
      dataHora: new Date(agora.getTime() - 25 * 60 * 60 * 1000).toISOString(),
    };
    expect(servico.estaValida(cotacao, agora)). toBe(false);
  });
});