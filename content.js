/*
  ============================================================
  ALL THE CONTENT OF THE SITE LIVES IN THIS FILE.
  ============================================================
  To update the site, edit the lists below and save.
  Text that appears in three languages uses this pattern:
      { en: "English", pt: "Português", es: "Español" }
  If you leave a translation out, the English text is shown.

  Quick recipes
  - New publication:  copy one block in `publications`, change it.
  - New event/talk:   copy one block in `events` (date as "YYYY-MM-DD").
  - New course:       add a line to a group in `teaching`.
  - Open a study:     add a block to `studies` (see the example there).
*/

window.SITE = {

  /* ---------------- Profile ---------------- */
  person: {
    name: "Ana Flávia Boeing Marcelino",
    role: {
      en: "MA Student in Spanish Linguistics",
      pt: "Mestranda em Linguística Hispânica",
      es: "Estudiante de maestría en Lingüística Hispánica"
    },
    org: "University of Illinois Urbana-Champaign",
    place: "Urbana, IL, USA",
    email: "afb9@illinois.edu",
    office: "SLCL, Room 4024, 707 S Mathews Ave, Urbana, IL 61801",
    booking: "https://bookings.cloud.microsoft/bookwithme/user/3293c28dae484f0694e0e55be496d528@illinois.edu/meetingtype/TAl1DnVCzEKqvJWdqY22qw2?anonymous&ismsaljsauthenabled&ep=mlink",
    photo: "images/portrait.jpg",
    cv: "files/cv-ana-flavia-boeing-marcelino.pdf",
    links: [
      { label: "ORCID", url: "https://orcid.org/0000-0002-7418-8312" },
      { label: "Lattes", url: "http://lattes.cnpq.br/4928510630725341" },
      { label: "Illinois profile", url: "https://spanport.illinois.edu/directory/profile/afb9" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/ana-fl%C3%A1via-boeing-marcelino-668b0216a/" }
    ]
  },

  tagline: {
    en: "Teaching languages through tasks",
    pt: "Ensinar línguas por meio de tarefas",
    es: "Enseñar lenguas mediante tareas"
  },

  /* ---------------- Side panels: podcast player and book preview ---------------- */
  panels: {
    podcast: {
      title: { en: "UChicago Portuguese Podcast", pt: "UChicago Portuguese Podcast", es: "UChicago Portuguese Podcast" },
      text: { en: "Stories, voices and accents from Hyde Park and beyond. Press play to listen here.", pt: "Histórias, vozes e sotaques de Hyde Park e além. Aperte o play para ouvir aqui.", es: "Historias, voces y acentos de Hyde Park y más allá. Pulsa play para escuchar aquí." },
      embed: "https://open.spotify.com/embed/show/2Wl6AiujkenZTa6J87qjBM",
      link: "https://open.spotify.com/show/2Wl6AiujkenZTa6J87qjBM"
    },
    book: {
      title: { en: "A Cara do Brasil", pt: "A Cara do Brasil", es: "A Cara do Brasil" },
      text: { en: "An intermediate Portuguese textbook I wrote with Naiara Sales Araújo and Monica Panigassi Vicentini (EDUFMA, 2023). It is free to download.", pt: "Livro didático de português para estrangeiros, nível intermediário, que escrevi com Naiara Sales Araújo e Monica Panigassi Vicentini (EDUFMA, 2023). O download é gratuito.", es: "Un libro de texto de portugués de nivel intermedio que escribí con Naiara Sales Araújo y Monica Panigassi Vicentini (EDUFMA, 2023). Se puede descargar gratis." },
      cover: "https://edufma.ufma.br/wp-content/uploads/2026/05/capa-10-5.png",
      pdf: "https://edufma.ufma.br/wp-content/uploads/woocommerce_uploads/2023/04/A-Cara-do-Brasil-1.pdf",
      page: "https://www.edufma.ufma.br/index.php/produto/a-cara-do-brasil-portugues-para-estrangeiros/"
    }
  },

  /* ---------------- About ---------------- */
  about: {
    en: [
      "I am a Brazilian language teacher and researcher, currently an MA student in Spanish Linguistics at the University of Illinois Urbana-Champaign, where I teach Intermediate Spanish as instructor of record and work as a research assistant.",
      "I have taught Portuguese and English since 2014. My research looks at instructed second language acquisition, Brazilian Portuguese, Portuguese as a third language, and task-based language teaching (TBLT). As a classroom researcher, I care about the link between theory and practice, so that learning happens through meaningful use of the language. Cultural and extracurricular activities are always part of how I teach.",
      "From 2022 to 2026 I was a Visiting Research Associate and the Brazilian Leitora at the University of Chicago. There I led the Portuguese branch of a domain analysis for global business communication, organized cultural events, served as a teaching assistant in Portuguese courses, and created a student podcast with Chicago's Brazilian community."
    ],
    pt: [
      "Sou professora e pesquisadora brasileira de línguas. Atualmente faço mestrado em Linguística Hispânica na University of Illinois Urbana-Champaign, onde dou aulas de espanhol intermediário como professora responsável e atuo como assistente de pesquisa.",
      "Ensino português e inglês desde 2014. Minha pesquisa trata de aquisição de segunda língua em contexto instrucional, português brasileiro, português como terceira língua e ensino de línguas por tarefas (TBLT). Como pesquisadora de sala de aula, valorizo a conexão entre teoria e prática, para que a aprendizagem aconteça pelo uso significativo da língua. Atividades culturais e extracurriculares estão sempre presentes na minha prática.",
      "De 2022 a 2026 fui Pesquisadora Visitante Associada e Leitora brasileira na University of Chicago. Lá coordenei a parte de português de uma análise de domínio sobre comunicação empresarial global, organizei eventos culturais, atuei como assistente de ensino em disciplinas de português e criei um podcast com estudantes e a comunidade brasileira de Chicago."
    ],
    es: [
      "Soy profesora e investigadora brasileña de lenguas. Actualmente soy estudiante de maestría en Lingüística Hispánica en la University of Illinois Urbana-Champaign, donde enseño español intermedio como instructora responsable y trabajo como asistente de investigación.",
      "Enseño portugués e inglés desde 2014. Mi investigación se centra en la adquisición de segundas lenguas en contexto instruccional, el portugués brasileño, el portugués como tercera lengua y la enseñanza de lenguas mediante tareas (TBLT). Como investigadora de aula, valoro la conexión entre teoría y práctica, para que el aprendizaje ocurra a través del uso significativo de la lengua. Las actividades culturales y extracurriculares siempre forman parte de mi práctica.",
      "De 2022 a 2026 fui Investigadora Visitante Asociada y Lectora brasileña en la University of Chicago. Allí dirigí la parte de portugués de un análisis de dominio sobre comunicación empresarial global, organicé eventos culturales, fui asistente de docencia en cursos de portugués y creé un pódcast con estudiantes y la comunidad brasileña de Chicago."
    ]
  },

  interests: [
    { en: "Instructed SLA", pt: "Aquisição de L2 em contexto instrucional", es: "Adquisición de L2 en contexto instruccional" },
    { en: "Brazilian Portuguese", pt: "Português brasileiro", es: "Portugués brasileño" },
    { en: "Portuguese as an L3", pt: "Português como L3", es: "Portugués como L3" },
    { en: "Task-Based Language Teaching", pt: "Ensino de línguas por tarefas", es: "Enseñanza de lenguas mediante tareas" }
  ],

  /* ---------------- CV: positions and education ---------------- */
  positions: [
    {
      years: "2026–",
      title: { en: "MA Student in Spanish Linguistics, Instructor of Record (SPAN 201) and Research Assistant", pt: "Mestranda em Linguística Hispânica, professora responsável (SPAN 201) e assistente de pesquisa", es: "Estudiante de maestría en Lingüística Hispánica, instructora responsable (SPAN 201) y asistente de investigación" },
      org: "Department of Spanish & Portuguese, University of Illinois Urbana-Champaign"
    },
    {
      years: "2022–2026",
      title: { en: "Visiting Research Associate and Brazilian Leitora", pt: "Pesquisadora Visitante Associada e Leitora brasileira", es: "Investigadora Visitante Asociada y Lectora brasileña" },
      org: "University of Chicago · Programa Leitorado, Instituto Guimarães Rosa"
    },
    {
      years: "2020–2022",
      title: { en: "Outreach and Social Media Coordinator", pt: "Coordenadora de divulgação e redes sociais", es: "Coordinadora de divulgación y redes sociales" },
      org: "TBLT Language Learning Task Bank · International Association for TBLT"
    },
    {
      years: "2021–2022",
      title: { en: "Portuguese and English Teacher; Coordinator of the Language Center", pt: "Professora de português e inglês; coordenadora do Centro de Línguas", es: "Profesora de portugués e inglés; coordinadora del Centro de Lenguas" },
      org: "Instituto Federal Catarinense (IFC), Fraiburgo campus"
    },
    {
      years: "2016–2021",
      title: { en: "Pedagogical Coordinator, Teacher and Materials Designer", pt: "Coordenadora pedagógica, professora e elaboradora de materiais", es: "Coordinadora pedagógica, profesora y diseñadora de materiales" },
      org: "Portuguese as a Host Language for Immigrants and Refugees (PLAM), UFSC"
    },
    {
      years: "2017–2019",
      title: { en: "Licensed Evaluator, CELPE-BRAS proficiency exam", pt: "Avaliadora credenciada do exame CELPE-BRAS", es: "Evaluadora acreditada del examen CELPE-BRAS" },
      org: "NUPLE – Portuguese Research and Education Center, UFSC"
    }
  ],

  education: [
    {
      years: "2020",
      title: { en: "M.A. in English Linguistic and Literary Studies", pt: "Mestrado em Estudos Linguísticos e Literários em Inglês", es: "Maestría en Estudios Lingüísticos y Literarios en Inglés" },
      org: "Federal University of Santa Catarina (UFSC), Brazil",
      note: "TBLT and Portuguese as a Host Language: analyzing learners' oral performance in terms of Outcome Achievement and investigating the task implementation process through the learners' and the teacher's perspectives"
    },
    {
      years: "2018",
      title: { en: "B.A. in English Teaching, Literature and Translation", pt: "Licenciatura em Letras Inglês: ensino, literatura e tradução", es: "Licenciatura en Inglés: enseñanza, literatura y traducción" },
      org: "Federal University of Santa Catarina (UFSC), Brazil"
    }
  ],

  memberships: [
    { en: "AQUILES research group on language acquisition", pt: "Grupo de pesquisa AQUILES sobre aquisição de línguas", es: "Grupo de investigación AQUILES sobre adquisición de lenguas" },
    { en: "American Organization of Teachers of Portuguese (AOTP)", pt: "American Organization of Teachers of Portuguese (AOTP)", es: "American Organization of Teachers of Portuguese (AOTP)" },
    { en: "American Council on the Teaching of Foreign Languages (ACTFL)", pt: "American Council on the Teaching of Foreign Languages (ACTFL)", es: "American Council on the Teaching of Foreign Languages (ACTFL)" },
    { en: "International Association for Task-Based Language Teaching (IATBLT)", pt: "International Association for Task-Based Language Teaching (IATBLT)", es: "International Association for Task-Based Language Teaching (IATBLT)" }
  ],

  /* ---------------- Research & projects ---------------- */
  projects: [
    {
      years: "2022–2026",
      where: "University of Chicago",
      title: { en: "Domain Analysis for Global Business Communication", pt: "Análise de domínio para a comunicação empresarial global", es: "Análisis de dominio para la comunicación empresarial global" },
      summary: {
        en: "A team of six professors of Portuguese, Spanish, Chinese, German, French and ESL mapping the knowledge, skills and abilities that Economics and Business Economics undergraduates need to work in a global language, from entry-level to mid-career. The results feed into the design of language tests and courses that fit that domain.",
        pt: "Uma equipe de seis professores de português, espanhol, chinês, alemão, francês e inglês mapeando os conhecimentos, habilidades e capacidades de que estudantes de Economia e Economia Empresarial precisam para atuar em uma língua global, do nível de entrada à meia carreira. Os resultados orientam o desenho de testes e cursos de línguas adequados a esse domínio.",
        es: "Un equipo de seis profesores de portugués, español, chino, alemán, francés e inglés que mapea los conocimientos, destrezas y habilidades que necesitan los estudiantes de Economía y Economía Empresarial para trabajar en una lengua global, desde el nivel inicial hasta la mitad de su carrera. Los resultados orientan el diseño de exámenes y cursos de lenguas adecuados a ese dominio."
      }
    },
    {
      years: "2025",
      where: "University of Chicago",
      image: "images/podcast-cover.jpg",
      panel: "podcast",
      title: { en: "UChicago Portuguese Podcast", pt: "UChicago Portuguese Podcast", es: "UChicago Portuguese Podcast" },
      summary: {
        en: "Stories, voices and accents from Hyde Park and beyond. Students in the Portuguese program interviewed members of Chicago's Brazilian and Lusophone community over 12 episodes, planned and recorded as part of their coursework.",
        pt: "Histórias, vozes e sotaques de Hyde Park e além. Estudantes do programa de português entrevistaram membros da comunidade brasileira e lusófona de Chicago em 12 episódios, planejados e gravados como parte das disciplinas.",
        es: "Historias, voces y acentos de Hyde Park y más allá. Estudiantes del programa de portugués entrevistaron a miembros de la comunidad brasileña y lusófona de Chicago en 12 episodios, planificados y grabados como parte de sus cursos."
      },
      links: [
        { label: { en: "Listen on Spotify", pt: "Ouça no Spotify", es: "Escuchar en Spotify" }, url: "https://open.spotify.com/show/2Wl6AiujkenZTa6J87qjBM" },
        { label: { en: "Pedagogy talk slides", pt: "Slides da palestra pedagógica", es: "Diapositivas de la charla pedagógica" }, url: "https://docs.google.com/presentation/d/1adOoRND2PrKrnRFZp1KAsmnYKROp5_kV/edit?usp=sharing" },
        { label: { en: "AI-enhanced lesson plan", pt: "Plano de aula com IA", es: "Plan de clase con IA" }, url: "https://sites.google.com/view/podcasting-br-portuguese-class/ana-flavia-bm" }
      ],
      episodes: [
        "The Portuguese Program at UChicago: Why a Podcast?",
        "Raquel, a public lawyer from all over Brazil: How's life in Chicago?",
        "Andrés, Argentine-Canadian: Why does he speak Portuguese in Chicago?",
        "Mel, born in the U.S. with a striking Carioca accent.",
        "Rodrigo, a Brazilian economist: From Rio and MIT to teaching at UChicago.",
        "Artur, from São Paulo to Saint Louis: Psychology, Statistics, and hand gestures?",
        "Ariani, founder of MOSTRA: 15 years of Brazilian film in Chicago.",
        "Breno, a Brazilian Risk Analyst: Why UChicago grads want his job?",
        "William, from Rio to UChicago: Economics, writing, and soccer.",
        "Plínio, from Brazil to a PhD in the U.S.: Education, life choices, and future paths.",
        "Jorgina, owner of Sinhá: The story behind Chicago's oldest Brazilian restaurant.",
        "Behind the Scenes: How to build a podcast with students and community?"
      ]
    },
    {
      years: "",
      where: "Leitoras in the USA",
      title: { en: "Portuguese teaching e-book", pt: "E-book para o ensino de português", es: "E-book para la enseñanza del portugués" },
      summary: {
        en: "A collaborative e-book of Portuguese teaching materials written with fellow Brazilian Leitoras at universities in the United States.",
        pt: "Um e-book colaborativo de materiais didáticos de português, escrito com outras Leitoras brasileiras em universidades dos Estados Unidos.",
        es: "Un e-book colaborativo de materiales didácticos de portugués, escrito con otras Lectoras brasileñas en universidades de Estados Unidos."
      }
    },
    {
      years: "2016–2021",
      where: "Federal University of Santa Catarina",
      title: { en: "Portuguese as a Host Language for immigrants and refugees (PLAM)", pt: "Português como Língua de Acolhimento para imigrantes e refugiados (PLAM)", es: "Portugués como Lengua de Acogida para inmigrantes y refugiados (PLAM)" },
      summary: {
        en: "A university outreach project offering Portuguese classes to forcibly displaced people in Florianópolis. I coordinated the teaching, taught, and designed task-based materials, and my M.A. research came out of these classrooms.",
        pt: "Um projeto de extensão universitária que oferece aulas de português a pessoas em situação de deslocamento forçado em Florianópolis. Coordenei a parte pedagógica, dei aulas e elaborei materiais baseados em tarefas; minha pesquisa de mestrado nasceu dessas salas de aula.",
        es: "Un proyecto de extensión universitaria que ofrece clases de portugués a personas desplazadas forzosamente en Florianópolis. Coordiné la parte pedagógica, di clases y diseñé materiales basados en tareas; mi investigación de maestría surgió de esas aulas."
      }
    },
    {
      years: "2020–2022",
      where: "International Association for TBLT",
      title: { en: "TBLT Language Learning Task Bank", pt: "TBLT Language Learning Task Bank", es: "TBLT Language Learning Task Bank" },
      summary: {
        en: "An open database of peer-reviewed language learning tasks, ready to download and use in class. I led outreach and social media for the project.",
        pt: "Um banco aberto de tarefas de aprendizagem de línguas revisadas por pares, prontas para baixar e usar em aula. Fui responsável pela divulgação e pelas redes sociais do projeto.",
        es: "Una base de datos abierta de tareas de aprendizaje de lenguas revisadas por pares, listas para descargar y usar en clase. Estuve a cargo de la divulgación y las redes sociales del proyecto."
      },
      links: [
        { label: { en: "Visit the Task Bank", pt: "Acesse o Task Bank", es: "Visitar el Task Bank" }, url: "https://tblt.indiana.edu/" }
      ]
    },
    {
      years: "2022–2026",
      where: "University of Chicago",
      title: { en: "Cultural programming in Portuguese", pt: "Programação cultural em português", es: "Programación cultural en portugués" },
      summary: {
        en: "Workshops and cultural activities for the Portuguese program, an interview with the writer Felipe Franco Munhoz with CLAS and the Brazilian Consulate in Chicago, and \"UChicago no Consulado\" for the Minuto da Língua Portuguesa series.",
        pt: "Oficinas e atividades culturais para o programa de português, uma entrevista com o escritor Felipe Franco Munhoz com o CLAS e o Consulado do Brasil em Chicago, e o \"UChicago no Consulado\" para a série Minuto da Língua Portuguesa.",
        es: "Talleres y actividades culturales para el programa de portugués, una entrevista con el escritor Felipe Franco Munhoz con CLAS y el Consulado de Brasil en Chicago, y \"UChicago no Consulado\" para la serie Minuto da Língua Portuguesa."
      },
      links: [
        { label: { en: "Leitorado Chicago on Instagram (@leitoradochicago)", pt: "Leitorado Chicago no Instagram (@leitoradochicago)", es: "Leitorado Chicago en Instagram (@leitoradochicago)" }, url: "https://www.instagram.com/leitoradochicago/" }
      ]
    }
  ],

  /* ---------------- Publications (newest first is automatic) ----------------
     type: "article" | "book" | "chapter" | "interview"
     highlight: true puts a mark next to it                                      */
  publications: [
    {
      year: 2024, type: "article", highlight: true,
      authors: "Teló, C., Silveira, R., Marcelino, A. F. B., & O'Brien, M. G.",
      title: "Accent bias in professional evaluations: A conceptual replication study in Brazil",
      venue: "Applied Linguistics", details: "45(6), 1010–1029",
      doi: "10.1093/applin/amae042"
    },
    {
      year: 2023, type: "book", highlight: true,
      authors: "Araújo, N. S., Vicentini, M. P., & Marcelino, A. F. B.",
      title: "A Cara do Brasil: Português para estrangeiros",
      venue: "EDUFMA", details: "São Luís. E-book, 102 pages. Free download.",
      url: "https://www.edufma.ufma.br/index.php/produto/a-cara-do-brasil-portugues-para-estrangeiros/",
      preview: "book"
    },
    {
      year: 2023, type: "article", highlight: true,
      authors: "Marcelino, A. F. B., & Silva, L. da",
      title: "Questionar e subverter práticas colonialistas na sala de aula: a análise crítica de necessidades no ensino de Português como Língua de Acolhimento",
      venue: "Perspectiva", details: "41(1), 1–24",
      doi: "10.5007/2175-795X.2023.e92555"
    },
    {
      year: 2024, type: "chapter",
      authors: "Marcelino, A. F. B.",
      title: "Desatando os nós burocráticos do estabelecimento do primeiro Leitorado na Universidade de Chicago",
      venue: "3º Conecta Leitores: os 70 anos do Programa Leitorado",
      details: "In A. F. Martins et al. (Orgs.), v. 1, 257–269. Brasília: FUNAG"
    },
    {
      year: 2023, type: "chapter",
      authors: "Marcelino, A. F. B., & Silveira, R.",
      title: "Letras para além da universidade: o projeto de extensão Português como Língua de Acolhimento",
      venue: "Estudos Linguísticos e Internacionalização na Educação Superior: transdisciplinaridades, inovações e práxis",
      details: "In L. A. Chagas & J. P. P. Coelho (Orgs.). Cassilândia, MS: UEMS"
    },
    {
      year: 2022, type: "article",
      authors: "Marcelino, A. F. B.",
      title: "Currículo baseado em tarefas: uma proposta a partir de pesquisa-ação em ensino de Português como Língua de Acolhimento (PLAc)",
      venue: "Revista Veredas", details: "25(2), 321–342",
      doi: "10.34019/1982-2243.2021.v25.35807"
    },
    {
      year: 2021, type: "interview",
      authors: "D'ely, R. C. S. F., & Marcelino, A. F. B.",
      title: "Interviewing Professor Laura Gurzynski-Weiss from Indiana University about the TBLT Language Learning Task Bank",
      venue: "Ilha do Desterro", details: "74(3), 505–521",
      doi: "10.5007/2175-8026.2021.e79935"
    },
    {
      year: 2021, type: "article",
      authors: "Terres, M. L., Torres, M. C., & Marcelino, A. F. B.",
      title: "The impact of collaborative planning of an oral task on learners' language performance in an EFL context",
      venue: "Domínios de Lingu@gem", details: "15, 678–706",
      doi: "10.14393/DL47-v15n3a2021-3"
    },
    {
      year: 2020, type: "article",
      authors: "Marcelino, A. F. B., & D'ely, R. C. S. F.",
      title: "Analyzing the oral performance of Portuguese as a Host Language speakers through the Outcome Achievement measure",
      venue: "Revista da ABRALIN", details: "19(3), 825–851",
      doi: "10.25189/rabralin.v19i3.1751"
    }
  ],

  /* ---------------- Teaching ---------------- */
  teaching: [
    {
      group: { en: "University of Illinois Urbana-Champaign · Instructor of record", pt: "University of Illinois Urbana-Champaign · Professora responsável", es: "University of Illinois Urbana-Champaign · Instructora responsable" },
      courses: [
        { code: "SPAN 201", title: "Intermediate Spanish (Section X2)", years: "Fall 2026" }
      ]
    },
    {
      group: { en: "University of Chicago · Portuguese courses (teaching assistant)", pt: "University of Chicago · Disciplinas de português (assistente de ensino)", es: "University of Chicago · Cursos de portugués (asistente de docencia)" },
      courses: [
        { code: "PORT 101", title: "Elementary Portuguese I", years: "2022–2025" },
        { code: "PORT 102", title: "Elementary Portuguese II", years: "2023–2025" },
        { code: "PORT 103", title: "Elementary Portuguese III", years: "2023–2025" },
        { code: "PORT 122", title: "Portuguese for Spanish Speakers", years: "2022–2025" },
        { code: "PORT 141", title: "Portuguese for Speakers of Romance Languages", years: "2023–2025" },
        { code: "PORT 145", title: "Portuguese for the Professions: Intensive Business Portuguese", years: "2023–2025" },
        { code: "PORT 201", title: "Intermediate Portuguese", years: "2022–2025" },
        { code: "PORT 205", title: "Cultures of the Lusophone World", years: "2023–2025" },
        { code: "PORT 206", title: "Advanced Speaking and Composition in Portuguese", years: "2023–2025" },
        { code: "PORT 215", title: "Advanced Portuguese", years: "2024–2025" },
        { code: "PORT 216", title: "Exploring the Lusophone World: New Perspectives in Portuguese Language and Culture", years: "2024" }
      ]
    },
    {
      group: { en: "University of Chicago · Languages Across the Curriculum", pt: "University of Chicago · Línguas no Currículo (LxC)", es: "University of Chicago · Lenguas en el Currículo (LxC)" },
      courses: [
        { code: "PORT 250", title: "Building a Nation: Brazilian Culture from Modernism to the Present", years: "Winter 2023" },
        { code: "PORT 250", title: "The Amazon: Literature, Culture, Environment", years: "Spring 2023" },
        { code: "LACS 25134", title: "Brazilian Portuguese Syntax: Identifying African Substrate Influence", years: "Spring 2024" }
      ]
    },
    {
      group: { en: "Brazil", pt: "Brasil", es: "Brasil" },
      courses: [
        { code: "IFC", title: "Portuguese and English for Brazilian students, Instituto Federal Catarinense", years: "2021–2022" },
        { code: "NUPLE", title: "Portuguese as a Foreign Language, beginner to advanced, UFSC", years: "2017–2021" },
        { code: "PLAM", title: "Portuguese as a Host Language for immigrants and refugees, UFSC", years: "2016–2021" }
      ]
    }
  ],

  teachingStatement: {
    en: "My classes are built around tasks: real things people need to do with a language, like interviewing someone, solving a problem together or presenting to an audience. Students learn grammar and vocabulary while using Portuguese for a purpose, and the class reaches beyond the classroom through events, guests and community projects such as the podcast.",
    pt: "Minhas aulas são construídas em torno de tarefas: coisas reais que as pessoas precisam fazer com a língua, como entrevistar alguém, resolver um problema em conjunto ou apresentar para um público. Os estudantes aprendem gramática e vocabulário usando o português com um propósito, e a aula vai além da sala por meio de eventos, convidados e projetos com a comunidade, como o podcast.",
    es: "Mis clases se construyen en torno a tareas: cosas reales que las personas necesitan hacer con una lengua, como entrevistar a alguien, resolver un problema en conjunto o presentar ante un público. Los estudiantes aprenden gramática y vocabulario usando el portugués con un propósito, y la clase va más allá del aula mediante eventos, invitados y proyectos con la comunidad, como el pódcast."
  },

  /* ---------------- Talks & events ----------------
     role: "talk" | "organizer" | "attended"                */
  /* ---------------- Videos and interviews (Talks & Media page) ----------------
     type: "youtube" (give the video id) or "spotify" (give the episode id) */
  gallery: [
    { src: "images/gallery/g01.jpg", caption: { en: "Teaching phrasal verbs to high school students with a memory game, IFC Fraiburgo", pt: "Ensinando phrasal verbs a alunos do ensino médio com um jogo da memória, IFC Fraiburgo", es: "Enseñando phrasal verbs a estudiantes de secundaria con un juego de memoria, IFC Fraiburgo" } },
    { src: "images/gallery/g02.jpg", caption: { en: "A student working on the Childhood Memories mural, IFC Fraiburgo", pt: "Aluna trabalhando no mural Childhood Memories, IFC Fraiburgo", es: "Una estudiante trabajando en el mural Childhood Memories, IFC Fraiburgo" } },
    { src: "images/gallery/g03.jpg", caption: { en: "Students with their Childhood Memories mural, IFC Fraiburgo", pt: "Alunos com o mural Childhood Memories, IFC Fraiburgo", es: "Estudiantes con su mural Childhood Memories, IFC Fraiburgo" } },
    { src: "images/gallery/g04.jpg", caption: { en: "Teaching about sports in Brazil, University of Chicago", pt: "Aula sobre esportes no Brasil, University of Chicago", es: "Clase sobre deportes en Brasil, University of Chicago" } },
    { src: "images/gallery/g05.jpg", caption: { en: "Carnaval masks workshop, University of Chicago", pt: "Oficina de máscaras de Carnaval, University of Chicago", es: "Taller de máscaras de Carnaval, University of Chicago" } },
    { src: "images/gallery/g06.jpg", caption: { en: "Final project presentation on teaching Portuguese with social media, NLRC, Michigan State University", pt: "Apresentação de projeto final sobre ensino de português com redes sociais, NLRC, Michigan State University", es: "Presentación del proyecto final sobre la enseñanza del portugués con redes sociales, NLRC, Michigan State University" } },
    { src: "images/gallery/g07.jpg", caption: { en: "E-poster on the CELPE-Bras exam and the OPI, ACTFL 2023, Chicago", pt: "E-pôster sobre o exame Celpe-Bras e o OPI, ACTFL 2023, Chicago", es: "E-póster sobre el examen Celpe-Bras y el OPI, ACTFL 2023, Chicago" } },
    { src: "images/gallery/g08.jpg", caption: { en: "Brazilian folklore workshop for Halloween, University of Chicago", pt: "Oficina de folclore brasileiro no Halloween, University of Chicago", es: "Taller de folclore brasileño en Halloween, University of Chicago" } },
    { src: "images/gallery/g09.jpg", caption: { en: "Students playing button soccer at a conversation table, University of Chicago", pt: "Alunos jogando futebol de botão numa mesa de conversação, University of Chicago", es: "Estudiantes jugando fútbol de botones en una mesa de conversación, University of Chicago" } },
    { src: "images/gallery/g10.jpg", caption: { en: "Guided visit to the exhibition Project a Black Planet at the Art Institute of Chicago, invited by the Consulate General of Brazil", pt: "Visita guiada à exposição Project a Black Planet no Art Institute of Chicago, a convite do Consulado-Geral do Brasil", es: "Visita guiada a la exposición Project a Black Planet en el Art Institute of Chicago, por invitación del Consulado General de Brasil" } },
    { src: "images/gallery/g11.jpg", caption: { en: "Brazilian culture, food and sports at International Night, Madero Middle School, Chicago", pt: "Cultura, comida e esportes do Brasil na International Night, Madero Middle School, Chicago", es: "Cultura, comida y deportes de Brasil en la International Night, Madero Middle School, Chicago" } },
    { src: "images/gallery/g12.jpg", caption: { en: "Mostra Brazilian Film Festival at the University of Chicago", pt: "Mostra de cinema brasileiro na University of Chicago", es: "Muestra de cine brasileño en la University of Chicago" } },
    { src: "images/gallery/g13.jpg", caption: { en: "Wall with photographs from the Museu do Futebol contest, University of Chicago", pt: "Mural com fotografias do concurso do Museu do Futebol, University of Chicago", es: "Mural con fotografías del concurso del Museu do Futebol, University of Chicago" } },
    { src: "images/gallery/g14.jpg", caption: { en: "Presenting at TEACHx, Northwestern University", pt: "Apresentação no TEACHx, Northwestern University", es: "Presentación en TEACHx, Northwestern University" } },
    { src: "images/gallery/g15.jpg", caption: { en: "Presenting at ACTFL 2025, New Orleans", pt: "Apresentação no ACTFL 2025, Nova Orleans", es: "Presentación en ACTFL 2025, Nueva Orleans" } },
    { src: "images/gallery/g16.jpg", caption: { en: "Speaking at the Chicago Language Summit, University of Chicago", pt: "Fala no Chicago Language Summit, University of Chicago", es: "Intervención en el Chicago Language Summit, University of Chicago" } },
    { src: "images/gallery/g17.jpg", caption: { en: "Presenting Designing Business Language Courses: A Domain Analysis Approach with colleagues, ACTFL 2025, New Orleans", pt: "Apresentação de Designing Business Language Courses: A Domain Analysis Approach com colegas, ACTFL 2025, Nova Orleans", es: "Presentación de Designing Business Language Courses: A Domain Analysis Approach con colegas, ACTFL 2025, Nueva Orleans" } },
    { src: "images/gallery/g18.jpg", caption: { en: "Meeting Consul General Benoni Belli and Deputy Consul Angélica Ambrosini to start the Leitorado in Chicago, 2022", pt: "Encontro com o Cônsul-Geral Benoni Belli e a Cônsul Adjunta Angélica Ambrosini para iniciar o Leitorado em Chicago, 2022", es: "Reunión con el Cónsul General Benoni Belli y la Cónsul Adjunta Angélica Ambrosini para iniciar el Leitorado en Chicago, 2022" } },
    { src: "images/gallery/g19.jpg", caption: { en: "Meeting poets at Conecta Leitores, Mozambique", pt: "Encontro com poetisas no Conecta Leitores, Moçambique", es: "Encuentro con poetas en el Conecta Leitores, Mozambique" } },
    { src: "images/gallery/g20.jpg", caption: { en: "At Conecta Leitores in Mozambique with my colleague Mônica Panigassi", pt: "No Conecta Leitores em Moçambique com a colega Mônica Panigassi", es: "En el Conecta Leitores en Mozambique con mi colega Mônica Panigassi" } },
    { src: "images/gallery/g21.jpg", caption: { en: "Talk with the Consul General of Brazil in Chicago, Sergio Toledo, University of Chicago", pt: "Conversa com o Cônsul-Geral do Brasil em Chicago, Sergio Toledo, University of Chicago", es: "Charla con el Cónsul General de Brasil en Chicago, Sergio Toledo, University of Chicago" } },
    { src: "images/gallery/g22.jpg", caption: { en: "Brazil's Independence Day celebration, Chicago Cultural Center, 2025", pt: "Celebração da Independência do Brasil, Chicago Cultural Center, 2025", es: "Celebración de la Independencia de Brasil, Chicago Cultural Center, 2025" } },
    { src: "images/gallery/g23.jpg", caption: { en: "Illinois Portuguese Language Connection 2022/23, University of Chicago", pt: "Illinois Portuguese Language Connection 2022/23, University of Chicago", es: "Illinois Portuguese Language Connection 2022/23, University of Chicago" } },
    { src: "images/gallery/g24.jpg", caption: { en: "Illinois Portuguese Language Connection 2026, University of Chicago", pt: "Illinois Portuguese Language Connection 2026, University of Chicago", es: "Illinois Portuguese Language Connection 2026, University of Chicago" } }
  ],

  media: [
    { type: "youtube", id: "cMhllxyxAUU", start: 7942, title: "Português para negócios a partir do mundo real: o que a análise de domínio revela sobre as competências exigidas em contextos profissionais lusófonos", source: "6º Conecta Leitores", year: "2026" },
    { type: "spotify", id: "6tfYv080DCY93qtJTfCZ9t", title: "Português para estrangeiros com Ana Flávia Boeing (T5 #47)", source: "Ô de Casa podcast", year: "2025", thumb: "images/ode-casa-t5-47.jpg" },
    { type: "youtube", id: "2yfOFMQVluU", title: "Análise de domínio e o ensino de Português para Fins Específicos em universidades estadunidenses", source: "Conecta Leitores", year: "2024" },
    { type: "youtube", id: "P2aht-wulj4", title: "Desatando os nós burocráticos do estabelecimento do primeiro Leitorado na Universidade de Chicago", source: "Conecta Leitores", year: "2023" },
    { type: "youtube", id: "9nAII4yte1I", title: "Minuto da Língua Portuguesa, episódio 6: Clarice Lispector", source: "Consulado-Geral do Brasil em Chicago", year: "2023" },
    { type: "youtube", id: "kxMTqWv3re8", title: "Minuto da Língua Portuguesa, episódio 4: Carolina de Jesus", source: "Consulado-Geral do Brasil em Chicago", year: "2023" },
    { type: "youtube", id: "m47jBw-WDQ4", title: "Live Consulado na sua Casa: Leitorado Guimarães Rosa, com Prof. Ana Flávia Boeing Marcelino", source: "Consulado-Geral do Brasil em Chicago", year: "2022" },
    { type: "youtube", id: "YoddYo7nGLs", title: "Vídeo Aula - Oficina PLAM 2020", source: "Ana Flávia Boeing Marcelino", year: "2020",
      note: {
        en: "Recorded while I was a master's student, teaching a section of a workshop for training teachers of Portuguese.",
        pt: "Gravada quando eu era aluna de mestrado, ministrando uma parte de uma oficina de formação de professores de português.",
        es: "Grabada cuando era estudiante de maestría, impartiendo una parte de un taller de formación de profesores de portugués."
      } }
  ],

  events: [
    {
      date: "2026-12-01", role: "talk",
      title: { en: "Português para negócios a partir do mundo real: o que a análise de domínio revela sobre as competências exigidas em contextos profissionais lusófonos" },
      place: "6º Conecta Leitores, online",
      url: "https://www.youtube.com/watch?v=cMhllxyxAUU&t=7942s"
    },
    {
      date: "2025-11-21", role: "talk",
      title: { en: "Designing Business Language Courses: A Domain Analysis Approach (with L. Zhang, C. Benert and S. Goutas)" },
      place: "ACTFL 2025 Convention, New Orleans"
    },
    {
      date: "2025-11-21", role: "talk",
      title: { en: "Virtual Reality as a Tool for Collaborative Language Learning in Portuguese" },
      place: "ACTFL 2025 Convention, New Orleans"
    },
    {
      date: "2025-10-29", role: "talk",
      title: { en: "Construindo um podcast de português na UChicago: ensino e comunidade" },
      place: "5º Conecta Leitores, online"
    },
    {
      date: "2025-08-01", role: "talk",
      title: { en: "Podcast como ferramenta de aprendizagem: desenvolvendo a fala espontânea em um ambiente autêntico (with A. M. Lima)" },
      place: "XIV EMEP, World Meeting on Portuguese Teaching (AOTP)"
    },
    {
      date: "2024-08-05", role: "talk",
      title: { en: "Análise de domínio e o ensino de Português para Fins Específicos: uma alternativa à queda no número de matrículas em universidades estadunidenses" },
      place: "4º Conecta Leitores, Maputo, Mozambique"
    },
    {
      date: "2023-11-17", role: "talk",
      title: { en: "The Brazilian oral proficiency CELPE-Bras exam in comparison to the OPI (e-poster)" },
      place: "ACTFL 2023 Convention, Chicago"
    },
    {
      date: "2023-08-04", role: "talk",
      title: { en: "O ensino de português no Programa Leitorado: recursos para a comunidade de ensino de PLA (with M. V. Panigassi)" },
      place: "XII EMEP (AOTP), Chicago"
    },
    {
      date: "2023-08-04", role: "talk",
      title: { en: "Expandindo nossos horizontes: Leitorado Guimarães Rosa da teoria à prática (with A. M. Lima)" },
      place: "XII EMEP (AOTP), Chicago"
    },
    {
      date: "2021-11-08", role: "talk",
      title: { en: "Reflexões sobre o ensino de Português como Língua de Acolhimento a imigrantes haitianos no contexto remoto: voz, autonomia e pertencimento" },
      place: "22º InPLA, São Paulo"
    },
    {
      date: "2021-11-10", role: "talk",
      title: { en: "Dando cara e cor à produção textual em inglês: portfólios digitais sobre destinos turísticos no Canva" },
      place: "XI Jornada de Elaboração de Materiais, Tecnologia e Aprendizagem, Santa Maria"
    },
    {
      date: "2021-08-15", role: "talk",
      title: { en: "Conducting needs analysis to design cycles of tasks to teach Portuguese as a Host Language to adult immigrants in Brazil (with R. C. S. F. D'Ely)" },
      place: "19th AILA World Congress, Groningen, Netherlands"
    },
    {
      date: "2021-06-08", role: "talk",
      title: { en: "Diálogos com o Projeto PLAM/UFSC – Português como Língua de Acolhimento (with R. Silveira)" },
      place: "1º Seminário da Cátedra Sérgio Vieira de Mello, UFSC, Florianópolis"
    },
    {
      date: "2026-05-14", role: "talk",
      title: { en: "From the Classroom to the Studio: Integrating Podcasting into Assignments (workshop with M. Ahmed)", pt: "From the Classroom to the Studio: Integrating Podcasting into Assignments (oficina com M. Ahmed)", es: "From the Classroom to the Studio: Integrating Podcasting into Assignments (taller con M. Ahmed)" },
      place: "TEACHx 2026, Northwestern University, Evanston",
      url: "https://teachx2026.sched.com/event/2LDnb"
    },
    {
      date: "2025-10-14", role: "talk",
      title: { en: "Pedagogy Talk: UChicago Portuguese Podcast, letting students take the lead", pt: "Palestra pedagógica: UChicago Portuguese Podcast, os estudantes no comando", es: "Charla pedagógica: UChicago Portuguese Podcast, los estudiantes al mando" },
      place: "Chicago Language Center, University of Chicago",
      url: "https://docs.google.com/presentation/d/1adOoRND2PrKrnRFZp1KAsmnYKROp5_kV/edit?usp=sharing"
    },
    {
      date: "2022-09", role: "organizer",
      title: { en: "Portuguese program at the student activities fair", pt: "Programa de português na feira de atividades estudantis", es: "Programa de portugués en la feria de actividades estudiantiles" },
      place: "University of Chicago"
    },
    {
      date: "2022-09-14", role: "attended",
      title: { en: "200 years of Brazilian Independence, hosted by the Consulate General of Brazil", pt: "200 anos da Independência do Brasil, evento do Consulado-Geral do Brasil", es: "200 años de la Independencia de Brasil, evento del Consulado General de Brasil" },
      place: "Newberry Library, Chicago"
    },
    {
      date: "2022-09", role: "attended",
      title: { en: "Language Assessment Research Conference (LARC 2022), with MwALT and ECOLT", pt: "Language Assessment Research Conference (LARC 2022), com MwALT e ECOLT", es: "Language Assessment Research Conference (LARC 2022), con MwALT y ECOLT" },
      place: "Chicago Language Center, University of Chicago"
    },
    {
      date: "2022-09", role: "attended",
      title: { en: "Conecta Leitores, 2nd edition (online)", pt: "Conecta Leitores, 2ª edição (online)", es: "Conecta Leitores, 2.ª edición (en línea)" },
      place: "Spain"
    },
    {
      date: "2022-09", role: "attended",
      title: { en: "Book launch with Felícia Winterle at Biblioteca PLH", pt: "Lançamento de livro com Felícia Winterle na Biblioteca PLH", es: "Presentación del libro de Felícia Winterle en la Biblioteca PLH" },
      place: "Chicago"
    }
  ],

  /* ---------------- Resources (kept from the Leitorado site) ---------------- */
  resources: [
    {
      heading: { en: "Teaching materials", pt: "Materiais didáticos", es: "Materiales didácticos" },
      items: [
        { label: "Portal do Professor de Português Língua Estrangeira / Língua Não Materna", url: "https://ppple.org" },
        { label: "Portal Brasil Digital – Língua Portuguesa e Literatura", url: "https://linguaportuguesa.digital" },
        { label: "Palavras ao Mar: História da Língua Portuguesa para Crianças", url: "https://linguaportuguesa.digital/documentos/palavras-ao-mar-historia-da-lingua-portuguesa-para-criancas/" },
        { label: "Glossário da Literatura Brasileira", url: "https://linguaportuguesa.digital/glossario/" },
        { label: "Navegando pelo Português de Herança (YouTube)", url: "https://www.youtube.com/playlist?list=PLesAHrWIVIzJQom-i2SMWoXF_qEdrYQme" },
        { label: "Palavra de Poeta (YouTube)", url: "https://youtube.com/playlist?list=PL3qkB8-Tfym5CmA2x8UYlP53ogGb8paVY" },
        { label: "Propostas Curriculares – FUNAG", url: "https://funag.gov.br/biblioteca-nova/produto/21-1153" },
        { label: "A Cara do Brasil (intermediate textbook)", url: "https://www.edufma.ufma.br/index.php/produto/a-cara-do-brasil-portugues-para-estrangeiros/" },
        { label: "PLURAL: Português Pluricêntrico", url: "https://escholarship.org/uc/item/9zs4s2p8" },
        { label: "Bate-Papo: an Introduction to Portuguese", url: "https://uw.pressbooks.pub/batepapo/" },
        { label: "TBLT Language Learning Task Bank – Portuguese tasks", url: "https://tblt.indiana.edu/tasks/index.html?tasks%5BrefinementList%5D%5Blanguages%5D%5B0%5D=Portuguese" },
        { label: "IILP – Instituto Internacional da Língua Portuguesa", url: "https://iilp.wordpress.com" },
        { label: "Portal da Língua Portuguesa", url: "http://www.portaldalinguaportuguesa.org" },
        { label: "Projeto ALiB – Atlas Linguístico do Brasil", url: "https://alib.ufba.br" },
        { label: "VOC – Vocabulário Ortográfico Comum da Língua Portuguesa", url: "https://voc.cplp.org" }
      ]
    },
    {
      heading: { en: "Women writers from northern Brazil", pt: "Escritoras nortistas", es: "Escritoras del norte de Brasil" },
      items: [
        { label: "Zara Maria Oliveira Barros (TO) – Doce de Buriti", url: "https://revista.unitins.br/index.php/editoraunitins/article/view/10074/5850" },
        { label: "Antologia Amazônia: O assobio da suinara", url: "https://www.selo-offflip.net/amazonia" },
        { label: "Julie Dorrico (RO) – Retomada", url: "https://latinamericanliteraturetoday.org/2021/05/retomada-reclaimed-julie-dorrico/" },
        { label: "Julie Dorrico – A literatura indígena: conhecendo outros brasis (TED)", url: "https://www.ted.com/talks/julie_dorrico_a_literatura_indigena_conhecendo_outros_brasis" },
        { label: "Monique Malcher (AM) – Flor de Gume", url: "https://www.barnesandnoble.com/w/flor-de-gume-monique-malcher/1137004775?ean=9786587113029" },
        { label: "Márcia Kambeba (AM) – O lugar do saber", url: "https://olma.org.br/wp-content/uploads/2020/06/olugardosaber.pdf" },
        { label: "Hellen Lirtêz (AC) – Uma rápida analogia entre o amor e o café", url: "https://agencia.ac.gov.br/uma-rapida-analogia-sobre-o-amor-e-o-cafe/" },
        { label: "Bruna Karipuna, Cláudia Flor de D'Maria e Lucia Tucuju (AP) – Guerreiras da Ancestralidade", url: "https://www.gov.br/funai/pt-br/centrais-de-conteudo/publicacoes/obra-literaria-guerreiras-da-ancestralidade" }
      ]
    },
    {
      heading: { en: "Halloween à brasileira: folklore", pt: "Halloween à brasileira: folclore", es: "Halloween a la brasileña: folclore" },
      items: [
        { label: "MultiRio – Diz a Lenda: Folclore brasileiro (flashcards)", url: "http://www.multirio.rj.gov.br/media/PDF/pdf_4251.pdf" },
        { label: "Lendas e Mitos do Brasil – UFMG", url: "http://www.letras.ufmg.br/site/e-livros/Lendas%20e%20Mitos%20do%20Brasil.pdf" },
        { label: "Série Juro que Vi – MultiRio (YouTube)", url: "https://www.youtube.com/playlist?list=PLPdaje007PViPghbE0LnLCrRGLTHcv79M" },
        { label: "Lendas – Belo Alter", url: "https://www.beloalter.com.br/pt-br/as-lendas" }
      ]
    },
    {
      heading: { en: "About Brazilian Portuguese", pt: "Sobre o português brasileiro", es: "Sobre el portugués brasileño" },
      items: [
        { label: "Castilho, A. T. (2017). A hora e a vez do português brasileiro. Museu da Língua Portuguesa.", url: "https://www.museudalinguaportuguesa.org.br/wp-content/uploads/2017/09/A-hora-e-a-vez-do-portugues-brasileiro.pdf" },
        { label: "Guimarães, E. (2005). A língua portuguesa no Brasil. Ciência e Cultura, 57(2), 24–28.", url: "http://cienciaecultura.bvs.br/scielo.php?script=sci_arttext&pid=S0009-67252005000200015&lng=en&nrm=iso" },
        { label: "Mendes, E. (2022). A presença dos países de língua portuguesa na internet. Ciberdúvidas.", url: "https://ciberduvidas.iscte-iul.pt/artigos/rubricas/lusofonias/a-presenca-dos-paises-de-lingua-portuguesa-na-internet/4784" }
      ]
    }
  ],

  /* ---------------- Work with me (students & participants) ---------------- */
  audiences: [
    {
      key: "pt", tag: "Português",
      title: { en: "Learning Portuguese", pt: "Aprender português", es: "Aprender portugués" },
      body: {
        en: "Brazilian Portuguese from your first class to advanced speaking and writing. I have taught courses for Spanish speakers, for speakers of other Romance languages, and Portuguese for business. I was also a licensed CELPE-BRAS evaluator, so I can help you understand what the proficiency exam asks for.",
        pt: "Português brasileiro da primeira aula até a fala e a escrita avançadas. Já ministrei cursos para falantes de espanhol, para falantes de outras línguas românicas e de português para negócios. Também fui avaliadora credenciada do CELPE-BRAS e posso ajudar você a entender o que o exame exige.",
        es: "Portugués brasileño desde la primera clase hasta la expresión oral y escrita avanzada. He impartido cursos para hispanohablantes, para hablantes de otras lenguas romances y de portugués para los negocios. También fui evaluadora acreditada del CELPE-BRAS, así que puedo ayudarte a entender lo que pide el examen."
      }
    },
    {
      key: "en", tag: "English",
      title: { en: "Learning English", pt: "Aprender inglês", es: "Aprender inglés" },
      body: {
        en: "I have taught English since 2014, at a federal institute and a university language center in Brazil. My classes focus on what you need to do in English, for study, work or travel, and build the language around it.",
        pt: "Ensino inglês desde 2014, em um instituto federal e em um centro de línguas universitário no Brasil. Minhas aulas partem do que você precisa fazer em inglês, para estudo, trabalho ou viagem, e constroem a língua a partir disso.",
        es: "Enseño inglés desde 2014, en un instituto federal y en un centro de lenguas universitario en Brasil. Mis clases parten de lo que necesitas hacer en inglés, para estudiar, trabajar o viajar, y construyen la lengua a partir de eso."
      }
    },
    {
      key: "es", tag: "Español",
      title: { en: "Learning Spanish", pt: "Aprender espanhol", es: "Aprender español" },
      body: {
        en: "I am an MA student in Spanish Linguistics and work with Spanish learners at Illinois. If you are learning Spanish, or Spanish and Portuguese together, book a time with me or write to me.",
        pt: "Sou mestranda em Linguística Hispânica e trabalho com estudantes de espanhol em Illinois. Se você aprende espanhol, ou espanhol e português juntos, marque um horário comigo ou me escreva.",
        es: "Soy estudiante de maestría en Lingüística Hispánica y trabajo con estudiantes de español en Illinois. Si aprendes español, o español y portugués a la vez, reserva una cita conmigo o escríbeme."
      }
    },
    {
      key: "research", tag: "Research",
      title: { en: "Taking part in research", pt: "Participar de pesquisas", es: "Participar en investigaciones" },
      body: {
        en: "I study how adults learn Portuguese and Spanish as additional languages, often as a third language, and how tasks help them speak. Studies usually involve a short task or interview and a questionnaire. Open studies are listed below with who can join and how long it takes.",
        pt: "Pesquiso como adultos aprendem português e espanhol como línguas adicionais, muitas vezes como terceira língua, e como as tarefas ajudam na fala. Os estudos costumam envolver uma tarefa curta ou entrevista e um questionário. Os estudos abertos aparecem abaixo, com quem pode participar e quanto tempo leva.",
        es: "Investigo cómo los adultos aprenden portugués y español como lenguas adicionales, a menudo como tercera lengua, y cómo las tareas los ayudan a hablar. Los estudios suelen incluir una tarea breve o una entrevista y un cuestionario. Los estudios abiertos aparecen abajo, con quién puede participar y cuánto tiempo lleva."
      }
    }
  ],

  /* Open research studies. Leave the list empty when nothing is recruiting.
     Example:
     {
       title: { en: "Speaking tasks in Portuguese as a third language" },
       who:   { en: "Adults who speak English and Spanish and are learning Portuguese" },
       time:  { en: "About 45 minutes, online" },
       url:   "https://forms.gle/..."   // sign-up form
     }
  */
  studies: [
    {
      title: { en: "Portuguese speakers in the United States", pt: "Falantes de português nos Estados Unidos", es: "Hablantes de portugués en Estados Unidos" },
      body: {
        en: "A study led by Prof. Silvina Montrul at the University of Illinois Urbana-Champaign, where I am a research assistant. We are studying Brazilians who moved to the US as adults and people who grew up speaking Portuguese at home in the US.",
        pt: "Um estudo coordenado pela Profa. Silvina Montrul na University of Illinois Urbana-Champaign, onde sou assistente de pesquisa. Estudamos brasileiros que vieram para os Estados Unidos já adultos e pessoas que cresceram falando português em casa nos Estados Unidos.",
        es: "Un estudio dirigido por la Prof. Silvina Montrul en la University of Illinois Urbana-Champaign, donde soy asistente de investigación. Estudiamos a brasileños que llegaron a Estados Unidos de adultos y a personas que crecieron hablando portugués en casa en Estados Unidos."
      },
      who: {
        en: "Adults 18 or older who moved from Brazil to the US as adults and have lived here for about 10 years or more, or who grew up speaking Portuguese at home in the US",
        pt: "Adultos com 18 anos ou mais que vieram do Brasil para os Estados Unidos já adultos e moram aqui há cerca de 10 anos ou mais, ou que cresceram falando português em casa nos Estados Unidos",
        es: "Adultos de 18 años o más que llegaron de Brasil a Estados Unidos de adultos y viven aquí desde hace unos 10 años o más, o que crecieron hablando portugués en casa en Estados Unidos"
      },
      time: {
        en: "A short online questionnaire (about 10 minutes), then an online session of about 2 hours with a few language tasks",
        pt: "Um questionário online curto (cerca de 10 minutos) e depois uma sessão online de cerca de 2 horas com algumas tarefas de língua",
        es: "Un cuestionario en línea breve (unos 10 minutos) y luego una sesión en línea de unas 2 horas con algunas tareas de lengua"
      },
      comp: { en: "$20 when you complete all tasks", pt: "US$ 20 ao concluir todas as tarefas", es: "20 dólares al completar todas las tareas" },
      steps: [
        { label: { en: "Read and sign the consent form", pt: "Leia e assine o termo de consentimento", es: "Lee y firma el formulario de consentimiento" }, url: "https://illinois.qualtrics.com/jfe/form/SV_6Y8RDHgUfK2vCN8" },
        { label: { en: "Fill out the language background questionnaire (about 10 minutes)", pt: "Responda ao questionário sobre seu histórico linguístico (cerca de 10 minutos)", es: "Completa el cuestionario sobre tu historial lingüístico (unos 10 minutos)" }, url: "https://illinois.qualtrics.com/jfe/form/SV_6Y8kXl6CYZAaalo" }
      ],
      after: { en: "After that, we will get in touch to schedule the online session.", pt: "Depois disso, entraremos em contato para agendar a sessão online.", es: "Después, nos pondremos en contacto para programar la sesión en línea." }
    }
  ]
};
