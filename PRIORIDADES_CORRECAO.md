# Lista Priorizada de Correções

**Ordem recomendada:** do mais impactante e simples ao mais trabalhoso.

---

## Fase 1 — Correções rápidas (1–2 horas)

### 1. Corrigir link de fallback em Properties.tsx — **CRÍTICO**

**Arquivo:** `src/components/Properties.tsx` (linha 86)

**Problema:** `item.link ?? "/Properties"` aponta para rota inexistente.

**Ação:** Trocar para `"/"` ou `"/#empreendimentos"`.

**Impacto:** Alto — evita 404 quando `link` for undefined.  
**Esforço:** 1 minuto.

---

### 2. Corrigir URL do WhatsApp em Contacts.tsx — **CRÍTICO**

**Arquivo:** `src/components/Contacts.tsx`

**Problema:** Falta prefixo `55` (DDI do Brasil); número pode não funcionar.

**Ação:**
1. Criar `src/utils/whatsapp.ts` com `buildWhatsAppUrl(number)`.
2. Usar em `Contacts.tsx`: `buildWhatsAppUrl(import.meta.env.VITE_WHATSAPP_NUMBER)`.

**Impacto:** Alto — links de contato funcionam corretamente.  
**Esforço:** ~15 minutos.

---

### 3. Corrigir typos em dados — **LEVE**

**Arquivo:** `src/data/properties.ts`

**Problema:**
- Linha 125: `"Janiero de 2026"` → `"Janeiro de 2026"`.
- PatioHori e StartRecife: nomes de assets com typo (`Planra`, `Satart`).

**Impacto:** Baixo — consistência e credibilidade.  
**Esforço:** ~5 minutos.

---

### 4. Reutilizar slugify em PropertyPage.tsx — **MODERADO**

**Arquivo:** `src/pages/PropertyPage.tsx`

**Problema:** `slugifyLocal` duplicada — já existe em `utils/slugify.ts`.

**Ação:** Remover `slugifyLocal`, importar e usar `slugify` de `../utils/slugify`.

**Impacto:** Médio — elimina duplicação e risco de divergência.  
**Esforço:** ~2 minutos.

---

## Fase 2 — Melhorias estruturais (4–8 horas)

### 5. Unificar lógica de URL do WhatsApp

**Arquivos:** `Contacts.tsx`, `Footer.tsx`, `PropertiesLayout.tsx`

**Problema:** Lógica montada em 3 lugares diferentes, com comportamentos diferentes.

**Ação:** 
- Garantir que `buildWhatsAppUrl` esteja em `utils/whatsapp.ts`.
- Substituir todas as montagens manuais por essa função.
- Validar prefixo `55` e limpeza do número em todos os usos.

**Impacto:** Médio — um único ponto de manutenção.  
**Esforço:** ~30 minutos.

---

### 6. Criar pasta `src/types` e desacoplar dados

**Arquivos:** Novo `src/types/property.ts`, `data/properties.ts`, `components/PropertiesLayout.tsx`

**Problema:** `data/properties.ts` importa `ImageItem` e `PlantaItem` de componente.

**Ação:**
- Criar `src/types/property.ts` com `Property`, `ImageItem`, `PlantaItem`.
- Atualizar imports em `properties.ts` e `PropertiesLayout.tsx`.

**Impacto:** Médio — arquitetura mais limpa.  
**Esforço:** ~20 minutos.

---

### 7. Renomear componente Abount → About

**Arquivos:** `Abount.tsx`, `_Abount.scss`, `App.tsx`, imports

**Problema:** Typo no nome do componente.

**Ação:** Renomear arquivos e todas as referências para `About`.

**Impacto:** Leve — nomenclatura correta.  
**Esforço:** ~10 minutos.

---

### 8. Renomear ConquistaJaboatão.tsx → ConquistaJaboatao.tsx

**Arquivos:** `ConquistaJaboatão.tsx`, `App.tsx`

**Problema:** Caractere `ã` pode gerar problemas em CI/CD e ambientes.

**Ação:** Renomear arquivo e ajustar import em `App.tsx`.

**Impacto:** Médio — evita problemas de encoding.  
**Esforço:** ~5 minutos.

---

## Fase 3 — Refatoração arquitetural (1–3 dias)

### 9. Migrar para roteamento dinâmico — **CRÍTICO**

**Arquivos:** `App.tsx`, `data/properties.ts`, 33 páginas estáticas

**Problema:** 33 páginas quase iguais e 33 rotas manuais.

**Ação:**
1. Expandir cada item em `properties.ts` com `carouselImages` e `plantaData` (usar dados das páginas estáticas).
2. Manter uma rota dinâmica: `/empreendimento/:slug` (ou mapear paths atuais).
3. Remover as 33 páginas estáticas.
4. Simplificar `App.tsx` para roteamento baseado em `properties`.

**Impacto:** Muito alto — facilita manutenção e escala.  
**Esforço:** 1–2 dias (depende do volume de dados a migrar).

---

### 10. Implementar lazy loading de rotas

**Arquivo:** `App.tsx`, `main.tsx`

**Problema:** Bundle inicial carrega todas as páginas.

**Ação:**
- Usar `React.lazy()` para `PropertyPage` e página home.
- Envolver em `<Suspense>` com fallback de loading.

**Impacto:** Médio — melhora tempo de carregamento inicial.  
**Esforço:** ~30 minutos (mais simples após o item 9).

---

### 11. Adicionar validação de variáveis de ambiente

**Arquivo:** Novo `src/config/env.ts` ou dentro de `config/`

**Problema:** Uso direto de `import.meta.env` sem checagem.

**Ação:** Criar objeto validado com `VITE_WHATSAPP_NUMBER`, `VITE_EMAIL`, `VITE_CLOUDINARY_CLOUD_NAME` e avisar em dev quando estiverem ausentes ou inválidos.

**Impacto:** Médio — evita links quebrados em produção.  
**Esforço:** ~45 minutos.

---

## Resumo por prioridade

| Ordem | Item                                   | Tipo    | Esforço  |
|-------|----------------------------------------|---------|----------|
| 1     | Link `/Properties` em Properties       | Crítico | 1 min    |
| 2     | URL WhatsApp em Contacts (com util)   | Crítico | 15 min   |
| 3     | Typos em properties.ts                 | Leve    | 5 min    |
| 4     | Reutilizar slugify em PropertyPage     | Moderado| 2 min    |
| 5     | Unificar buildWhatsAppUrl em 3 pontos  | Moderado| 30 min   |
| 6     | Criar `src/types` e desacoplar         | Moderado| 20 min   |
| 7     | Renomear Abount → About               | Leve    | 10 min   |
| 8     | Renomear ConquistaJaboatão             | Moderado| 5 min    |
| 9     | Roteamento dinâmico                    | Crítico | 1–2 dias|
| 10    | Lazy loading de rotas                  | Moderado| 30 min   |
| 11    | Validação de env                       | Moderado| 45 min   |

---

## Ordem sugerida para começar HOJE

1. **Item 1** — 1 min  
2. **Item 2** — 15 min  
3. **Item 4** — 2 min  
4. **Item 3** — 5 min  

≈ **25 minutos** para resolver os itens mais críticos e fáceis.

Depois, seguir com **5, 6, 7, 8** na ordem que preferir (Fase 2).

O **Item 9** (roteamento dinâmico) deve ser planejado em um sprint dedicado, pois envolve migração de muitos dados.
