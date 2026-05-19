# Documento Tecnico Inicial: Precificador Marketplace

## 1. Visao Geral Do Produto

O Precificador Marketplace e um sistema web SaaS para vendedores que precisam calcular precos de venda, custos, taxas e margem de contribuicao de produtos vendidos em marketplaces.

O foco principal do produto e permitir que o usuario responda rapidamente:

- Qual preco devo vender?
- Quanto vou pagar de taxas?
- Quanto sobra de margem em R$?
- Qual e minha margem percentual?
- Esse produto vale a pena vender nesse marketplace?

A interface deve lembrar um mini ERP moderno: objetiva, tabular, responsiva, rapida e com foco em dados operacionais.

Stack inicial:

- React.js
- TypeScript
- Tailwind CSS

## 2. Publico-Alvo

- Pequenos e medios vendedores de marketplaces.
- Operadores de e-commerce.
- Sellers de Mercado Livre, Shopee, Amazon, Magalu, entre outros.
- Equipes comerciais que precisam simular precos rapidamente.
- Lojistas que ainda usam planilhas para precificacao.

Perfil do usuario:

- Quer rapidez.
- Nao quer formulas complexas visiveis.
- Precisa enxergar margem, custo e lucro de forma clara.
- Pode nao ter conhecimento financeiro avancado.

## 3. Problema Resolvido

Vendedores de marketplace frequentemente precificam produtos usando planilhas manuais ou calculos incompletos, ignorando taxas, impostos, frete, comissoes e custos variaveis.

Isso gera problemas como:

- Venda com margem negativa.
- Dificuldade para comparar marketplaces.
- Falta de clareza sobre lucro real.
- Tempo perdido com planilhas.
- Erros em calculos de comissao e frete.
- Falta de historico dos produtos precificados.

## 4. Proposta De Valor

O Precificador Marketplace entrega uma visao rapida e confiavel da margem de contribuicao de cada produto.

Valor principal:

> Calcular o preco ideal e visualizar imediatamente quanto sobra em reais e percentual apos custos, taxas, impostos e frete.

Diferenciais:

- Margem de contribuicao como metrica central.
- Simulacao rapida sem complexidade.
- Configuracao de taxas por marketplace.
- Produtos salvos para consulta posterior.
- Dashboard simples para tomada de decisao.
- Interface leve, parecida com ERP, mas mais visual e moderna.

## 5. Funcionalidades Do MVP

### Essenciais

- Precificador rapido de produto.
- Cadastro simples de produtos precificados.
- Lista de produtos/anuncios salvos.
- Calculo de margem de contribuicao em R$ e %.
- Calculo de custo do produto, taxas, impostos, frete e lucro estimado.
- Configuracao de taxas por marketplace.
- Dashboard simples com indicadores.
- Filtros por marketplace, status e margem.
- Edicao e exclusao de produtos salvos.
- Indicacao visual de margem saudavel, baixa ou negativa.

### Fora Do MVP Inicial

- Integracao automatica com APIs dos marketplaces.
- Importacao de anuncios via planilha.
- Gestao de estoque.
- Emissao fiscal.
- Controle financeiro completo.
- Multiusuario com permissoes avancadas.

## 6. Fluxo Principal Do Usuario

1. Usuario acessa o dashboard.
2. Clica em "Novo calculo" ou usa o precificador rapido.
3. Informa:
   - Marketplace
   - Nome do produto
   - SKU
   - Custo do produto
   - Preço Final do Produto ou margem desejada
   - Frete
   - Imposto
   - Taxas adicionais
4. Sistema calcula automaticamente:
   - Taxa do marketplace
   - Custo total variavel
   - Margem de contribuicao em R$
   - Margem de contribuicao em %
   - Lucro estimado
5. Usuario avalia se a margem esta boa.
6. Usuario salva o produto.
7. Produto aparece na tabela de produtos precificados.
8. Dashboard atualiza os indicadores.

## 7. Telas Necessarias

### 1. Dashboard

Objetivo: visao rapida da operacao.

Elementos:

- Total de produtos precificados.
- Margem media em %.
- Margem total estimada em R$.
- Produtos com margem negativa.
- Produtos com margem baixa.
- Ranking dos melhores produtos por margem.
- Grafico simples de distribuicao por marketplace.

### 2. Precificador Rapido

Tela principal do MVP.

Campos:

