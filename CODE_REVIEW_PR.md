# Code Review — Pull Request

**Projeto:** New Palace Imobiliária  
**Stack:** React 19, TypeScript 5.9, Vite 7, React Router 7  
**Revisor:** Análise automatizada de qualidade

---

## 1. Pontos positivos do projeto

### Stack e configuração
- **Stack atual:** React 19, TypeScript com `strict: true`, Vite 7 e React Router 7.
- **Configuração TypeScript:** `strict`, `noUnusedLocals`, `verbatimModuleSyntax`.
- **Build:** `tsc -b && vite build` garante checagem antes do build.

### Organização do código
- Estrutura clara: `components/`, `pages/`, `data/`, `config/`, `utils/`, `style/`.
- Separação de dados em `properties.ts` e `testimonials.ts`.
- Configuração de Cloudinary isolada em `config/cloudinary.ts`.

### Boas práticas observadas
- Uso consistente de `aria-label` e `aria-hidden` em ícones.
- Links externos com `rel="noopener noreferrer"`.
- SEO em `index.html` (meta description, Open Graph, keywords).
- `ScrollRestoration` preserva posição no histórico.
- Uso de Motion com `LazyMotion` e `domAnimation` para otimizar animações.
- Tipagem em `FilterValues`, `Property`, `ImageItem`, `PlantaItem`.
- `useMemo` para listas derivadas (cities, filteredProperties).
- Documentação em `docs/CLOUDINARY.md`.

### UX e acessibilidade
- Scroll suave até seções.
- Labels de filtros e botões de carrossel descritivos.
- Empty state quando filtros não retornam resultados.
- Idioma definido: `lang="pt-BR"`.

---

## 2. Problemas encontrados

### Críticos

| Arquivo | Linha | Problema |
|---------|-------|----------|
| `Properties.tsx` | 86 | `item.link ?? "/Properties"` — rota inexistente e URL com P maiúsculo |
| `Contacts.tsx` | 6 | URL WhatsApp sem DDI: `wa.me/${whatsappNumber}` — falta prefixo `55` |
| `App.tsx` | 1-106 | ~45 imports e 33 rotas manuais — escala ruim e manutenção difícil |
| Arquitetura | — | 33 páginas estáticas duplicadas em vez de rota dinâmica baseada em dados |

### Moderados

| Arquivo | Problema |
|---------|----------|
| `Abount.tsx` | Nome incorreto — deveria ser "About" |
| `ConquistaJaboatão.tsx` | Caractere "ã" no nome pode causar problemas em CI e outros ambientes |
| `PropertyPage.tsx` | `slugifyLocal` duplicada — existe `utils/slugify.ts` |
| `data/properties.ts` | Importa tipos de `PropertiesLayout` — camada de dados acoplada à UI |
| `Contacts.tsx`, `Footer.tsx`, `PropertiesLayout.tsx` | Montagem da URL do WhatsApp feita em 3 pontos diferentes |
| `Hero.tsx`, `Abount.tsx` | URLs de fallback hardcoded com cloud name exposto |
| `Footer.tsx` | Telefone hardcoded em vez de usar `VITE_WHATSAPP_NUMBER` |
| `main.tsx` / `App.tsx` | Ausência de lazy loading para rotas |

### Leves

| Arquivo | Problema |
|---------|----------|
| `_titleSrction.scss` | Typo — deveria ser `_titleSection` |
| `properties.ts` | "Janiero" → "Janeiro" |
| `PatioHori.tsx` | `"patioHoriPlanraTipo"` → "Planta" |
| `StartRecife.tsx` | `"plantaSatartRecife"` → "Start" |
| `NavBar.tsx` vs `Navbar` | Inconsistência de nomenclatura |
| Vários | Magic numbers (timeouts, intervalos) sem constantes nomeadas |
| `testimonials.ts` | Um depoimento sem `name`, outro com username em formato estranho |

---

## 3. Riscos futuros

