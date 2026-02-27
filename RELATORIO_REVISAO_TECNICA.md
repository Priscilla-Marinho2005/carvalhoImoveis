# Relatório de Revisão Técnica - New Palace Imobiliária

**Data:** 26 de fevereiro de 2026  
**Escopo:** Análise completa do projeto React/TypeScript  
**Metodologia:** Clean Code, boas práticas, padrões de projeto e arquitetura

---

## Sumário Executivo

O projeto é um site institucional para imobiliária com 35+ empreendimentos. A base tecnológica (React 19, TypeScript, Vite) é sólida, porém foram identificados **problemas críticos de arquitetura** (duplicação massiva, rotas hardcoded), **nomenclatura inconsistente** e **code smells** que impactam manutenibilidade e escalabilidade.

---

## 1. Organização de Pastas e Arquivos

### 1.1 Estrutura de pastas adequada para o domínio

**Classificação:** Leve  

O projeto possui separação razoável (`components`, `pages`, `data`, `config`, `utils`). O diretório `style/components` replica a estrutura dos componentes, o que favorece localização dos estilos.

**Sugestão:** Adicionar pasta `types` para interfaces compartilhadas e `hooks` para lógica reutilizável.

```
src/
├── types/          # interfaces e tipos compartilhados
├── hooks/          # useFilter, useCarousel, etc.
```

---

### 1.2 Duplicação massiva de páginas de empreendimentos

**Classificação:** Crítico  

Existem **33 páginas estáticas** (`PatioHori.tsx`, `StartRecife.tsx`, etc.) com estrutura praticamente idêntica:

- Todas importam `PropertiesLayout`, `Navbar`, `Footer`
- Todas definem `carouselImages` e `plantaData` localmente
- Todas renderizam o mesmo JSX com props diferentes

**Problema:** Manutenção onerosa; adicionar um empreendimento exige criar arquivo, import em `App.tsx` e nova rota.

**Como deveria ser:** Um único `PropertyPage` + dados centralizados. Exemplo:

```tsx
// src/data/properties.ts - expandir cada property com carouselImages e plantaData
export const properties: Property[] = [
  {
    id: "1",
    name: "Patio Hori",
    // ... campos atuais
    carouselImages: [...],
    plantaData: [...],
  },
];

// src/App.tsx - rota única
<Route path="/empreendimento/:slug" element={<PropertyPage />} />
```

---

### 1.3 Rotas hardcoded no App.tsx

**Classificação:** Crítico  

O `App.tsx` possui ~45 imports e 33 rotas manuais. Qualquer novo empreendimento exige alteração em dois lugares (página + App).

**Exemplo atual:**

```tsx
// App.tsx - 45 linhas de imports + 33 Route manuais
<Route path="/patio-hori" element={<PatioHori />} />
<Route path="/patio-nattu" element={<PatioNattu />} />
// ... mais 31 rotas
```

**Como deveria ser:** Geração dinâmica a partir dos dados:

```tsx
// src/routes.tsx ou dentro de App
const propertyRoutes = properties
  .filter(p => p.link)
  .map(p => (
    <Route key={p.id} path={p.link} element={<PropertyPage slug={p.link.replace('/', '')} />} />
  ));
```

---

### 1.4 Typo em nome de arquivo SCSS

**Classificação:** Leve  

Arquivo `_titleSrction.scss` deveria ser `_titleSection.scss`.

**Impacto:** Dificulta busca e convenção de nomenclatura.

---

## 2. Nomenclatura

### 2.1 Componente "Abount"

**Classificação:** Moderado  

O componente e o arquivo se chamam `Abount` em vez de `About`.

**Locais afetados:**
- `src/components/Abount.tsx`
- `src/style/components/_Abount.scss`
- `src/App.tsx` (import e uso)

**Correção:** Renomear para `About` em todos os arquivos.

---

### 2.2 Inconsistência Navbar vs NavBar

**Classificação:** Leve  

O arquivo é `NavBar.tsx` (PascalCase com N e B maiúsculos), mas o componente exportado é `Navbar` (apenas N maiúsculo).