- Marketplace
- Nome do produto
- SKU
- Custo do produto
- Preço Final do Produto
- Comissao marketplace
- Taxa fixa
- Imposto %
- Frete
- Embalagem
- Outros custos
- Margem desejada opcional

Resultado destacado:

- Margem de contribuicao em R$
- Margem de contribuicao em %
- Preco sugerido
- Status da margem

### 3. Produtos Precificados

Tabela ou listagem de produtos salvos.

Colunas sugeridas:

- Produto
- SKU
- Marketplace
- Preço Final do Produto
- Custo total
- Margem R$
- Margem %
- Status
- Atualizado em
- Acoes

### 4. Configuracoes De Marketplace

Permite cadastrar regras padrao por marketplace.

Campos:

- Nome do marketplace
- Comissao padrao %
- Taxa fixa
- Imposto padrao %
- Custo medio de frete
- Taxa financeira
- Observacoes

### 5. Detalhe Do Produto

Mostra o calculo completo de um produto.

Secoes:

- Dados basicos
- Custos
- Taxas
- Resultado financeiro
- Historico de alteracoes futuro

### 6. Configuracoes Gerais

Campos futuros:

- Regime tributario
- Margem minima desejada
- Moeda
- Casas decimais
- Preferencias visuais

## 8. Componentes React Sugeridos

Crie ou prepare a estrutura para os seguintes componentes:

- AppLayout
- Sidebar
- Topbar
- PageHeader
- DashboardCard
- MetricCard
- MarginBadge
- MarketplaceBadge
- QuickPricerForm
- PricingResultPanel
- CostBreakdown
- ProductTable
- ProductTableRow
- ProductFilters
- MarketplaceSettingsForm
- MarketplaceSettingsTable
- ProductDetailDrawer
- ConfirmDialog
- EmptyState
- FormInputMoney
- FormInputPercent
- SelectMarketplace
- StatusBadge

Componentes principais:

### QuickPricerForm

Responsavel pelos campos de entrada do calculo.

### PricingResultPanel

Painel lateral ou inferior com o resultado principal.

Deve destacar:

- Margem R$
- Margem %
- Lucro estimado
- Status da margem

### CostBreakdown

Lista os componentes do custo:

- Produto
- Comissao
- Taxa fixa
- Imposto
- Frete
- Embalagem
- Outros

### MarginBadge

Exibe a saude da margem:

- Boa
- Atencao
- Baixa
- Negativa

### ProductTable

Tabela responsiva com produtos salvos.

Em telas pequenas, pode virar cards compactos.

## 9. Formulas De Precificacao

### Preço Final do Produto

```ts
precoQueVouVender = precoVenda;
```

### Taxa Percentual Do Marketplace

```ts
taxaMarketplace = precoVenda * (comissaoMarketplacePercentual / 100);
```

### Impostos

```ts
valorImposto = precoVenda * (impostoPercentual / 100);
```

### Custo Total Variavel

```ts
custoTotalVariavel =
  custoProduto +
  taxaMarketplace +
  taxaFixaMarketplace +
  valorImposto +
  custoFrete +
  custoEmbalagem +
  outrosCustos;
```

### Margem De Contribuicao Em R$

```ts
margemContribuicaoValor = precoVenda - custoTotalVariavel;
```

### Margem De Contribuicao Em %

```ts
margemContribuicaoPercentual =
  (margemContribuicaoValor / precoVenda) * 100;
```

### Lucro Estimado

No MVP, pode ser igual a margem de contribuicao, caso despesas fixas nao sejam consideradas.

```ts
lucroEstimado = margemContribuicaoValor;
```

Se houver despesa fixa alocada:

```ts
lucroEstimado = margemContribuicaoValor - despesaFixaAlocada;
```

### Preco Sugerido Pela Margem Desejada

```ts
precoSugerido =
  custosFixosVariaveis /
  (1 - taxasPercentuaisTotais - margemDesejadaPercentual);
```

Onde:

```ts
custosFixosVariaveis =
  custoProduto +
  taxaFixaMarketplace +
  custoFrete +
  custoEmbalagem +
  outrosCustos;
```

```ts
taxasPercentuaisTotais =
  comissaoMarketplacePercentual +
  impostoPercentual +
  taxaFinanceiraPercentual;
```

Todos os percentuais devem ser convertidos para decimal.

Exemplo:

```ts
20% = 0.20;
```

## 10. Modelo Inicial De Dados Em TypeScript

