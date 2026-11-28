export interface Lesson {
  id: string
  title: string
  available: boolean
}

export interface Module {
  id: string
  title: string
  description: string
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'info'
  videoId?: string // id do vídeo no YouTube
  lessons: Lesson[]
}

export const sqlJourney: Module[] = [
  {
    id: 'sql-basico',
    title: 'SQL Básico',
    description: 'O que é um banco de dados, tabelas e o seu primeiro SELECT.',
    color: 'primary',
    videoId: 'vm5PZmgsnV8',
    lessons: [
      { id: 'sql-intro-01', title: 'Comandos básicos', available: true },
      { id: 'sql-intro-02', title: 'Selecionando colunas', available: false },
      { id: 'sql-intro-03', title: 'Filtrando dados', available: false },
      { id: 'sql-intro-04', title: 'Ordenando resultados', available: false },
      { id: 'sql-intro-05', title: 'Desafio: SELECT completo', available: false },
    ],
  },
  {
    id: 'manipulacao',
    title: 'Manipulação de Dados',
    description: 'Inserir, atualizar e remover registros.',
    color: 'success',
    videoId: 'r3sg4Bwa4Nc',
    lessons: [
      { id: 'dml-01', title: 'INSERT', available: false },
      { id: 'dml-02', title: 'UPDATE', available: false },
      { id: 'dml-03', title: 'DELETE', available: false },
      { id: 'dml-04', title: 'Transações seguras', available: false },
      { id: 'dml-05', title: 'Desafio: manipulação', available: false },
      { id: 'dml-06', title: 'Desafio: estoque e auditoria', available: false },
    ],
  },
  {
    id: 'where-avancado',
    title: 'WHERE Avançado',
    description: 'Filtros com AND, OR, IN, BETWEEN, LIKE e NULL.',
    color: 'warning',
    videoId: '_a-e3x4P8JI',
    lessons: [
      { id: 'where-01', title: 'AND, OR e NOT', available: false },
      { id: 'where-02', title: 'IN e BETWEEN', available: false },
      { id: 'where-03', title: 'LIKE e IS NULL', available: false },
      { id: 'where-04', title: 'Comparações e funções', available: false },
      { id: 'where-05', title: 'Desafio: filtros', available: false },
    ],
  },
  {
    id: 'tabelas',
    title: 'Gerenciamento de Tabelas',
    description: 'Criar e alterar tabelas, tipos de dados e chaves.',
    color: 'info',
    videoId: 'LOU50S-UUzs',
    lessons: [
      { id: 'ddl-01', title: 'CREATE TABLE', available: false },
      { id: 'ddl-02', title: 'Chaves primárias', available: false },
      { id: 'ddl-03', title: 'ALTER e DROP', available: false },
      { id: 'ddl-04', title: 'Relacionamentos', available: false },
      { id: 'ddl-05', title: 'Desafio: modele seu banco', available: false },
      { id: 'ddl-06', title: 'Índices e performance', available: false },
      { id: 'ddl-07', title: 'Desafio: schema completo', available: false },
    ],
  },
  {
    id: 'join',
    title: 'JOIN',
    description: 'Combinar dados de várias tabelas.',
    color: 'secondary',
    videoId: '-8QAt5AyPQw',
    lessons: [
      { id: 'join-01', title: 'INNER JOIN', available: false },
      { id: 'join-02', title: 'LEFT JOIN', available: false },
      { id: 'join-03', title: 'Aliases e múltiplos JOINs', available: false },
      { id: 'join-04', title: 'JOIN com agregações', available: false },
      { id: 'join-05', title: 'Desafio final', available: false },
      { id: 'join-06', title: 'Desafio: relatório comercial', available: false },
    ],
  },
]