### Manutenção e escala
- Cada novo empreendimento exige novo arquivo, import e rota em `App.tsx`.
- Risco de esquecer uma rota ou alterar apenas `properties.ts` sem sincronizar rotas.
- Duplicação de `carouselImages` e `plantaData` entre páginas estáticas e dados.

### Performance
- Bundle inicial inclui todas as páginas — impacto em LCP e TTI com aumento do número de imóveis.
- Sem lazy loading de imagens explícito em grids grandes.

### Segurança e operação
- Falta de validação das variáveis de ambiente — links quebrados se `.env` estiver incorreto.
- Fallbacks hardcoded no Hero podem expor cloud name e quebrar se a conta mudar.

### Portabilidade e CI
- Arquivo `ConquistaJaboatão.tsx` pode falhar em ambientes com encoding diferente.
- `.env.example` sem exemplos dificulta onboarding de novos devs.

### Dados e consistência
- Duas fontes de verdade para páginas: estáticas com dados locais vs `PropertyPage` com `properties.ts`.
- Rota `/properties/:slug` subutilizada — usuários usam `/patio-hori`, não `/properties/patio-hori`.

---

## 4. Sugestões de melhoria

### Prioridade alta

1. **Migrar para roteamento dinâmico**
   - Centralizar `carouselImages` e `plantaData` em `properties.ts`.
   - Manter uma única rota: `/empreendimento/:slug` ou reutilizar paths atuais com `PropertyPage`.
   - Remover as 33 páginas estáticas.

2. **Corrigir links e URLs de contato**
   - Trocar `/Properties` por `"/"` ou `"/#empreendimentos"`.
   - Criar util `buildWhatsAppUrl(number)` e usá-la em Contacts, Footer e PropertiesLayout.
   - Garantir prefixo `55` na URL do WhatsApp.

3. **Centralizar tipos**
   - Criar `src/types/` e mover `ImageItem`, `PlantaItem`, `Property`.
   - Fazer `data/` e `components/` importarem de `types/`.

### Prioridade média

4. **Lazy loading de rotas**
   ```tsx
   const PropertyPage = lazy(() => import('./pages/PropertyPage'));
   <Route path="/empreendimento/:slug" element={
     <Suspense fallback={<PageLoader />}><PropertyPage /></Suspense>
   } />
   ```

5. **Validação de variáveis de ambiente**
   - Checagem em `config/env.ts`.
   - Exibição de aviso em dev quando valores estiverem ausentes ou inválidos.

6. **Layout wrapper para páginas de imóveis**
   - Componente `PropertyLayout` com Navbar + children + Footer.
   - Evita repetição nas páginas.

### Prioridade baixa

7. Corrigir typos e nomes (Abount → About, _titleSrction, etc.).
8. Extrair constantes para timeouts e intervalos.
9. Padronizar mensagens de commit (Conventional Commits).
10. Adicionar testes unitários para `slugify`, `getCloudinaryUrl`, `buildWhatsAppUrl`.

---

## 5. Código exemplo corrigido

### 5.1 Properties.tsx — link correto

```tsx
// Antes (linha 86)
<Link to={item.link ?? "/Properties"} className="properties-card-btn">

// Depois
<Link to={item.link ?? "/"} className="properties-card-btn">
```

### 5.2 Utilitário de WhatsApp (novo arquivo)

```ts
// src/utils/whatsapp.ts

const DEFAULT_COUNTRY_CODE = "55";

/**
 * Gera URL do WhatsApp com DDI brasileiro.
 * Remove caracteres não numéricos e adiciona prefixo 55.
 */
export function buildWhatsAppUrl(number: string | undefined): string {
  if (!number) return "";
  const digits = number.replace(/\D/g, "");
  if (!digits.length) return "";
  return `https://wa.me/${DEFAULT_COUNTRY_CODE}${digits}`;
}
```

### 5.3 Contacts.tsx — usar utilitário

```tsx
// Antes
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
const whatsappUrl = `https://wa.me/${whatsappNumber}`;

