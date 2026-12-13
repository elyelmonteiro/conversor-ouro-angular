# Requisitos: Conversor de Ouro

## Objetivo
Aplicação web que converte o valor do ouro por grama em reais, com seleção de pureza (18k e 24k).

## Requisitos funcionais
- RF01: exibir o valor atual de 1 g de ouro 24k ou 18k em R$.
- RF02: permitir informar o peso em gramas e calcular o total.
- RF03: permitir escolher a pureza (24k ou 18k).
- RF04: recalcular ao mudar o peso ou a pureza.
- RF05: exibir a data e a hora da cotação.
- RF06: validar o peso informado.
- RF07: se a cotação falhar, exibir a última salva (de até 24 horas) com aviso de desatualizada.
- RF08: se falhar e não houver cotação válida, exibir mensagem de erro.

## Requisitos não funcionais
- RNF01: layout responsivo (celular e computador).
- RNF02: carregar em até 3 segundos.
- RNF03: interface em português, valores no formato R$ 1.234,56.
- RNF04: chave de API não exposta no navegador (quando houver API real).
- RNF05: cache da cotação.

## Regras de negócio
- RN01: purezas aceitas: 24k (fator 24/24) e 18k (fator 18/24 = 0,75).
- RN02: peso mínimo de 1 g e máximo de 1000 g (1 kg).
- RN03: peso com no máximo 4 casas decimais; aceita vírgula.
- RN04: valor = preço do grama 24k × fator da pureza × peso.
- RN05: arredondar apenas o resultado final, em 2 casas.
- RN06: cotação indisponível: usar a última salva e avisar o usuário.
- RN07: o valor é referência de mercado e pode diferir do praticado por joalherias.
- RN08: a cotação é atualizada ao abrir a página.
- RN09: a última cotação salva é válida por até 24 horas.
- RN10: se a cotação falhar e a última salva tiver mais de 24 horas, ou não existir, exibir mensagem de erro e não calcular.
- RN11: a pureza 18k vem selecionada por padrão.
- RN12: no arredondamento, meio centavo sobe (0,005 vira 0,01).
## Fora do escopo (versão 1)
Histórico, gráfico, login, compra e venda.

## Critérios de aceite
- Com 24k a R$ 600,00 (valor fictício), 2 g de 18k resultam em R$ 900,00.
- 0,9999 g: erro. 1 g: válido. 1000 g: válido.
- 1000,0001 g: erro. Peso com 5 casas decimais: erro.
## Critérios de aceite novos
- Cotação salva há 23 h e falha ao atualizar: exibe a salva com aviso.
- Cotação salva há 25 h e falha ao atualizar: exibe erro.
- Ao abrir a página, a pureza selecionada é 18k.