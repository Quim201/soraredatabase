# SorareDB

SorareDB é uma app de futebol para acompanhar jogos e Gameweeks, consultar estatísticas de jogadores e clubes, avaliar galerias e planear equipas para o Sorare.

## Funcionalidades

- **Football Centre** — resultados, próximos jogos, classificações, forma dos jogadores e baixas por competição.
- **Gameweek** — acompanhamento de equipas, pontuações e leaderboards.
- **Gallery e Trades** — consulta de cartas, preços de mercado e estimativas de valor.
- **Rewards** — consulta dos jogadores disponíveis por competição, tier e raridade.
- **Lineup Builder** — planeamento de equipas e comparação de jogadores.

## Desenvolvimento local

```sh
cd soraredb
npm ci
npm run dev
```

## Deploy no Cloudflare

O projeto corre num Cloudflare Worker. A configuração está em `soraredb/wrangler.jsonc`.

| Definição | Valor |
| --- | --- |
| Worker name | `soraredb` |
| Production branch | `main` |
| Root directory | `soraredb` |
| Build command | Em branco |
| Deploy command | `npx wrangler deploy` |

As credenciais das APIs e do login Sorare são configuradas em **Variables and Secrets** no Cloudflare.
