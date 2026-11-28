-- Quantidades variáveis de atividades: Manipulação (6), Tabelas (7) e JOIN (6).

insert into public.lessons (id, module_id, title, description, sort_order, xp_reward, estimated_minutes, available) values
  ('dml-06', 'manipulacao', 'Desafio: estoque e auditoria', 'Atualizações em lote com filtros seguros e rastreabilidade.', 5, 180, 15, false),
  ('ddl-06', 'tabelas', 'Índices e performance', 'Índices, planos de execução e buscas eficientes.', 5, 150, 13, false),
  ('ddl-07', 'tabelas', 'Desafio: schema completo', 'Modele uma tabela pronta para receber dados.', 6, 190, 16, false),
  ('join-06', 'join', 'Desafio: relatório comercial', 'Use JOIN e agregações para calcular o ticket médio.', 5, 240, 20, false)
on conflict (id) do update set
  module_id = excluded.module_id,
  title = excluded.title,
  description = excluded.description,
  sort_order = excluded.sort_order,
  xp_reward = excluded.xp_reward,
  estimated_minutes = excluded.estimated_minutes,
  available = excluded.available;

delete from public.exercises
where lesson_id in ('dml-06', 'ddl-06', 'ddl-07', 'join-06');

insert into public.exercises (id, lesson_id, type, position, payload) values
  ('dml-06-choice', 'dml-06', 'multiple-choice', 0, $$
    {"title":"Operação segura","question":"O que devemos fazer antes de um UPDATE em produção?","options":[{"id":"a","label":"Remover o WHERE","value":"Remover o WHERE","correct":false},{"id":"b","label":"Conferir o SELECT com o mesmo filtro","value":"Conferir o SELECT com o mesmo filtro","correct":true},{"id":"c","label":"Usar DROP TABLE","value":"Usar DROP TABLE","correct":false},{"id":"d","label":"Duplicar os dados","value":"Duplicar os dados","correct":false}],"explanation":"Testar o filtro com SELECT confirma as linhas afetadas."}
  $$::jsonb),
  ('dml-06-text', 'dml-06', 'text-completion', 1, $$
    {"title":"Auditoria","question":"Complete o verbo que registra uma alteração.","content":"Uma tabela de auditoria pode {{blank}} quem fez a mudança.","answer":"REGISTRAR","acceptedAnswers":["registrar","logar"],"explanation":"Auditoria permite rastrear alterações importantes."}
  $$::jsonb),
  ('dml-06-code', 'dml-06', 'code-completion', 2, $$
    {"language":"sql","title":"Reajuste de estoque","question":"Atualize produtos com estoque abaixo de 40.","code":"UPDATE products SET stock = stock + 5 WHERE stock {{blank}} 40;","answer":"<","explanation":"< seleciona estoques abaixo de 40."}
  $$::jsonb),
  ('dml-06-writing', 'dml-06', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: reposição em lote","question":"Aumente em 5 o estoque de todos os produtos com estoque menor que 40.","instructions":["Use UPDATE.","Aplique stock + 5.","Filtre os produtos abaixo de 40."],"initialCode":"UPDATE products\nSET stock = stock + 5\nWHERE stock ","solutionQuery":"UPDATE products SET stock = stock + 5 WHERE stock < 40","explanation":"Você aplicou uma atualização em lote com um filtro seguro."}
  $$::jsonb),

  ('ddl-06-choice', 'ddl-06', 'multiple-choice', 0, $$
    {"title":"Busca rápida","question":"Qual objeto ajuda a acelerar buscas em uma coluna?","options":[{"id":"a","label":"VIEW","value":"VIEW","correct":false},{"id":"b","label":"INDEX","value":"INDEX","correct":true},{"id":"c","label":"TRIGGER","value":"TRIGGER","correct":false},{"id":"d","label":"SEQUENCE","value":"SEQUENCE","correct":false}],"explanation":"Índices organizam referências para localizar valores com eficiência."}
  $$::jsonb),
  ('ddl-06-text', 'ddl-06', 'text-completion', 1, $$
    {"title":"Plano de execução","question":"Complete o comando que mostra como uma consulta será executada.","content":"Para analisar uma consulta, usamos EXPLAIN {{blank}}.","answer":"QUERY PLAN","acceptedAnswers":["query plan"],"explanation":"EXPLAIN QUERY PLAN ajuda a investigar desempenho."}
  $$::jsonb),
  ('ddl-06-code', 'ddl-06', 'code-completion', 2, $$
    {"language":"sql","title":"Criando índice","question":"Crie um índice para busca por email.","code":"CREATE {{blank}} idx_users_email ON users(email);","answer":"INDEX","acceptedAnswers":["index"],"explanation":"CREATE INDEX cria uma estrutura de busca."}
  $$::jsonb),
  ('ddl-06-writing', 'ddl-06', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: índice de usuários","question":"Crie idx_users_email para a coluna email.","instructions":["Use CREATE INDEX.","Nomeie o índice idx_users_email.","Aponte para users(email)."],"initialCode":"CREATE INDEX idx_users_email\nON users(email);","solutionQuery":"CREATE INDEX idx_users_email ON users(email)","explanation":"Um índice bem escolhido melhora buscas frequentes."}
  $$::jsonb),

  ('ddl-07-choice', 'ddl-07', 'multiple-choice', 0, $$
    {"title":"Schema","question":"O que um schema representa?","options":[{"id":"a","label":"Uma única linha","value":"Uma única linha","correct":false},{"id":"b","label":"A estrutura organizada do banco","value":"A estrutura organizada do banco","correct":true},{"id":"c","label":"Somente um índice","value":"Somente um índice","correct":false},{"id":"d","label":"Um valor calculado","value":"Um valor calculado","correct":false}],"explanation":"Schema reúne tabelas, relações, restrições e objetos."}
  $$::jsonb),
  ('ddl-07-text', 'ddl-07', 'text-completion', 1, $$
    {"title":"Consistência","question":"Complete a restrição que garante que um valor exista.","content":"Para impedir ausência de valor, usamos {{blank}}.","answer":"NOT NULL","acceptedAnswers":["not null"],"explanation":"NOT NULL protege campos essenciais."}
  $$::jsonb),
  ('ddl-07-code', 'ddl-07', 'code-completion', 2, $$
    {"language":"sql","title":"Tabela de eventos","question":"Complete a chave primária da tabela.","code":"CREATE TABLE events (id INTEGER {{blank}}, name TEXT NOT NULL);","answer":"PRIMARY KEY","acceptedAnswers":["primary key"],"explanation":"A chave identifica cada evento."}
  $$::jsonb),
  ('ddl-07-writing', 'ddl-07', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: tabela de eventos","question":"Crie events com id como chave, name obrigatório e created_at textual.","instructions":["Defina id como PRIMARY KEY.","Torne name obrigatório.","Adicione created_at TEXT."],"initialCode":"CREATE TABLE events (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  created_at TEXT\n);","solutionQuery":"CREATE TABLE events (id INTEGER PRIMARY KEY, name TEXT NOT NULL, created_at TEXT)","explanation":"Você encerrou DDL modelando uma tabela pronta para receber dados."}
  $$::jsonb),

  ('join-06-choice', 'join-06', 'multiple-choice', 0, $$
    {"title":"Relatório comercial","question":"Qual função calcula a quantidade de pedidos?","options":[{"id":"a","label":"SUM","value":"SUM","correct":false},{"id":"b","label":"COUNT","value":"COUNT","correct":true},{"id":"c","label":"AVG","value":"AVG","correct":false},{"id":"d","label":"COALESCE","value":"COALESCE","correct":false}],"explanation":"COUNT conta linhas ou valores não nulos."}
  $$::jsonb),
  ('join-06-text', 'join-06', 'text-completion', 1, $$
    {"title":"Média","question":"Complete a função usada para calcular um valor médio.","content":"Para calcular o ticket médio, usamos {{blank}}.","answer":"AVG","acceptedAnswers":["avg"],"explanation":"AVG retorna a média dos valores."}
  $$::jsonb),
  ('join-06-code', 'join-06', 'code-completion', 2, $$
    {"language":"sql","title":"Agrupando clientes","question":"Complete a cláusula de agrupamento.","code":"SELECT u.name, AVG(o.total) FROM users u JOIN orders o ON u.id = o.user_id {{blank}} u.id;","answer":"GROUP BY","acceptedAnswers":["group by"],"explanation":"GROUP BY cria uma métrica por usuário."}
  $$::jsonb),
  ('join-06-writing', 'join-06', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: ticket médio","question":"Calcule o ticket médio de cada usuário que possui pedidos.","instructions":["Use INNER JOIN.","Calcule AVG(o.total).","Agrupe por usuário.","Ordene pela média decrescente."],"initialCode":"SELECT u.name, AVG(o.total) AS average_order\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id\nGROUP BY ","solutionQuery":"SELECT u.name, AVG(o.total) AS average_order FROM users u INNER JOIN orders o ON u.id = o.user_id GROUP BY u.id, u.name ORDER BY average_order DESC","explanation":"Você transformou JOINs em um relatório comercial acionável."}
  $$::jsonb);
