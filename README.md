# Nosso Caixa

App de finanças para casais. Cada pessoa tem sua conta, os dois entram no mesmo "caixa" com um código de convite e veem tudo em tempo real: gastos, entradas, saldos do banco e do VR, contas fixas, cartões, orçamento por categoria e caixinhas de objetivos.

## Funcionalidades

- Saldo do casal com o saldo de cada um (banco + VR), atualizado sozinho a cada gasto, entrada, salário e recarga do VR
- Lançamento rápido de gasto ou entrada, com categoria sugerida pela descrição e parcelamento no cartão
- Gastos do casal divididos meio a meio ou pela renda, com acerto de contas entre os dois
- Contas fixas com aviso de vencimento e cartões com fatura, limite e parcelas
- Análise do mês: categorias, onde mais gastaram, comparação com meses anteriores e dicas
- Caixinhas com meta, prazo, quanto guardar por mês e projeção de quando chegam lá
- Orçamento por categoria, plano de guardar, regra 50/30/20 e simulador com rendimento
- Importação de extrato OFX/CSV (Itaú, Inter, Bradesco, Nubank e outros), lida no aparelho
- PWA: dá para instalar no celular pela opção "Adicionar à tela inicial"

## Como funciona por dentro

Site estático (HTML, CSS e JavaScript, sem build) hospedado no GitHub Pages. Login e banco de dados no Supabase (Postgres com Row Level Security: cada casal só enxerga os próprios dados).

## Configurar o seu próprio

1. Crie um projeto no [Supabase](https://supabase.com) e rode `schema.sql` no SQL Editor.
2. Em Authentication › Sign In / Providers › Email, desligue "Confirm email" (ou configure um SMTP próprio).
3. Coloque a URL do projeto e a chave pública (anon) em `config.js`.
4. Publique a pasta no GitHub Pages (Settings › Pages › Deploy from branch `main`, pasta `/`).