```tsx
// NavBar.tsx
export default function Navbar() { ... }
```

**Convenção:** Manter consistência. Preferir `NavBar` (nome do arquivo = nome do componente) ou `Navbar` em ambos.

---

### 2.3 Caractere especial no nome do arquivo

**Classificação:** Moderado  

`ConquistaJaboatão.tsx` contém "ã", o que pode causar problemas em sistemas de arquivos, CI/CD ou imports em ambientes com encoding diferente.

**Correção:** Renomear para `ConquistaJaboatao.tsx` (sem acento).

---

### 2.4 Typo em dados ("Janiero", "Patio Nattú")

**Classificação:** Leve  

- `properties.ts` linha 125: `"Janiero de 2026"` → `"Janeiro de 2026"`
- `PatioNattu.tsx`: referência a "Patio Nattú" (grafia pode estar intencional, mas "Nattú" com acento é incomum)

---

## 3. Separação de Responsabilidades

### 3.1 Acoplamento invertido: `data` importa de `components`

**Classificação:** Moderado  

```ts
// src/data/properties.ts
import type { ImageItem, PlantaItem } from "../components/PropertiesLayout";
```

Camada de dados não deveria depender de componentes de apresentação.

**Como deveria ser:**

```ts
// src/types/property.ts
export type ImageItem = { id: number; src: string; alt: string; title?: string };
export type PlantaItem = { ... };

// data/properties.ts e PropertiesLayout importam de types
```

---

### 3.2 Lógica de negócio no componente

**Classificação:** Moderado  

`PropertiesLayout.tsx` contém ~100 linhas de lógica de carrossel, construção de URL do WhatsApp e animações. Parte disso poderia ser extraída para hooks e utilitários.

**Exemplo de extração:**

```tsx
// src/hooks/useCarousel.ts
export function useCarousel(items: unknown[], initialIndex = 0) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  // ... lógica de goNext, goPrev, goTo
  return { currentIndex, goNext, goPrev, goTo, setDirection };
}
```

---

## 4. Reutilização de Código

### 4.1 Função `slugify` duplicada

**Classificação:** Moderado  

`PropertyPage.tsx` define `slugifyLocal` localmente, idêntica à função em `src/utils/slugify.ts`.

```tsx
// PropertyPage.tsx - duplicado
function slugifyLocal(value: string) { ... }

// utils/slugify.ts - já existe
export default function slugify(value: string) { ... }
```

**Correção:** Usar `import { slugify } from '../utils/slugify'` em `PropertyPage`.

---

### 4.2 Construção de URL WhatsApp em 3 lugares

**Classificação:** Moderado  

A URL do WhatsApp é montada em:
- `Contacts.tsx`: `https://wa.me/${whatsappNumber}` (sem código do país)
- `Footer.tsx`: `https://wa.me/55${import.meta.env.VITE_WHATSAPP_NUMBER}`
- `PropertiesLayout.tsx`: lógica mais completa com `cleanNumber` e prefixo `55`

**Problema:** Inconsistência e risco de erro (ex.: número sem DDI em `Contacts`).

**Como deveria ser:**

```ts
// src/utils/whatsapp.ts
export function buildWhatsAppUrl(number: string): string {
  const clean = number.replace(/\D/g, "");
  return `https://wa.me/55${clean}`;
}
```

Usar em todos os pontos que precisam do link.

---

### 4.3 Variantes de slide duplicadas

**Classificação:** Leve  

`slideVariants` em `PropertiesLayout` e `slideVariants` em `Testimonials` são muito similares. Pode ser extraído para `src/utils/animations.ts` ou constante compartilhada.

---

## 5. Legibilidade e Clareza

### 5.1 Magic numbers sem constante

**Classificação:** Leve  

- `main.tsx`: `history.scrollRestoration = "manual"` (duplicado também em `ScrollRestoration`)
- `NavBar.tsx`: `setTimeout(..., 120)` e `scrollToSection` usa `setTimeout(..., 800)`
- `PropertiesLayout`: intervalo do carrossel `5000` ms

**Sugestão:** Constantes nomeadas:

```ts
const SCROLL_RESTORE_DELAY_MS = 800;
const CAROUSEL_INTERVAL_MS = 5000;
```

---

### 5.2 Comentário `// ignore silently`

