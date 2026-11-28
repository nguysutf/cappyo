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
      { id: 'sql-intro-02', title: 'Selecionando colunas', available: true },
      { id: 'sql-intro-03', title: 'Filtrando dados', available: true },
      { id: 'sql-intro-04', title: 'Ordenando resultados', available: true },
      { id: 'sql-intro-05', title: 'Desafio: SELECT completo', available: true },
    ],
  },
  {
    id: 'manipulacao',
    title: 'Manipulação de Dados',
    description: 'Inserir, atualizar e remover registros.',
    color: 'success',
    videoId: 'r3sg4Bwa4Nc',
    lessons: [
      { id: 'dml-01', title: 'INSERT', available: true },
      { id: 'dml-02', title: 'UPDATE', available: true },
      { id: 'dml-03', title: 'DELETE', available: true },
      { id: 'dml-04', title: 'Transações seguras', available: true },
      { id: 'dml-05', title: 'Desafio: manipulação', available: true },
      { id: 'dml-06', title: 'Desafio: estoque e auditoria', available: true },
    ],
  },
  {
    id: 'where-avancado',
    title: 'WHERE Avançado',
    description: 'Filtros com AND, OR, IN, BETWEEN, LIKE e NULL.',
    color: 'warning',
    videoId: '_a-e3x4P8JI',
    lessons: [
      { id: 'where-01', title: 'AND, OR e NOT', available: true },
      { id: 'where-02', title: 'IN e BETWEEN', available: true },
      { id: 'where-03', title: 'LIKE e IS NULL', available: true },
      { id: 'where-04', title: 'Comparações e funções', available: true },
      { id: 'where-05', title: 'Desafio: filtros', available: true },
    ],
  },
  {
    id: 'tabelas',
    title: 'Gerenciamento de Tabelas',
    description: 'Criar e alterar tabelas, tipos de dados e chaves.',
    color: 'info',
    videoId: 'LOU50S-UUzs',
    lessons: [
      { id: 'ddl-01', title: 'CREATE TABLE', available: true },
      { id: 'ddl-02', title: 'Chaves primárias', available: true },
      { id: 'ddl-03', title: 'ALTER e DROP', available: true },
      { id: 'ddl-04', title: 'Relacionamentos', available: true },
      { id: 'ddl-05', title: 'Desafio: modele seu banco', available: true },
      { id: 'ddl-06', title: 'Índices e performance', available: true },
      { id: 'ddl-07', title: 'Desafio: schema completo', available: true },
    ],
  },
  {
    id: 'join',
    title: 'JOIN',
    description: 'Combinar dados de várias tabelas.',
    color: 'secondary',
    videoId: '-8QAt5AyPQw',
    lessons: [
      { id: 'join-01', title: 'INNER JOIN', available: true },
      { id: 'join-02', title: 'LEFT JOIN', available: true },
      { id: 'join-03', title: 'Aliases e múltiplos JOINs', available: true },
      { id: 'join-04', title: 'JOIN com agregações', available: true },
      { id: 'join-05', title: 'Desafio final', available: true },
      { id: 'join-06', title: 'Desafio: relatório comercial', available: true },
    ],
  },
]