```ts
export type MarketplaceType =
  | 'mercado_livre'
  | 'shopee'
  | 'amazon'
  | 'magalu'
  | 'other';

export type MarginStatus =
  | 'healthy'
  | 'attention'
  | 'low'
  | 'negative';

export type PricingMode =
  | 'manual_sale_price'
  | 'desired_margin';

export interface MarketplaceFeeConfig {
  id: string;
  marketplace: MarketplaceType;
  name: string;
  commissionPercent: number;
  fixedFee: number;
  taxPercent: number;
  financialFeePercent?: number;
  defaultShippingCost?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductPricingInput {
  marketplace: MarketplaceType;
  productName: string;
  sku?: string;
  costPrice: number;
  salePrice: number;
  shippingCost: number;
  packagingCost: number;
  otherCosts: number;
  commissionPercent: number;
  fixedMarketplaceFee: number;
  taxPercent: number;
  financialFeePercent?: number;
  desiredMarginPercent?: number;
}

export interface ProductPricingResult {
  grossRevenue: number;
  effectiveSalePrice: number;
  pricingMode: PricingMode;
  productCost: number;
  marketplaceCommissionValue: number;
  fixedMarketplaceFee: number;
  taxValue: number;
  financialFeeValue: number;
  shippingCost: number;
  packagingCost: number;
  otherCosts: number;
  totalVariableCost: number;
  contributionMarginValue: number;
  contributionMarginPercent: number;
  estimatedProfit: number;
  suggestedPrice?: number;
  status: MarginStatus;
  warnings?: string[];
}

export interface PricedProduct {
  id: string;
  marketplace: MarketplaceType;
  productName: string;
  sku?: string;
  input: ProductPricingInput;
  result: ProductPricingResult;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
```

## 11. Estrutura De Pastas Recomendada

Crie a estrutura abaixo, adaptando apenas se o projeto ja tiver uma arquitetura existente:

```txt
src/
  app/
    App.tsx
    routes.tsx

  components/
    layout/
      AppLayout.tsx
      Sidebar.tsx
      Topbar.tsx
      PageHeader.tsx

    ui/
      Button.tsx
      Input.tsx
      Select.tsx
      Badge.tsx
      Card.tsx
      Modal.tsx

    pricing/
      QuickPricerForm.tsx
      PricingResultPanel.tsx
      CostBreakdown.tsx
      MarginBadge.tsx

    products/
      ProductTable.tsx
      ProductTableRow.tsx
      ProductFilters.tsx
      ProductDetailDrawer.tsx

    dashboard/
      MetricCard.tsx
      DashboardSummary.tsx
      MarketplaceDistribution.tsx

    marketplace/
      MarketplaceSettingsForm.tsx
      MarketplaceSettingsTable.tsx

  pages/
    DashboardPage.tsx
    PricingPage.tsx
    ProductsPage.tsx
    MarketplaceSettingsPage.tsx
    ProductDetailPage.tsx

  domain/
    pricing/
      pricing.types.ts
      pricing.service.ts
      pricing.formulas.ts
      pricing.rules.ts

    marketplace/
      marketplace.types.ts
      marketplace.defaults.ts

    products/
      product.types.ts
      product.repository.ts

  hooks/
    usePricingCalculator.ts
    useProducts.ts
    useMarketplaceFees.ts

  lib/
    currency.ts
    percentage.ts
    dates.ts
    storage.ts

  styles/
    globals.css

  data/
    mockProducts.ts
    mockMarketplaceFees.ts

docs/
  escopo-tecnico-precificador-marketplace.md
```

## 12. Regras De Negocio Iniciais

- A margem de contribuicao deve ser sempre o principal resultado visual.
- Produtos com margem negativa devem ter alerta visual claro.
- O usuario pode calcular sem salvar.
- O usuario pode salvar um calculo como produto precificado.
- Cada marketplace deve ter uma configuracao padrao de taxas.
- O usuario pode sobrescrever taxas no calculo individual.
- O preco de venda nao pode ser zero ou negativo.
- Custos nao podem ser negativos.
- Se o preco sugerido for menor que o custo total, exibir alerta.
- A margem minima saudavel pode comecar em 20%.
- Margem entre 10% e 20% pode ser classificada como atencao.
- Margem entre 0% e 10% pode ser classificada como baixa.
- Margem menor que 0% deve ser classificada como negativa.
- O sistema deve formatar valores em BRL.
- O calculo deve atualizar em tempo real conforme o usuario altera os campos.