**Classificação:** Leve  

Em `main.tsx`:

```ts
} catch {
  // ignore silently
}
```

Melhor logar em desenvolvimento ou documentar o motivo em comentário mais claro.

---

## 6. Boas Práticas da Linguagem

### 6.1 Uso de `verbatimModuleSyntax` com default export

**Classificação:** Leve  

O projeto usa `verbatimModuleSyntax: true`. Padrão atual mistura default e named exports. Para consistência, preferir named exports onde faz sentido (ex.: `Filter`, `FilterValues`).

---

### 6.2 ESLint disable em ScrollRestoration

**Classificação:** Moderado  

```tsx
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [selector]);
```

O `useEffect` depende implicitamente de `getScrollTop`, `getScrollTop` depende de `selector`. Avaliar se as deps podem ser adicionadas ou se a lógica pode ser refatorada para evitar o disable.

---

## 7. Code Smells

### 7.1 Link incorreto no fallback de Properties

**Classificação:** Crítico  

```tsx
// Properties.tsx linha 86
<Link to={item.link ?? "/Properties"} className="properties-card-btn">
```

- `"/Properties"` com P maiúsculo quebra convenção de URLs (lowercase).
- Rota `/Properties` provavelmente não existe; o correto seria `"/"` ou `"/#empreendimentos"`.

**Correção:** `item.link ?? "/"` ou `"/#empreendimentos"`.

---

### 7.2 Hardcoded fallback URLs no Hero e Abount

**Classificação:** Moderado  

```tsx
// Hero.tsx
getCloudinaryUrl(...) || "https://res.cloudinary.com/dkgjwrjpv/image/upload/..."
```

URL fixa com Cloud Name exposto. Se o Cloudinary falhar, o fallback revela a conta e pode quebrar se a conta mudar.

**Sugestão:** Usar variável de ambiente ou componente de placeholder quando Cloudinary não estiver configurado.

---

### 7.3 Dados hardcoded no Footer

**Classificação:** Leve  

Telefone `+55 (81) 98868-0553` está fixo no HTML. Deveria vir de `VITE_WHATSAPP_NUMBER` para consistência.

---

### 7.4 Testimonial sem `name` obrigatório

**Classificação:** Leve  

Interface permite `name?: string`. Um depoimento usa `name: "paulo_silva_885"` (formato de username). Outro não tem `name`. Isso pode gerar layout inconsistente ou UX estranha.

---

## 8. Performance

### 8.1 Ausência de lazy loading para rotas

**Classificação:** Moderado  

Todas as páginas são importadas de forma síncrona no `App.tsx`. O bundle inicial carrega todos os 33 componentes de página.

**Como deveria ser:**

```tsx
const PatioHori = lazy(() => import('./pages/PatioHori'));
const StartRecife = lazy(() => import('./pages/StartRecife'));
// ...
<Route path="/patio-hori" element={<Suspense fallback={<Loading />}><PatioHori /></Suspense>} />
```

Ou, com arquitetura baseada em dados, uma única rota lazy para `PropertyPage`.

---

### 8.2 Imagens sem lazy loading explícito

**Classificação:** Leve  

Imagens em listagens não usam `loading="lazy"`. O navegador aplica em alguns casos, mas é boa prática ser explícito em grids grandes.

---

## 9. Segurança Básica

### 9.1 Variáveis de ambiente sem validação

**Classificação:** Moderado  

`import.meta.env.VITE_*` é usado diretamente sem checagem. Se `VITE_WHATSAPP_NUMBER` for vazio, `https://wa.me/55` gera link inválido.

**Exemplo de validação:**

```ts
// src/config/env.ts
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
if (!whatsappNumber || !/^\d[\d\s\-()]+$/.test(whatsappNumber)) {
  console.warn('VITE_WHATSAPP_NUMBER inválido ou ausente');
}
```

---

### 9.2 .env.example sem documentação

**Classificação:** Leve  

