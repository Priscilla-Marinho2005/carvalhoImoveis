# Lista Priorizada de Correções

**Ordem recomendada:** do mais impactante e simples ao mais trabalhoso.

---

## Fase 3 — Refatoração arquitetural (1–3 dias)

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