Sugestao inicial de status:

```ts
if (marginPercent < 0) return 'negative';
if (marginPercent < 10) return 'low';
if (marginPercent < 20) return 'attention';
return 'healthy';
```

## 13. Sugestoes De Layout Com Tailwind CSS

### Estilo Geral

Visual de mini ERP moderno:

```txt
Fundo: bg-slate-50
Cards: bg-white border border-slate-200 rounded-lg
Texto principal: text-slate-900
Texto secundario: text-slate-500
Acao primaria: bg-blue-600 text-white
Alertas positivos: emerald
Alertas atencao: amber
Alertas negativos: red
```

### Layout Base

- Sidebar fixa em desktop.
- Topbar compacta.
- Conteudo com max-width fluido.
- Cards objetivos.
- Tabelas densas, mas legiveis.
- Pouca decoracao visual.
- Muito foco em numeros.

### Dashboard

Grid sugerido:

```txt
grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4
```

Cards de metricas:

```txt
bg-white border border-slate-200 rounded-lg p-4 shadow-sm
```

### Precificador

Desktop:

```txt
grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6
```

Formulario a esquerda, resultado fixo a direita.

Mobile:

```txt
flex flex-col gap-4
```

O painel de resultado deve aparecer logo apos os campos principais.

### Tabela De Produtos

Desktop:

```txt
overflow-x-auto
table-auto
text-sm
```

Mobile:

- Cards compactos.
- Acoes visiveis.
- Margem sempre destacada.

### Destaque Da Margem

A margem deve ter hierarquia visual maior que os demais numeros:

```txt
text-3xl font-semibold
```

Status visual:

```txt
healthy: bg-emerald-50 text-emerald-700 border-emerald-200
attention: bg-amber-50 text-amber-700 border-amber-200
low: bg-orange-50 text-orange-700 border-orange-200
negative: bg-red-50 text-red-700 border-red-200
```

## 14. Roadmap De Desenvolvimento Do MVP

### Fase 1: Base Do Projeto

- Criar projeto React com TypeScript.
- Configurar Tailwind CSS.
- Criar layout base com sidebar e topbar.
- Criar rotas principais.
- Criar componentes visuais base.

### Fase 2: Motor De Calculo

- Criar tipos TypeScript.
- Implementar formulas de precificacao.
- Implementar classificacao de margem.
- Criar testes unitarios para calculo.
- Criar hook `usePricingCalculator`.

### Fase 3: Precificador Rapido

- Criar formulario de precificacao.
- Atualizar calculo em tempo real.
- Exibir painel de resultado.
- Exibir detalhamento de custos.
- Permitir salvar produto.

### Fase 4: Produtos Salvos

- Criar listagem de produtos.
- Criar filtros basicos.
- Criar edicao e exclusao.
- Persistir inicialmente em localStorage ou mock API.

### Fase 5: Configuracoes De Marketplace

- Criar tela de configuracoes.
- Permitir alterar taxas padrao.
- Aplicar taxas automaticamente no precificador.
- Criar defaults para Mercado Livre, Shopee, Amazon e outros.

### Fase 6: Dashboard

- Criar cards de indicadores.
- Calcular margem media.
- Mostrar produtos com margem negativa.
- Mostrar distribuicao por marketplace.
- Mostrar ranking simples de melhores margens.

### Fase 7: Ajustes De UX

- Responsividade.
- Estados vazios.
- Loading states.
- Validacoes.
- Feedback visual.
- Polimento de tabelas e cards.

## 15. Pontos De Atencao Para Marketplaces Diferentes

### Mercado Livre

- Comissao varia por categoria.
- Pode existir taxa fixa por faixa de preco.
- Frete gratis pode impactar fortemente a margem.
- Modalidade de anuncio pode alterar a comissao.
- Mercado Envios pode ter regras especificas.

### Shopee

- Pode ter comissao padrao.
- Pode ter taxa de transacao.
- Campanhas e cupons podem reduzir margem.
- Frete subsidiado pode variar.
- Promocoes agressivas exigem simulacao separada.

### Amazon

- Comissao varia por categoria.
- Pode haver custos de fulfillment.
- Pode haver tarifa de armazenamento.
- Regras FBA e FBM devem ser separadas futuramente.
- Devolucoes podem afetar margem real.

### Magalu E Outros

- Comissao e frete podem variar por contrato.
- Algumas taxas podem ser negociadas.
- Pode haver integracao logistica propria.
- Impostos e custos operacionais devem ser configuraveis.

