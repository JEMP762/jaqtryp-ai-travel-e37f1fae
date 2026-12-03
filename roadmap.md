# Roadmap

- [x] Alterar o chat de viagem para JAQ · AGENTE IA com voz masculina, preservando tradução e treinamento; 7 testes aprovados, resposta real e reprodução autenticada verificadas, áudio reutilizado sem nova geração, desktop/mobile conferidos.

- [x] Direcionar a reserva de voos ao site oficial da companhia, mantendo Google Flights e Skyscanner como alternativas; busca real e layout desktop/mobile validados

- [x] Corrigir cinco achados QA: venda antiga protegida sem cobrança quando desconectada; sala sem repetição após idioma; erros de áudio visíveis; conta existente volta ao dashboard; Shield acessível desktop/mobile. Testes e navegador autenticado aprovados; áudio/linhas persistidas simulados, sem pagamento real.

- [x] Corrigir captura automática e entrega de tradução/áudio ao anfitrião; fala do convidado validada com tradução real e reprodução completa em computador/celular simulado, sem alterar preços.

- [x] Analisar integração isolada do SMART ROUTE e definir navegação por atrações e busca livre
- [x] Implementar painel isolado SMART ROUTE com busca livre e atrações de roteiros salvos
- [x] Validar testes de trajetos, leitura autenticada de roteiros, GPS negado e layout mobile sem chamadas Google Maps
- [ ] Validar Maps, rotas/ônibus/metrô, GPS real, áudio e notificações em aparelho — depende de origem autorizada e validação do usuário
- [ ] Autorizar Google Maps para jaqtryp.com e aprovar publicação — depende de credenciais próprias e validação real

- [x] Criar contexto de entrada, configuração de onboarding e serviços de ativação/resultados
- [x] Integrar cadastro, login e callback preservando referral, intenção e campanha
- [x] Criar onboarding contextual e retomável
- [x] Persistir e compartilhar resultados de roteiro e tradução
- [x] Adaptar dashboard e JAX ao histórico real
- [x] Instrumentar eventos e criar painel administrativo do funil
- [ ] Validar cenários mobile, autenticação, créditos, referral e regressões
- [x] Evoluir compartilhamentos para anexar automaticamente o referral do proprietário
- [x] Criar ciclo de referral com estados, origem, atribuição first-touch e antifraude idempotente
- [x] Criar configuração administrativa de recompensas e eventos do motor viral
- [x] Conectar ativação e pagamento às recompensas existentes sem duplicidade
- [x] Ampliar painel administrativo e painel de indicação do usuário
- [x] Cobrir compartilhamento de arquivos e orçamento apenas por ação explícita
- [ ] Testar o loop viral completo e regressões A–N
- [x] Adicionar moeda e idioma ao gerador público de roteiros
- [x] Cobrar traduções do proprietário pelo custo vigente do tradutor
- [x] Validar página, preços e seletores do widget em celular e computador
- [ ] Validar geração, tradução, PDF e débitos reais com uma execução autorizada
- [x] Implementar e validar monetização opcional no link de roteiro com logo
- [x] Corrigir e validar o salvamento seguro da senha de venda no ambiente publicado
- [x] Adicionar preferências combináveis aos geradores principal e público
- [ ] Conectar cada proprietário ao Mercado Pago e validar o Pix real com credenciais de marketplace
- [x] Garantir que usuários conectem o Mercado Pago sem informar credenciais técnicas
- [x] Criar página dedicada de Treinamento de Imigração em inglês (simulador por voz, guia, documentos)
- [x] Assistente de viagem: escolha de idioma, perguntas por áudio e respostas em áudio
