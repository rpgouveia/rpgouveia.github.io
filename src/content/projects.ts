import type { Project } from './types'

/**
 * Projetos em destaque, na ordem em que aparecem no site.
 * Para editar um texto, altere as chaves `pt` e `en`. Nada mais precisa mudar.
 */
export const projects: Project[] = [
  {
    id: 'framework-rme',
    title: { pt: 'Framework RME', en: 'Framework RME' },
    summary: {
      pt: 'Aplicação web para gerenciar riscos de sistemas de IA, das mitigações às evidências, com trilha de auditoria completa.',
      en: 'A web app for managing the risks of AI systems, from mitigations to evidence, with a full audit trail.',
    },
    tags: ['PHP', 'Laravel', 'React', 'TypeScript', 'Docker', 'Pest'],
    problem: {
      pt: 'Uma organização que usa IA precisa provar que os riscos de cada sistema estão sob controle, e não só declarar isso uma vez. O Framework RME registra os sistemas, os riscos de cada um, as mitigações aplicadas, quem responde por elas e as evidências de que estão em vigor.',
      en: "An organization running AI has to prove that each system's risks are under control, not just claim it once. Framework RME records the systems, their risks, the mitigations applied, who is accountable for each and the evidence that they are in place.",
    },
    roleIntro: { pt: 'Construí o núcleo do domínio:', en: 'The core of the domain:' },
    role: [
      {
        pt: 'o ciclo de vida das mitigações, com status de progresso e de verificação separados;',
        en: 'the mitigation lifecycle, with separate progress and verification statuses;',
      },
      { pt: 'uma trilha de auditoria em que nada se apaga;', en: 'an audit trail where nothing is ever deleted;' },
      {
        pt: 'a reavaliação disparada por incidentes, mudanças no sistema ou prazo de revisão vencido;',
        en: 'reassessment triggered by incidents, system changes or an overdue review;',
      },
      {
        pt: 'prazos de revisão definidos pelo nível de risco do EU AI Act;',
        en: 'review deadlines set by the EU AI Act risk tier;',
      },
      { pt: 'o relatório de rastreabilidade exportado em CSV.', en: 'the traceability report, exported as CSV.' },
    ],
    roleOutro: {
      pt: 'Também implementei a importação do catálogo de mitigações e os cálculos estatísticos da pesquisa (alfa de Krippendorff e razão de validade de conteúdo). Escrevi a maior parte dos testes de feature e metade das telas.',
      en: "I also built the import of the mitigation catalogue and the research statistics (Krippendorff's alpha and the content validity ratio). I wrote most of the feature tests and half of the screens.",
    },
    highlights: [
      {
        pt: 'Uma mitigação só conta como verificada com uma evidência registrada depois da última mudança. Isso impede que um controle antigo pareça atual.',
        en: 'A mitigation only counts as verified with evidence recorded after its last change, so an old control can never look current.',
      },
      {
        pt: 'Riscos classificados pela taxonomia do MIT AI Risk Repository e um catálogo de 40 mitigações.',
        en: 'Risks classified with the MIT AI Risk Repository taxonomy, and a catalogue of 40 mitigations.',
      },
      { pt: 'Testes automatizados com Pest e CI no GitHub Actions.', en: 'Automated tests with Pest and CI on GitHub Actions.' },
    ],
    context: {
      pt: 'Pesquisa aplicada na PUCPR, grupo de 4, set–nov/2026.',
      en: 'Applied research at PUCPR, team of 4, Sep–Nov 2026.',
    },
    period: { pt: '2026', en: '2026' },
    team: { pt: 'Grupo de 4', en: 'Team of 4' },
    teamNote: {
      pt: 'A base Laravel, a autenticação, os componentes de interface e o design system ficaram com os colegas.',
      en: 'Teammates built the Laravel base, authentication, UI components and design system.',
    },
    links: [
      { label: { pt: 'Repositório', en: 'Repository' }, href: 'https://github.com/rpgouveia/framework-rme' },
    ],
  },
  {
    id: 'semantic-segmentation',
    title: {
      pt: 'Segmentação semântica para acessibilidade urbana',
      en: 'Semantic segmentation for urban accessibility',
    },
    summary: {
      pt: 'Visão computacional que reconhece cadeiras de rodas, andadores e calçadas em cenas urbanas. Pesquisa publicada em revista científica.',
      en: 'Computer vision that recognizes wheelchairs, walkers and sidewalks in street scenes. Research published in a peer-reviewed journal.',
    },
    tags: ['Python', 'TensorFlow', 'OpenCV', 'Deep learning', 'Docker'],
    problem: {
      pt: 'Para uma cidade inteligente ser acessível, os sistemas de visão precisam reconhecer pessoas com dispositivos de mobilidade. Mas quase não existem imagens rotuladas pixel a pixel com cadeiras de rodas, bengalas e muletas. A pesquisa treinou os modelos com 5.036 imagens sintéticas geradas no Unreal Engine 5.1, com 22 classes.',
      en: 'For a smart city to be accessible, vision systems must recognize people using mobility aids. Yet almost no images are labeled pixel by pixel with wheelchairs, canes or crutches. The research trained models on 5,036 synthetic images built in Unreal Engine 5.1, covering 22 classes.',
    },
    roleIntro: {
      pt: 'Na declaração de autoria do artigo, meu papel é investigação, desenvolvimento de software, processamento de dados e redação do rascunho original. Na prática:',
      en: "The paper's author statement lists my role as investigation, software development, data processing and writing the original draft. In practice:",
    },
    role: [
      {
        pt: 'construí o pipeline que converte as máscaras coloridas em tensores para as 22 classes;',
        en: 'I built the pipeline that turns color-coded masks into tensors for the 22 classes;',
      },
      {
        pt: 'treinei e comparei a U-Net e a DeepLabv3+, testando três funções de perda (BCE-Dice, Focal e Tversky);',
        en: 'I trained and compared U-Net and DeepLabv3+, testing three loss functions (BCE-Dice, Focal and Tversky);',
      },
      { pt: 'implementei as métricas de validação por classe;', en: 'I implemented per-class validation metrics;' },
      { pt: 'montei o ambiente Docker para treinar em GPU AMD.', en: 'I set up a Docker environment to train on AMD GPUs.' },
    ],
    highlights: [
      {
        pt: 'A DeepLabv3+ chegou a mIoU de 0,84, cerca de 13 vezes o resultado da U-Net (0,06).',
        en: 'DeepLabv3+ reached an mIoU of 0.84, about 13 times the U-Net result (0.06).',
      },
      {
        pt: 'Todas as 22 classes passaram de IoU 0,75. Cadeira de rodas motorizada: 0,94. Calçada: recall de 0,92.',
        en: 'All 22 classes scored above 0.75 IoU. Motorized wheelchair: 0.94. Sidewalk: 0.92 recall.',
      },
      {
        pt: 'O ajuste por temperature scaling reduziu o erro de calibração do modelo em cerca de 60%.',
        en: "Temperature scaling cut the model's calibration error by about 60%.",
      },
    ],
    context: {
      pt: 'Bolsa PIBITI/CNPq na PUCPR, jul/2024–jul/2025. Coautores: Santiago Luna Romero (autor principal) e Mauren Abreu de Souza.',
      en: 'PIBITI/CNPq research grant at PUCPR, Jul 2024–Jul 2025. Co-authors: Santiago Luna Romero (lead author) and Mauren Abreu de Souza.',
    },
    period: { pt: '2024–2025', en: '2024–2025' },
    team: { pt: 'Pesquisa, 3 autores', en: 'Research, 3 authors' },
    links: [
      {
        label: { pt: 'Artigo (Ingenius, 2026)', en: 'Paper (Ingenius, 2026)' },
        href: 'https://doi.org/10.17163/ings.n35.2026.09',
      },
      {
        label: { pt: 'Repositório', en: 'Repository' },
        href: 'https://github.com/rpgouveia/pucpr_pibiti_semantic_segmentation',
      },
    ],
  },
  {
    id: 'wound-measurement',
    title: { pt: 'Medição de feridas sem contato', en: 'Contactless wound measurement' },
    summary: {
      pt: 'Modelos 3D de feridas, em escala real e com camada térmica, gerados a partir de fotos para medir a lesão sem tocá-la.',
      en: 'Scaled 3D wound models with a thermal layer, built from photos to measure the wound without touching it.',
    },
    tags: ['Python', 'Fotogrametria', 'Termografia', 'Meshroom', 'MeshLab'],
    problem: {
      pt: 'Medir feridas com régua ou sondagem é invasivo e subjetivo, e as fotos 2D não captam a curvatura da lesão. Já as soluções 3D dependem de equipamento caro. O projeto criou um método para medir feridas em 3D usando só uma câmera portátil e ferramentas de código aberto.',
      en: "Measuring wounds with a ruler or a probe is invasive and subjective, and 2D photos miss the wound's curvature. Existing 3D solutions need expensive equipment. The project built a method to measure wounds in 3D with just a portable camera and open-source tools.",
    },
    roleIntro: {
      pt: 'Conduzi o projeto, sob orientação da Profa. Mauren Abreu de Souza:',
      en: 'I ran the project, advised by Prof. Mauren Abreu de Souza:',
    },
    role: [
      {
        pt: 'Defini a captura com uma câmera térmica bi-espectral (HIKMICRO M31). Ao descobrir que o vídeo radiométrico perde o canal visível, troquei para fotos sequenciais a cada 1 segundo.',
        en: 'I set up capture with a bi-spectral thermal camera (HIKMICRO M31). When I found that radiometric video drops the visible channel, I switched to sequential photos taken every second.',
      },
      {
        pt: 'Contribuí com ideias e recomendações para o suporte de alumínio da câmera, com base na minha experiência como projetista mecânico. Usei o suporte na coleta final com pacientes, e as mudanças propostas melhoraram os resultados.',
        en: 'I contributed ideas and recommendations for the aluminum camera mount, drawing on my experience as a mechanical designer. I used the mount in the final patient sessions, where the proposed changes improved the results.',
      },
      {
        pt: 'Montei o pipeline de reconstrução no Meshroom com um segundo nó de texturização, que aplica as imagens térmicas sobre o modelo feito com as imagens visíveis.',
        en: 'I built the reconstruction pipeline in Meshroom with a second texturing node, which lays the thermal images over the model built from the visible images.',
      },
      {
        pt: 'Escrevi em Python a ferramenta que prepara as imagens térmicas: redimensiona sem criar cores falsas na paleta, associa cada imagem à câmera certa e gera um CSV para conferência.',
        en: 'I wrote the Python tool that prepares the thermal images: it resizes them without creating false palette colors, matches each image to the right camera and writes a CSV for checking.',
      },
      {
        pt: 'Criei a segmentação da ferida por um índice de vermelhidão normalizado, que não se altera com a intensidade da luz. A escala vem de marcadores ArUco.',
        en: 'I designed wound segmentation using a normalized redness index that does not change with light intensity. ArUco markers provide the scale.',
      },
      {
        pt: 'Validei o método em 3 manequins e 2 casos reais, com coleta de dados no Hospital São Roque.',
        en: 'I validated the method on 3 mannequins and 2 real cases, with data collected at Hospital São Roque.',
      },
    ],
    highlights: [
      {
        pt: 'Num caso clínico, 287 imagens geraram um modelo 3D com camada térmica e área superficial de 34,03 cm² para a lesão, coerente com a medida feita por régua.',
        en: 'In a clinical case, 287 images produced a 3D model with a thermal layer and a wound surface area of 34.03 cm², consistent with the ruler measurement.',
      },
      {
        pt: 'Todo o processo, da captura à medida, funciona sem contato com a ferida e sem sensor de profundidade.',
        en: 'The whole process, from capture to measurement, works without touching the wound and without a depth sensor.',
      },
      {
        pt: 'Resultados negativos documentados: com a câmera parada a reconstrução falha, e superfícies lisas e uniformes geram malhas imperfeitas.',
        en: 'Negative results documented: with a static camera the reconstruction fails, and smooth, uniform surfaces produce flawed meshes.',
      },
    ],
    context: {
      pt: 'Bolsa PIBITI/CNPq na PUCPR, set/2025–ago/2026. É uma prova de conceito, validada em um caso clínico.',
      en: 'PIBITI/CNPq research grant at PUCPR, Sep 2025–Aug 2026. It is a proof of concept, validated on one clinical case.',
    },
    period: { pt: '2025–2026', en: '2025–2026' },
    team: { pt: 'Individual', en: 'Individual' },
    links: [
      {
        label: { pt: 'Ferramentas', en: 'Tools' },
        href: 'https://github.com/rpgouveia/pucpr-pibiti-wounds-project-tools',
      },
    ],
    status: { pt: 'Artigo em análise', en: 'Paper under review' },
  },
  {
    id: 'hort-ia',
    title: { pt: 'HortIA', en: 'HortIA' },
    summary: {
      pt: 'Módulo de IA para hortas comunitárias: recomenda o que plantar e responde dúvidas de cultivo, servido como API REST.',
      en: 'An AI module for community gardens that recommends what to plant and answers growing questions, served as a REST API.',
    },
    tags: ['Python', 'FastAPI', 'Pydantic', 'pytest', 'Docker'],
    problem: {
      pt: 'Quem cuida de uma horta comunitária raramente tem um agrônomo por perto. O HortIA é o módulo de IA de um app de gestão de hortas: identifica pragas por foto, recomenda cultivos, responde dúvidas e compara e prevê preços. Ele conversa com um back-end Java/Spring Boot por API REST.',
      en: 'People running a community garden rarely have an agronomist nearby. HortIA is the AI module of a garden management app: it spots pests in photos, recommends crops, answers questions, and compares and forecasts produce prices. It talks to a Java/Spring Boot back-end over a REST API.',
    },
    roleIntro: {
      pt: 'Criei a estrutura do projeto e fiquei com três partes:',
      en: 'I set up the project and owned three parts:',
    },
    role: [
      {
        pt: 'Base de conhecimento agronômico: 15 culturas, com janelas de plantio por região, pragas e consórcios. Cada registro cita a sua fonte.',
        en: 'Agronomic knowledge base: 15 crops, with planting windows by region, pests and companion planting. Every record cites its source.',
      },
      {
        pt: 'Motor de recomendação: do estudo das técnicas à decisão pela abordagem, à implementação, aos testes e ao roteiro de teste com usuários.',
        en: 'Recommendation engine: from the study of techniques and the choice of approach to the implementation, tests and user-testing script.',
      },
      {
        pt: 'Assistente conversacional: entende a pergunta, identifica as entidades, mantém o contexto da conversa sem guardar estado no servidor e responde citando a fonte.',
        en: "Conversational assistant: it understands the question, extracts entities, keeps the conversation's context without server-side state and answers with a citation.",
      },
    ],
    roleOutro: {
      pt: 'Também fiz o app de validação em Streamlit, usado nas sessões de teste.',
      en: 'I also built the Streamlit validation app used in the test sessions.',
    },
    highlights: [
      {
        pt: 'Recomendações explicáveis: cada cultura sugerida vem com os motivos, e cada cultura descartada vem com a razão (fora de época, mesma família da cultura anterior, etc.).',
        en: 'Explainable recommendations: every suggested crop comes with its reasons, and every excluded one with why (out of season, same family as the previous crop, and so on).',
      },
      {
        pt: 'O mesmo motor atende a API e o assistente, então as respostas nunca se contradizem.',
        en: 'The API and the assistant share one engine, so their answers never contradict each other.',
      },
      {
        pt: 'Quando não tem segurança na resposta, o assistente sinaliza que a dúvida deve ir para um extensionista.',
        en: 'When it is unsure, the assistant flags that the question should go to an agricultural extension officer.',
      },
    ],
    context: {
      pt: 'Projeto da PUCPR, grupo de 5, out–nov/2026.',
      en: 'PUCPR project, team of 5, Oct–Nov 2026.',
    },
    period: { pt: '2026', en: '2026' },
    team: { pt: 'Grupo de 5', en: 'Team of 5' },
    teamNote: {
      pt: 'Visão computacional, privacidade (LGPD), previsão e comparação de preços, contratos da API e Docker ficaram com os colegas.',
      en: 'Teammates handled computer vision, privacy (LGPD), price forecasting and comparison, API contracts and Docker.',
    },
    links: [{ label: { pt: 'Repositório', en: 'Repository' }, href: 'https://github.com/rpgouveia/hort-ia' }],
  },
  {
    id: 'open-flights',
    title: { pt: 'Open Flights App', en: 'Open Flights App' },
    summary: {
      pt: 'A malha aérea mundial como um grafo: rotas mais curtas e aeroportos mais centrais, com todos os algoritmos escritos à mão.',
      en: "The world's air network as a graph: shortest routes and most central airports, with every algorithm written by hand.",
    },
    tags: ['Python', 'Grafos', 'Streamlit'],
    problem: {
      pt: 'Qual é o caminho mais curto entre dois aeroportos? Quais aeroportos seguram a malha aérea? O app responde essas perguntas com os dados abertos do OpenFlights: 7.698 aeroportos e 36.906 rotas, modelados como um grafo direcionado com distâncias em km calculadas pela fórmula de Haversine.',
      en: 'What is the shortest path between two airports? Which airports hold the network together? The app answers these questions with OpenFlights open data: 7,698 airports and 36,906 routes, modeled as a directed graph with distances in km from the Haversine formula.',
    },
    roleIntro: {
      pt: 'Escrevi o núcleo, sem nenhuma biblioteca pronta de grafos:',
      en: 'The core, with no off-the-shelf graph library:',
    },
    role: [
      { pt: 'a estrutura de grafo com lista de adjacência;', en: 'the graph structure, with adjacency lists;' },
      { pt: 'o carregamento dos dados do OpenFlights;', en: 'the OpenFlights data loader;' },
      { pt: 'a leitura e gravação de grafos no formato Pajek;', en: 'reading and writing graphs in Pajek format;' },
      { pt: 'o gerador de grafos aleatórios;', en: 'the random graph generator;' },
      { pt: 'os testes e a documentação.', en: 'the tests and documentation.' },
    ],
    highlights: [
      {
        pt: 'Dijkstra com fila de prioridade (heap), escolhido depois de começar pela versão O(n²), que é lenta num grafo esparso deste tamanho.',
        en: 'Dijkstra with a priority queue (heap), chosen after starting with the O(n²) version, which is slow on a sparse graph this size.',
      },
      {
        pt: 'Centralidade de proximidade e de intermediação, conectividade, caminho euleriano e detecção de ciclos.',
        en: 'Closeness and betweenness centrality, connectivity, Eulerian paths and cycle detection.',
      },
      {
        pt: 'Interface web em Streamlit para buscar rotas e explorar a análise.',
        en: 'A Streamlit web interface to search routes and explore the analysis.',
      },
    ],
    context: {
      pt: 'Disciplina de Teoria dos Grafos na PUCPR, em dupla, jun/2026.',
      en: 'Graph Theory course at PUCPR, pair project, Jun 2026.',
    },
    period: { pt: '2026', en: '2026' },
    team: { pt: 'Dupla', en: 'Pair' },
    teamNote: {
      pt: 'A interface em Streamlit e a visualização no Gephi ficaram com o colega, Ângelo Piovezan.',
      en: 'My teammate, Ângelo Piovezan, built the Streamlit interface and the Gephi visualization.',
    },
    links: [
      { label: { pt: 'Demo ao vivo', en: 'Live demo' }, href: 'https://open-flights-app-demo.streamlit.app/' },
      { label: { pt: 'Repositório', en: 'Repository' }, href: 'https://github.com/rpgouveia/open-flights-app' },
    ],
  },
  {
    id: 'hadoop-spark',
    title: { pt: 'Transações financeiras: Hadoop vs. Spark', en: 'Financial transactions: Hadoop vs. Spark' },
    summary: {
      pt: 'Cerca de 500 mil transações analisadas em Hadoop MapReduce e em Spark, incluindo um pipeline de detecção de risco de fraude.',
      en: 'About 500k transactions analyzed with Hadoop MapReduce and with Spark, including a fraud-risk detection pipeline.',
    },
    tags: ['Java', 'Hadoop', 'Spark', 'Spark SQL', 'Maven'],
    problem: {
      pt: 'Como escolher entre paradigmas de processamento distribuído? O projeto implementou as mesmas análises de cerca de 500 mil transações financeiras três vezes: em Hadoop MapReduce, em Spark com RDDs e em Spark SQL com DataFrames.',
      en: 'How do you choose between distributed processing paradigms? The project implemented the same analyses of about 500k financial transactions three times: in Hadoop MapReduce, in Spark with RDDs and in Spark SQL with DataFrames.',
    },
    roleIntro: { pt: 'Minha parte:', en: 'My part:' },
    role: [
      {
        pt: 'Montei a estrutura dos dois projetos (Maven, dependências, logging).',
        en: 'I set up both projects (Maven, dependencies, logging).',
      },
      {
        pt: 'No Hadoop: a maior parte das rotinas intermediárias, com Custom Writables e Combiners, e os pipelines avançados de análise de risco e de categorias por período do dia, com jobs encadeados.',
        en: 'In Hadoop: most of the intermediate routines, with custom Writables and combiners, and the advanced risk-analysis and time-of-day pipelines, built as chained jobs.',
      },
      {
        pt: 'No Spark: o pipeline de detecção de fraude e as categorias por período, nas duas APIs, e a maior parte da versão em Spark SQL.',
        en: 'In Spark: the fraud detection pipeline and the time-of-day analysis in both APIs, plus most of the Spark SQL version.',
      },
    ],
    highlights: [
      {
        pt: 'Pipeline de fraude em 3 etapas: extrai 13 métricas de comportamento por cliente e calcula um risk score ponderado a partir de 7 fatores de risco.',
        en: 'A 3-stage fraud pipeline: it extracts 13 behavioral metrics per client and computes a weighted risk score from 7 risk factors.',
      },
      {
        pt: 'A mesma análise que exigiu 2 jobs MapReduce encadeados, com arquivo intermediário em disco, virou 4 transformações em memória no Spark.',
        en: 'An analysis that took 2 chained MapReduce jobs, with an intermediate file on disk, became 4 in-memory transformations in Spark.',
      },
      {
        pt: '20 implementações no Spark (10 rotinas × 2 APIs), o que permite comparar as abordagens lado a lado.',
        en: '20 Spark implementations (10 routines × 2 APIs), so the approaches can be compared side by side.',
      },
    ],
    context: {
      pt: 'Disciplina de Big Data na PUCPR, em dupla, set–nov/2025.',
      en: 'Big Data course at PUCPR, pair project, Sep–Nov 2025.',
    },
    period: { pt: '2025', en: '2025' },
    team: { pt: 'Dupla', en: 'Pair' },
    teamNote: {
      pt: 'O colega, Victor Tamezava, ficou com as rotinas de comportamento de clientes, risco de comerciantes e RFM, e com a maior parte da versão em RDD.',
      en: 'My teammate, Victor Tamezava, built the client behavior, merchant risk and RFM routines, and most of the RDD version.',
    },
    links: [
      {
        label: { pt: 'Repositório Hadoop', en: 'Hadoop repository' },
        href: 'https://github.com/rpgouveia/bigdata_hadoop_financial_transaction_analysis',
      },
      {
        label: { pt: 'Repositório Spark', en: 'Spark repository' },
        href: 'https://github.com/rpgouveia/bigdata_spark_financial_transaction_analysis',
      },
    ],
  },
]