// Depois
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Contacts() {
  const whatsappUrl = buildWhatsAppUrl(import.meta.env.VITE_WHATSAPP_NUMBER as string);
  
  if (!whatsappUrl) {
    console.warn('VITE_WHATSAPP_NUMBER não configurado');
  }

  return (
    <section className="contacts" id="contato">
      {/* ... */}
      <a href={whatsappUrl || "#"} target="_blank" rel="noopener noreferrer">
        <button>Chamar pelo WhatsApp</button>
      </a>
      {/* ... */}
    </section>
  );
}
```

### 5.4 PropertyPage.tsx — reutilizar slugify

```tsx
// Antes
function slugifyLocal(value: string) {
  return value.toString().normalize("NFD")...
}

// Depois
import slugify from '../utils/slugify';

const property = useMemo(() => {
  if (!slug) return undefined;
  return properties.find((p) => {
    const pSlug = p.link ? p.link.replace(/^\//, "") : slugify(p.name);
    return pSlug === slug;
  });
}, [slug]);
```

### 5.5 App.tsx — roteamento dinâmico (refatoração sugerida)

```tsx
// Abordagem simplificada: rota dinâmica baseada em properties

import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { properties } from './data/properties';

const PropertyPage = lazy(() => import('./pages/PropertyPage'));
const HomePage = lazy(() => import('./pages/HomePage')); // extrair Hero+About+etc.

function PageLoader() {
  return <div className="page-loader">Carregando...</div>;
}

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {properties
          .filter((p) => p.link)
          .map((p) => (
            <Route
              key={p.id}
              path={p.link}
              element={<PropertyPage slug={p.link!.replace(/^\//, "")} />}
            />
          ))}
        <Route path="/properties/:slug" element={<PropertyPage />} />
      </Routes>
    </Suspense>
  );
}
```

### 5.6 Tipos centralizados

```ts
// src/types/property.ts

export type ImageItem = {
  id: number;
  src: string;
  alt: string;
  title?: string;
};

export type PlantaItem = {
  id: number;
  name: string;
  src: string;
  alt: string;
  title?: string;
  area: string;
  quartos: number;
  banheiros: number;
  varanda: boolean;
};

export interface Property {
  id: string;
  image: string;
  name: string;
  location: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  link?: string;
  description?: string;
  price?: string;
  deliveryDate?: string;
  whatsapp?: string;
  carouselImages?: ImageItem[];
  plantaData?: PlantaItem[];
}
```

---

## 6. Nota geral de qualidade

### Critérios (peso aproximado)

| Critério | Peso | Nota | Justificativa |
|----------|------|------|---------------|
| Arquitetura | 25% | 4/10 | Duplicação de páginas, rotas hardcoded, acoplamento data→components |
| Código limpo | 20% | 6/10 | Boa tipagem, porém typos, magic numbers e código duplicado |
| Manutenibilidade | 20% | 5/10 | Adicionar imóveis exige muitas mudanças, mas estrutura de pastas é ok |
| Performance | 15% | 6/10 | Sem lazy loading; uso adequado de useMemo e LazyMotion |
| Segurança/robustez | 10% | 5/10 | Env sem validação, links quebrados em cenários de falha |
| Boas práticas | 10% | 7/10 | Acessibilidade, SEO, tipagem; alguns desvios pontuais |

### Cálculo

- Arquitetura: 4 × 0,25 = 1,0  
- Código limpo: 6 × 0,20 = 1,2  
- Manutenibilidade: 5 × 0,20 = 1,0  
- Performance: 6 × 0,15 = 0,9  
- Segurança/robustez: 5 × 0,10 = 0,5  
- Boas práticas: 7 × 0,10 = 0,7  

**Total: 5,3 / 10**

### Conclusão

O projeto tem boa base tecnológica, UX e preocupação com acessibilidade e SEO. Os principais gaps estão em arquitetura (duplicação e roteamento) e em pontos críticos de links/contato. A migração para roteamento dinâmico e a correção dos itens críticos tendem a elevar a nota para a faixa 7–8/10.

---

*Esta revisão é apenas analítica; nenhuma alteração foi aplicada ao código.*
