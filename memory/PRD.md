# VaiTerPlay (VTP) - Product Requirements Document

## Data de Criação
16 de Fevereiro de 2026

## Visão Geral do Produto
Sistema de agendamento de quadras esportivas integrado ao WhatsApp que automatiza reservas, organiza a gestão e melhora o atendimento.

## Problema Original
Landing page profissional para o VaiTerPlay com:
- Design moderno usando cores da marca (#ff8219, #f5c800, #37648c)
- 10 seções completas do script fornecido
- Formulário de contato funcional
- Integração com logo fornecido
- Imagens profissionais de quadras esportivas

## Arquitetura Técnica

### Frontend
- **Framework:** React 19.0.0
- **Styling:** Tailwind CSS + Shadcn UI
- **Componentes:** 
  - Header (navegação fixa)
  - Hero (seção principal)
  - Problem (dores do cliente)
  - HowItWorks (fluxo de funcionamento)
  - Features (8 funcionalidades em grid)
  - Benefits (7 benefícios)
  - Pricing (2 modelos de cobrança)
  - TargetAudience (tipos de quadra)
  - FAQ (accordion com 5 perguntas)
  - ContactForm (formulário)
  - Footer (links e contato)

### Backend
- **Status:** Não implementado (apenas frontend)
- **Planejado:** FastAPI + MongoDB para processar formulários

## O Que Foi Implementado

### ✅ Fase 1 - Frontend com Mock (16/02/2026)

**Componentes Criados:**
1. `/frontend/src/components/landing/Header.jsx` - Navegação responsiva com scroll suave + botão Entrar
2. `/frontend/src/components/landing/Hero.jsx` - Hero section com CTAs e imagem
3. `/frontend/src/components/landing/Problem.jsx` - 4 cards de problemas
4. `/frontend/src/components/landing/HowItWorks.jsx` - 3 passos com alternância de layout
5. `/frontend/src/components/landing/Features.jsx` - Grid 4x2 de funcionalidades
6. `/frontend/src/components/landing/Benefits.jsx` - 7 benefícios com fundo azul
7. `/frontend/src/components/landing/Pricing.jsx` - 2 modelos de cobrança
8. `/frontend/src/components/landing/TargetAudience.jsx` - Tipos de quadra com tags
9. `/frontend/src/components/landing/FAQ.jsx` - Accordion do Shadcn
10. `/frontend/src/components/landing/ContactForm.jsx` - Formulário com validação
11. `/frontend/src/components/landing/Footer.jsx` - Links e informações de contato
12. `/frontend/src/pages/Home.jsx` - Página principal agregando todos os componentes
13. `/frontend/src/pages/Login.jsx` - Página de login para gestores com validação
14. `/frontend/src/mock/landingMock.js` - Mock para salvar formulários no localStorage

**Atualizações (16/02/2026 - Fase 2):**
- ✅ Botão "Entrar" adicionado no header
- ✅ Header redesenhado com melhor organização (2 CTAs visíveis)
- ✅ Página de login completa para área do gestor
- ✅ Rota /login configurada
- ✅ Navegação entre landing page e login funcionando

**Atualizações (16/02/2026 - Fase 3):**
- ✅ Informações de pagamento flexível adicionadas
- ✅ Hero section: bullet point sobre pagamento online ou presencial
- ✅ Features: card de pagamento atualizado
- ✅ Pricing: banner destacando flexibilidade de pagamento
- ✅ Benefits: benefício de organização financeira atualizado
- ✅ FAQ: pergunta sobre como funciona o pagamento adicionada

**Customizações de Design:**
- `/frontend/src/index.css` - Cores CSS variables atualizadas para VTP
- `/frontend/src/App.css` - Estilos customizados (scroll behavior, transitions, scrollbar)
- `/frontend/src/App.js` - Rotas atualizadas com Toaster

**Funcionalidades Mock:**
- Formulário de contato salva no localStorage (veja em localStorage.vtp_submissions)
- Login salva sessão no localStorage (veja em localStorage.vtp_session)
- Toast de confirmação após envio e login
- Validação de campos obrigatórios
- Navegação smooth scroll entre seções
- Toggle de visibilidade de senha
- Checkbox "Lembrar-me"

**Imagens Selecionadas:**
- 9 imagens profissionais via vision_expert_agent
- Logo VaiTerPlay fornecido pelo usuário (2 versões)

## Design System

### Cores da Marca
- **Laranja Principal:** #ff8219
- **Amarelo Secundário:** #f5c800
- **Azul Accent:** #37648c

### Princípios de Design
- Fundos coloridos (não branco puro)
- Gradientes suaves em backgrounds
- Hover effects e micro-animações
- Ícones do lucide-react (não emojis)
- Componentes Shadcn UI
- Design responsivo (mobile-first)

## Backlog Priorizado

### P0 - Crítico (Próximas Tarefas)
- [ ] Implementar backend FastAPI
- [ ] Criar modelo MongoDB para leads (nome, whatsapp, quadra, cidade)
- [ ] Criar modelo MongoDB para usuários/gestores (email, senha hash, perfil)
- [ ] API POST /api/leads para receber formulário de contato
- [ ] API POST /api/auth/login para autenticação
- [ ] API POST /api/auth/register para cadastro de novos gestores
- [ ] Integrar frontend com backend (remover mocks)
- [ ] Criar dashboard básico após login

### P1 - Importante
- [ ] Enviar notificação WhatsApp quando lead for capturado
- [ ] Dashboard admin para visualizar leads
- [ ] Analytics e tracking de conversão

### P2 - Desejável
- [ ] Otimizar imagens (lazy loading)
- [ ] SEO metadata
- [ ] Animações de entrada (scroll reveal)
- [ ] Testes automatizados
- [ ] Deploy em produção

## Personas de Usuário

### Persona 1: Dono de Quadra
- **Objetivo:** Captar interesse de donos de quadras para usar o VTP
- **Ação:** Preencher formulário de contato
- **Dor:** Perda de reservas, mensagens acumuladas, erro de horário

### Persona 2: Visitante Pesquisando Soluções
- **Objetivo:** Entender como o VTP funciona
- **Ação:** Navegar pelas seções, ler FAQ
- **Necessidade:** Informação clara sobre preço e funcionalidades

## Métricas de Sucesso
- Taxa de conversão do formulário
- Tempo na página
- Scroll depth
- Taxa de clique nos CTAs

## Próximos Passos
1. ✅ Frontend completo com mock
2. 🔜 Desenvolver backend para processar leads
3. 🔜 Integrar WhatsApp Business API
4. 🔜 Deploy em produção

## Notas Técnicas
- Hot reload funcionando
- Sem erros de lint
- Compilação bem-sucedida
- Todos os componentes Shadcn importados corretamente
- Mock data salvando no localStorage
