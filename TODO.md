# Plano de Correções — Marks Cruz Advocacia ✅

## ✅ 1. `components/layout/footer.tsx` — JSX inválido + filtro quickLinks
- [x] Reestruturar JSX (fechar grid, adicionar rodapé inferior com border-t)
- [x] Corrigir filtro: `"Inicio"` → `"Início"`, `"Areas"` → `"Áreas"`
- [x] Substituir links `#` por `#contato` (âncora do footer)

## ✅ 2. `eslint.config.mjs` — Ignorar fix-hero.js
- [x] Adicionar `fix-hero.js` e `fix.js` ao globalIgnores

## ✅ 3. `data/navigation.ts` — Corrigir href "Áreas"
- [x] Mudar `"#practice-areas"` → `"#areas"`

## ✅ 4. `data/practice-areas.ts` — Corrigir hrefs "Saiba mais"
- [x] Mudar âncoras individuais (`#previdenciario`, `#trabalhista`, etc.) para `"#areas"`

## ✅ 5. `components/ui/button.tsx` — Implementar asChild
- [x] Adicionar implementação de `asChild` com `cloneElement` + `isValidElement`

## ✅ 6. `components/sections/cta.tsx` — Corrigir WhatsApp
- [x] Mudar número de exemplo `5511999999999` → `5587981370020`

## ✅ 7. `components/sections/about.tsx` — Link "Conheça nossa história"
- [x] Mudar `href="#"` → `href="#about"`

## ✅ 8. `components/sections/hero.tsx` — Import não utilizado
- [x] Remover `Scale` do import (warning de lint)

## ✅ Verificação Final
- [x] `npm run build` — ✅ Compilado com sucesso