`.env.example` lista apenas nomes das variáveis, sem exemplo de valor ou descrição.

**Sugestão:**

```env
# Cloudinary
VITE_CLOUDINARY_CLOUD_NAME=seu_cloud_name
# Contato
VITE_WHATSAPP_NUMBER=81988680553
VITE_EMAIL=contato@newpalace.com.br
```

---

### 9.3 URL do WhatsApp em Contacts sem DDI

**Classificação:** Crítico  

```tsx
// Contacts.tsx
const whatsappUrl = `https://wa.me/${whatsappNumber}`;
```

Falta o prefixo `55` (Brasil). Números locais podem não funcionar corretamente.

**Correção:** `https://wa.me/55${cleanNumber(whatsappNumber)}` com a mesma lógica usada em `PropertiesLayout`.

---

## 10. Padrões de Projeto

### 10.1 Ausência de roteamento baseado em dados

**Classificação:** Crítico  

Padrão recomendado para catálogos: uma rota dinâmica + dados centralizados. O projeto mistura rotas estáticas (33 arquivos) com uma rota dinâmica `/properties/:slug` subutilizada.

---

### 10.2 Ausência de layout wrapper

**Classificação:** Leve  

Páginas de empreendimento repetem `<Navbar /><PropertiesLayout /><Footer />`. Um layout (`PropertyLayoutWrapper`) evitaria a repetição:

```tsx
// layouts/PropertyLayout.tsx
export default function PropertyLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
```

---

## 11. Aderência a Clean Code

### 11.1 Componentes muito grandes

**Classificação:** Moderado  

`PropertiesLayout.tsx` tem ~300 linhas com múltiplas responsabilidades: carrossel, plantas, sidebar, seções de texto. Sugestão: extrair `PropertyCarousel`, `PropertySidebar`, `PropertyDetails` como subcomponentes.

---

### 11.2 Uso de índice como key em listas dinâmicas

**Classificação:** Leve  

```tsx
// PropertiesLayout
{(locationHighlights ?? []).map((item, idx) => (
  <li key={idx}>{item}</li>
))}
```

Se a ordem mudar, `idx` pode causar problemas de reconciliação. Preferir `key={item}` quando o item for único, ou `key={`${item}-${idx}`}` se necessário.

---

### 11.3 Typo em assets

**Classificação:** Leve  

Em `PatioHori.tsx`: `"patioHoriPlanraTipo"` → provavelmente `"patioHoriPlantaTipo"`.  
Em `StartRecife.tsx`: `"plantaSatartRecife"` → `"plantaStartRecife"`.

---

## 12. Commits

### 12.1 Mensagens de commit inconsistentes

**Classificação:** Leve  

- `2be3501 feat: createpremier residence` (falta espaço após `create`)
- `50890c4 feat: create morada beberibe II` (enquanto existe "Morada Beberibe" e "Morada Capibaribe II")
- Alguns em inglês, conteúdo em português

**Sugestão:** Adotar [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(pages): add Premier Residence property page
fix(testimonials): correct spelling in testimony text
```

---

## Resumo por Severidade

| Severidade | Quantidade | Principais itens |
|------------|------------|-------------------|
| **Crítico** | 6 | Duplicação de páginas, rotas hardcoded, link incorreto em Properties, URL WhatsApp sem DDI, roteamento baseado em dados |
| **Moderado** | 13 | Nomenclatura Abount/ConquistaJaboatão, acoplamento data/components, slugify duplicado, lazy loading, validação de env |
| **Leve** | 18 | Typos, magic numbers, layout wrapper, keys em listas, mensagens de commit |

---

## Priorização Sugerida

1. **Fase 1 (Crítico):** Migrar para roteamento dinâmico + dados centralizados; corrigir link `/Properties` e URL WhatsApp em Contacts.
2. **Fase 2 (Moderado):** Extrair tipos, criar `buildWhatsAppUrl`, lazy loading, validação de env.
3. **Fase 3 (Leve):** Corrigir typos, padronizar nomenclatura, melhorar commits.

---

*Relatório gerado para fins de revisão técnica. Nenhuma alteração foi aplicada ao código.*