### Regra Geral

O sistema nao deve tratar marketplace como uma taxa fixa universal. O MVP pode comecar com configuracoes padrao, mas a arquitetura deve permitir:

- Taxa por marketplace.
- Taxa por categoria.
- Taxa por produto.
- Taxa fixa por faixa de preco.
- Custos logisticos diferentes.
- Simulacoes com campanhas e descontos.

## Direcao Inicial Recomendada

O MVP deve comecar pelo fluxo mais importante: calcular rapidamente um produto e mostrar a margem de contribuicao com clareza.

A primeira versao deve priorizar:

- Motor de calculo confiavel.
- Precificador rapido.
- Resultado visual forte.
- Produtos salvos.
- Configuracao simples de taxas.
- Dashboard enxuto.

A metrica central da experiencia deve ser sempre:

```txt
Margem de contribuicao em R$
Margem de contribuicao em %
```

Todo o restante da interface deve apoiar essa decisao.

## Atualizacao: Regras Do Precificador Rapido

### Preco de venda nao e obrigatorio

O campo **Preço Final do Produto** nao e obrigatorio. O usuario pode calcular de duas formas:

- Informando o preco que pretende vender.
- Deixando o preco vazio ou zerado e informando a margem desejada.

Quando o preco informado for maior que zero, o sistema calcula a margem de contribuicao com base nesse valor.

Quando o preco estiver vazio, nulo ou igual a zero, o sistema usa a margem desejada para calcular automaticamente um preco sugerido. Depois disso, a margem em R$ e em % deve ser calculada com base nesse preco sugerido.

### Campos minimos por modo de calculo

Para calcular com preco informado, o usuario deve preencher:

- Custo do produto.
- Preço Final do Produto.
- Marketplace ou taxas do marketplace.
- Frete, embalagem e outros custos, se existirem.

Para calcular automaticamente pela margem desejada, o usuario deve preencher:

- Custo do produto.
- Margem desejada.
- Marketplace ou taxas do marketplace.
- Frete, embalagem e outros custos, se existirem.

Se o preco estiver vazio ou zerado e a margem desejada tambem nao estiver preenchida, a interface deve mostrar:

```txt
Informe o preco que pretende vender ou a margem desejada para calcular automaticamente o preco sugerido.
```

### Preco efetivo usado no calculo

O motor de calculo deve usar o conceito de preco efetivo:

```ts
effectiveSalePrice =
  salePrice > 0 ? salePrice : suggestedSalePrice;
```

Todas as taxas percentuais, impostos, custo total, margem em R$ e margem em % devem ser calculados com base nesse `effectiveSalePrice`.

### Termos visiveis para o usuario

O termo "Receita" nao deve aparecer na interface do usuario.

O termo correto para labels, cards, tabelas e painel de resultado e:

```txt
Preço Final do Produto
```

### Inputs monetarios e percentuais

Campos em reais devem indicar visualmente `R$`, mantendo valores internos como `number`.

Campos percentuais devem indicar visualmente `%`, mantendo valores internos como `number`.

Nao salvar strings formatadas como `R$ 10,00` ou `20%` no dominio dos calculos.

### Validacoes

- Custo do produto nao pode ser negativo.
- Custos adicionais nao podem ser negativos.
- Percentuais nao podem ser negativos.
- Se `salePrice <= 0` e `desiredMarginPercent` estiver vazio ou zerado, nao calcular preco sugerido.
- Se taxas percentuais + margem desejada forem maiores ou iguais a 100%, exibir erro claro.
- Se o preco sugerido nao puder ser calculado, mostrar mensagem amigavel.

Mensagem recomendada:

```txt
Nao foi possivel calcular o preco sugerido. Verifique se a soma das taxas e da margem desejada nao chega a 100%.
```

## Atualizacao: Visual Dark Tecnologico

O sistema usa somente tema dark. Nao existe alternancia para tema claro.

A paleta principal e baseada em `slate`, `cyan`, `blue`, `violet`, `emerald`, `amber` e `rose`.

Metrica financeira deve usar cores vivas e ter destaque sobre o fundo escuro. Margem de contribuicao continua sendo o principal foco visual.

Inputs monetarios continuam formatados com `R$` e inputs percentuais continuam formatados com `%`.

O visual deve remeter a um SaaS tecnologico, simples e premium, com cards escuros, bordas sutis e acentos ciano/violeta.
