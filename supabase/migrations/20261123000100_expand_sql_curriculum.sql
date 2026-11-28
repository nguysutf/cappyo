-- Expansão da trilha: 5 lições por módulo, com exercícios variados.

insert into public.lessons (id, module_id, title, description, sort_order, xp_reward, estimated_minutes, available) values
  ('sql-intro-01', 'sql-basico', 'Comandos básicos', 'Seu primeiro SELECT, FROM e WHERE.', 0, 100, 8, true),
  ('sql-intro-02', 'sql-basico', 'Selecionando colunas', 'Projete colunas, use aliases e remova repetições.', 1, 100, 8, false),
  ('sql-intro-03', 'sql-basico', 'Filtrando dados', 'Encontre exatamente as linhas que você precisa.', 2, 110, 9, false),
  ('sql-intro-04', 'sql-basico', 'Ordenando resultados', 'Organize rankings com ORDER BY e LIMIT.', 3, 110, 9, false),
  ('sql-intro-05', 'sql-basico', 'Desafio: SELECT completo', 'Combine seleção, filtros e ordenação.', 4, 150, 12, false),
  ('dml-01', 'manipulacao', 'INSERT', 'Adicione novos registros com segurança.', 0, 110, 9, false),
  ('dml-02', 'manipulacao', 'UPDATE', 'Altere dados sem atingir linhas indevidas.', 1, 110, 9, false),
  ('dml-03', 'manipulacao', 'DELETE', 'Remova registros com filtros precisos.', 2, 110, 9, false),
  ('dml-04', 'manipulacao', 'Transações seguras', 'Use BEGIN, COMMIT e ROLLBACK.', 3, 130, 11, false),
  ('dml-05', 'manipulacao', 'Desafio: manipulação', 'Resolva um fluxo completo de DML.', 4, 160, 14, false),
  ('where-01', 'where-avancado', 'AND, OR e NOT', 'Combine condições para criar regras claras.', 0, 120, 10, false),
  ('where-02', 'where-avancado', 'IN e BETWEEN', 'Consulte listas e intervalos de valores.', 1, 120, 10, false),
  ('where-03', 'where-avancado', 'LIKE e IS NULL', 'Pesquise textos e trate valores ausentes.', 2, 120, 10, false),
  ('where-04', 'where-avancado', 'Comparações e funções', 'Use operadores inclusivos e COALESCE.', 3, 130, 11, false),
  ('where-05', 'where-avancado', 'Desafio: filtros', 'Traduza uma regra de negócio em SQL.', 4, 160, 14, false),
  ('ddl-01', 'tabelas', 'CREATE TABLE', 'Defina tabelas e tipos de dados.', 0, 130, 11, false),
  ('ddl-02', 'tabelas', 'Chaves primárias', 'Garanta identidade e obrigatoriedade.', 1, 130, 11, false),
  ('ddl-03', 'tabelas', 'ALTER e DROP', 'Evolua estruturas existentes.', 2, 130, 11, false),
  ('ddl-04', 'tabelas', 'Relacionamentos', 'Conecte tabelas com foreign keys.', 3, 140, 12, false),
  ('ddl-05', 'tabelas', 'Desafio: modele seu banco', 'Modele uma estrutura pronta para crescer.', 4, 170, 15, false),
  ('join-01', 'join', 'INNER JOIN', 'Combine linhas que possuem correspondência.', 0, 140, 12, false),
  ('join-02', 'join', 'LEFT JOIN', 'Preserve registros sem correspondência.', 1, 140, 12, false),
  ('join-03', 'join', 'Aliases e múltiplos JOINs', 'Leia consultas com várias tabelas.', 2, 150, 13, false),
  ('join-04', 'join', 'JOIN com agregações', 'Conte e some dados relacionados.', 3, 160, 14, false),
  ('join-05', 'join', 'Desafio final', 'Construa uma métrica completa de negócio.', 4, 220, 18, false)
on conflict (id) do update set
  module_id = excluded.module_id,
  title = excluded.title,
  description = excluded.description,
  sort_order = excluded.sort_order,
  xp_reward = excluded.xp_reward,
  estimated_minutes = excluded.estimated_minutes,
  available = excluded.available;

delete from public.exercises
where lesson_id in (
  'sql-intro-01', 'sql-intro-02', 'sql-intro-03', 'sql-intro-04', 'sql-intro-05',
  'dml-01', 'dml-02', 'dml-03', 'dml-04', 'dml-05',
  'where-01', 'where-02', 'where-03', 'where-04', 'where-05',
  'ddl-01', 'ddl-02', 'ddl-03', 'ddl-04', 'ddl-05',
  'join-01', 'join-02', 'join-03', 'join-04', 'join-05'
);

insert into public.exercises (id, lesson_id, type, position, payload) values
  ('sql-intro-01-choice', 'sql-intro-01', 'multiple-choice', 0, $$
    {"title":"Comando de consulta","question":"Qual comando usamos para consultar dados?","explanation":"SELECT recupera dados de uma ou mais tabelas.","options":[{"id":"a","label":"INSERT","value":"INSERT","correct":false},{"id":"b","label":"SELECT","value":"SELECT","correct":true},{"id":"c","label":"UPDATE","value":"UPDATE","correct":false},{"id":"d","label":"DELETE","value":"DELETE","correct":false}]}
  $$::jsonb),
  ('sql-intro-01-text', 'sql-intro-01', 'text-completion', 1, $$
    {"title":"Origem dos dados","question":"Complete a cláusula que indica a tabela consultada.","content":"Para ler dados de uma tabela, usamos a cláusula {{blank}}.","answer":"FROM","acceptedAnswers":["from"],"explanation":"FROM define a origem dos dados."}
  $$::jsonb),
  ('sql-intro-01-code', 'sql-intro-01', 'code-completion', 2, $$
    {"language":"sql","title":"Projetando colunas","question":"Selecione apenas o nome dos usuários.","code":"SELECT {{blank}} FROM users;","answer":"name","acceptedAnswers":["NAME","`name`","\"name\""],"explanation":"A coluna vem logo depois do SELECT."}
  $$::jsonb),
  ('sql-intro-01-writing', 'sql-intro-01', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: usuários ativos","question":"Retorne nome e e-mail dos usuários ativos.","instructions":["Use a tabela users.","Retorne somente name e email.","Filtre active = true."],"initialCode":"SELECT name, email\nFROM users\nWHERE ","solutionQuery":"SELECT name, email FROM users WHERE active = true","explanation":"Você combinou SELECT, FROM e WHERE."}
  $$::jsonb),

  ('sql-intro-02-choice', 'sql-intro-02', 'multiple-choice', 0, $$
    {"title":"Apelidos de coluna","question":"Qual palavra cria um apelido para uma coluna?","options":[{"id":"a","label":"AS","value":"AS","correct":true},{"id":"b","label":"BY","value":"BY","correct":false},{"id":"c","label":"ON","value":"ON","correct":false},{"id":"d","label":"IN","value":"IN","correct":false}],"explanation":"AS deixa o resultado mais legível."}
  $$::jsonb),
  ('sql-intro-02-text', 'sql-intro-02', 'text-completion', 1, $$
    {"title":"Valores únicos","question":"Complete o comando que remove repetições.","content":"Para retornar cada valor uma única vez, usamos {{blank}}.","answer":"DISTINCT","acceptedAnswers":["distinct"],"explanation":"DISTINCT elimina valores repetidos."}
  $$::jsonb),
  ('sql-intro-02-code', 'sql-intro-02', 'code-completion', 2, $$
    {"language":"sql","title":"Criando um alias","question":"Dê o alias user_name para name.","code":"SELECT name AS {{blank}} FROM users;","answer":"user_name","explanation":"O alias aparece no cabeçalho do resultado."}
  $$::jsonb),
  ('sql-intro-02-writing', 'sql-intro-02', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: resultado legível","question":"Retorne name como user_name e o e-mail de cada usuário.","instructions":["Use AS para renomear name.","Mantenha a coluna email."],"initialCode":"SELECT name AS user_name, email\nFROM users","solutionQuery":"SELECT name AS user_name, email FROM users","explanation":"Aliases deixam consultas prontas para relatórios."}
  $$::jsonb),

  ('sql-intro-03-choice', 'sql-intro-03', 'multiple-choice', 0, $$
    {"title":"Filtro de linhas","question":"Qual cláusula filtra as linhas retornadas?","options":[{"id":"a","label":"ORDER BY","value":"ORDER BY","correct":false},{"id":"b","label":"GROUP BY","value":"GROUP BY","correct":false},{"id":"c","label":"WHERE","value":"WHERE","correct":true},{"id":"d","label":"LIMIT","value":"LIMIT","correct":false}],"explanation":"WHERE aplica uma condição aos registros."}
  $$::jsonb),
  ('sql-intro-03-text', 'sql-intro-03', 'text-completion', 1, $$
    {"title":"Comparação numérica","question":"Complete o operador para buscar preços maiores que 50.","content":"SELECT * FROM products WHERE price {{blank}} 50;","answer":">","explanation":"O operador > significa maior que."}
  $$::jsonb),
  ('sql-intro-03-code', 'sql-intro-03', 'code-completion', 2, $$
    {"language":"sql","title":"Filtrando produtos","question":"Selecione produtos com preço maior que 50.","code":"SELECT * FROM products WHERE price {{blank}} 50;","answer":">","explanation":"Use > para comparar números."}
  $$::jsonb),
  ('sql-intro-03-writing', 'sql-intro-03', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: produtos premium","question":"Retorne título e preço dos produtos que custam mais de 50.","instructions":["Use products.","Retorne title e price.","Use uma condição maior que 50."],"initialCode":"SELECT title, price\nFROM products\nWHERE ","solutionQuery":"SELECT title, price FROM products WHERE price > 50","explanation":"WHERE transforma uma consulta ampla em uma resposta objetiva."}
  $$::jsonb),

  ('sql-intro-04-choice', 'sql-intro-04', 'multiple-choice', 0, $$
    {"title":"Ordenação","question":"Qual cláusula organiza o resultado?","options":[{"id":"a","label":"SORT BY","value":"SORT BY","correct":false},{"id":"b","label":"ORDER BY","value":"ORDER BY","correct":true},{"id":"c","label":"ARRANGE BY","value":"ARRANGE BY","correct":false},{"id":"d","label":"GROUP BY","value":"GROUP BY","correct":false}],"explanation":"ORDER BY organiza uma ou mais colunas."}
  $$::jsonb),
  ('sql-intro-04-text', 'sql-intro-04', 'text-completion', 1, $$
    {"title":"Ordem decrescente","question":"Complete para ordenar do maior para o menor.","content":"ORDER BY price {{blank}};","answer":"DESC","acceptedAnswers":["desc","descending"],"explanation":"DESC exibe os maiores valores primeiro."}
  $$::jsonb),
  ('sql-intro-04-code', 'sql-intro-04', 'code-completion', 2, $$
    {"language":"sql","title":"Ordem crescente","question":"Ordene produtos do menor para o maior preço.","code":"SELECT * FROM products ORDER BY price {{blank}};","answer":"ASC","acceptedAnswers":["asc","ascending"],"explanation":"ASC é a ordem crescente."}
  $$::jsonb),
  ('sql-intro-04-writing', 'sql-intro-04', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: ranking de preços","question":"Retorne os dois produtos mais caros.","instructions":["Ordene price do maior para o menor.","Limite o resultado a 2 linhas."],"initialCode":"SELECT title, price\nFROM products\nORDER BY price DESC\nLIMIT ","solutionQuery":"SELECT title, price FROM products ORDER BY price DESC LIMIT 2","explanation":"ORDER BY e LIMIT juntos criam rankings."}
  $$::jsonb),

  ('sql-intro-05-choice', 'sql-intro-05', 'multiple-choice', 0, $$
    {"title":"Limitar resultados","question":"Qual cláusula limita a quantidade de linhas?","options":[{"id":"a","label":"TOP","value":"TOP","correct":false},{"id":"b","label":"LIMIT","value":"LIMIT","correct":true},{"id":"c","label":"TAKE","value":"TAKE","correct":false},{"id":"d","label":"FIRST","value":"FIRST","correct":false}],"explanation":"No SQLite, LIMIT define quantas linhas serão retornadas."}
  $$::jsonb),
  ('sql-intro-05-text', 'sql-intro-05', 'text-completion', 1, $$
    {"title":"Origem","question":"Complete a consulta que lê usuários.","content":"SELECT name {{blank}} users;","answer":"FROM","acceptedAnswers":["from"],"explanation":"FROM conecta as colunas à tabela."}
  $$::jsonb),
  ('sql-intro-05-code', 'sql-intro-05', 'code-completion', 2, $$
    {"language":"sql","title":"Booleanos","question":"Busque usuários ativos.","code":"SELECT name FROM users WHERE active = {{blank}};","answer":"true","acceptedAnswers":["TRUE","1"],"explanation":"Em SQLite, true representa 1."}
  $$::jsonb),
  ('sql-intro-05-writing', 'sql-intro-05', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: ativos em ordem","question":"Liste os nomes dos usuários ativos em ordem alfabética.","instructions":["Filtre active = true.","Ordene name de forma crescente."],"initialCode":"SELECT name\nFROM users\nWHERE active = true\nORDER BY ","solutionQuery":"SELECT name FROM users WHERE active = true ORDER BY name ASC","explanation":"Você combinou seleção, filtro e ordenação."}
  $$::jsonb),

  ('dml-01-choice', 'dml-01', 'multiple-choice', 0, $$
    {"title":"Inserção","question":"Qual comando adiciona uma nova linha?","options":[{"id":"a","label":"INSERT INTO","value":"INSERT INTO","correct":true},{"id":"b","label":"ADD ROW","value":"ADD ROW","correct":false},{"id":"c","label":"CREATE ROW","value":"CREATE ROW","correct":false},{"id":"d","label":"PUSH INTO","value":"PUSH INTO","correct":false}],"explanation":"INSERT INTO adiciona registros."}
  $$::jsonb),
  ('dml-01-text', 'dml-01', 'text-completion', 1, $$
    {"title":"Valores","question":"Complete a cláusula que acompanha os dados inseridos.","content":"INSERT INTO products (title) {{blank}} ('SQL Starter');","answer":"VALUES","acceptedAnswers":["values"],"explanation":"VALUES recebe os valores das colunas."}
  $$::jsonb),
  ('dml-01-code', 'dml-01', 'code-completion', 2, $$
    {"language":"sql","title":"Novo produto","question":"Complete a inserção de um produto.","code":"INSERT INTO products (title, price, stock) {{blank}} ('SQL Starter', 29.9, 10);","answer":"VALUES","acceptedAnswers":["values"],"explanation":"A lista segue a ordem das colunas."}
  $$::jsonb),
  ('dml-01-writing', 'dml-01', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: cadastrar produto","question":"Insira SQL Starter com preço 29.9 e estoque 10.","instructions":["Insira uma linha em products.","Use os valores SQL Starter, 29.9 e 10."],"initialCode":"INSERT INTO products (title, price, stock)\nVALUES ","solutionQuery":"INSERT INTO products (title, price, stock) VALUES ('SQL Starter', 29.9, 10)","explanation":"INSERT transforma dados novos em registros."}
  $$::jsonb),

  ('dml-02-choice', 'dml-02', 'multiple-choice', 0, $$
    {"title":"Atualização","question":"Qual comando altera registros existentes?","options":[{"id":"a","label":"CHANGE","value":"CHANGE","correct":false},{"id":"b","label":"UPDATE","value":"UPDATE","correct":true},{"id":"c","label":"EDIT","value":"EDIT","correct":false},{"id":"d","label":"ALTER ROW","value":"ALTER ROW","correct":false}],"explanation":"UPDATE modifica valores de linhas existentes."}
  $$::jsonb),
  ('dml-02-text', 'dml-02', 'text-completion', 1, $$
    {"title":"Atribuição","question":"Complete a cláusula usada para definir novos valores.","content":"UPDATE products {{blank}} price = 99 WHERE id = 1;","answer":"SET","acceptedAnswers":["set"],"explanation":"SET informa quais colunas serão atualizadas."}
  $$::jsonb),
  ('dml-02-code', 'dml-02', 'code-completion', 2, $$
    {"language":"sql","title":"Reajuste seguro","question":"Aumente o preço em 10%.","code":"UPDATE products SET price = price * {{blank}} WHERE id = 1;","answer":"1.1","explanation":"Multiplicar por 1.1 acrescenta 10%."}
  $$::jsonb),
  ('dml-02-writing', 'dml-02', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: repor estoque","question":"Aumente em 10 unidades o estoque do produto 1.","instructions":["Altere products.","Use stock = stock + 10.","Filtre pelo id 1."],"initialCode":"UPDATE products\nSET stock = stock + 10\nWHERE ","solutionQuery":"UPDATE products SET stock = stock + 10 WHERE id = 1","explanation":"Uma condição WHERE evita atualizar a tabela inteira."}
  $$::jsonb),

  ('dml-03-choice', 'dml-03', 'multiple-choice', 0, $$
    {"title":"Exclusão","question":"Qual comando remove linhas?","options":[{"id":"a","label":"DROP ROW","value":"DROP ROW","correct":false},{"id":"b","label":"DELETE","value":"DELETE","correct":true},{"id":"c","label":"REMOVE TABLE","value":"REMOVE TABLE","correct":false},{"id":"d","label":"CLEAR","value":"CLEAR","correct":false}],"explanation":"DELETE remove linhas e preserva a tabela."}
  $$::jsonb),
  ('dml-03-text', 'dml-03', 'text-completion', 1, $$
    {"title":"Proteção","question":"Complete a cláusula que define quais linhas serão removidas.","content":"DELETE FROM products {{blank}} id = 3;","answer":"WHERE","acceptedAnswers":["where"],"explanation":"Sem WHERE, DELETE remove todas as linhas."}
  $$::jsonb),
  ('dml-03-code', 'dml-03', 'code-completion', 2, $$
    {"language":"sql","title":"Filtrando a remoção","question":"Remova produtos sem estoque.","code":"DELETE FROM products WHERE stock {{blank}} 0;","answer":"=","explanation":"A igualdade compara o estoque com zero."}
  $$::jsonb),
  ('dml-03-writing', 'dml-03', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: remover produto","question":"Remova o produto que possui id 3.","instructions":["Use DELETE FROM products.","Remova somente id = 3."],"initialCode":"DELETE FROM products\nWHERE ","solutionQuery":"DELETE FROM products WHERE id = 3","explanation":"Sempre confira o filtro antes de executar DELETE."}
  $$::jsonb),

  ('dml-04-choice', 'dml-04', 'multiple-choice', 0, $$
    {"title":"Transação","question":"Qual comando inicia uma transação explícita?","options":[{"id":"a","label":"START QUERY","value":"START QUERY","correct":false},{"id":"b","label":"BEGIN TRANSACTION","value":"BEGIN TRANSACTION","correct":true},{"id":"c","label":"OPEN DATABASE","value":"OPEN DATABASE","correct":false},{"id":"d","label":"SAVE TABLE","value":"SAVE TABLE","correct":false}],"explanation":"BEGIN agrupa alterações até COMMIT ou ROLLBACK."}
  $$::jsonb),
  ('dml-04-text', 'dml-04', 'text-completion', 1, $$
    {"title":"Confirmar","question":"Complete o comando que confirma uma transação.","content":"Para confirmar alterações, usamos {{blank}}.","answer":"COMMIT","acceptedAnswers":["commit"],"explanation":"COMMIT torna alterações permanentes."}
  $$::jsonb),
  ('dml-04-code', 'dml-04', 'code-completion', 2, $$
    {"language":"sql","title":"Iniciando transação","question":"Complete o comando de início.","code":"BEGIN {{blank}};","answer":"TRANSACTION","acceptedAnswers":["transaction"],"explanation":"BEGIN TRANSACTION explicita a intenção."}
  $$::jsonb),
  ('dml-04-writing', 'dml-04', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: atualização atômica","question":"Atualize o estoque do produto 2 dentro de uma transação e confirme.","instructions":["Use BEGIN TRANSACTION.","Atualize somente id = 2.","Finalize com COMMIT."],"initialCode":"BEGIN TRANSACTION;\nUPDATE products\nSET stock = 0\nWHERE id = 2;\n", "solutionQuery":"BEGIN TRANSACTION; UPDATE products SET stock = 0 WHERE id = 2; COMMIT;","explanation":"Transações protegem operações que precisam acontecer juntas."}
  $$::jsonb),

  ('dml-05-choice', 'dml-05', 'multiple-choice', 0, $$
    {"title":"DML","question":"Qual sequência representa inserir, alterar e remover?","options":[{"id":"a","label":"SELECT, WHERE, JOIN","value":"SELECT, WHERE, JOIN","correct":false},{"id":"b","label":"INSERT, UPDATE, DELETE","value":"INSERT, UPDATE, DELETE","correct":true},{"id":"c","label":"CREATE, ALTER, DROP","value":"CREATE, ALTER, DROP","correct":false},{"id":"d","label":"GROUP, ORDER, LIMIT","value":"GROUP, ORDER, LIMIT","correct":false}],"explanation":"INSERT, UPDATE e DELETE manipulam dados."}
  $$::jsonb),
  ('dml-05-text', 'dml-05', 'text-completion', 1, $$
    {"title":"Desfazer","question":"Complete o comando que desfaz uma transação.","content":"Se algo deu errado antes do COMMIT, usamos {{blank}}.","answer":"ROLLBACK","acceptedAnswers":["rollback"],"explanation":"ROLLBACK retorna ao estado anterior."}
  $$::jsonb),
  ('dml-05-code', 'dml-05', 'code-completion', 2, $$
    {"language":"sql","title":"Inserção final","question":"Complete o comando para cadastrar um produto.","code":"INSERT INTO products (title, price, stock) {{blank}} ('Query Pro', 79.9, 15);","answer":"VALUES","acceptedAnswers":["values"],"explanation":"VALUES completa o INSERT."}
  $$::jsonb),
  ('dml-05-writing', 'dml-05', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: fluxo completo","question":"Cadastre Query Pro e depois atualize seu estoque para 20.","instructions":["Execute INSERT e UPDATE.","Localize o produto pelo título."],"initialCode":"INSERT INTO products (title, price, stock)\nVALUES ('Query Pro', 79.9, 15);\nUPDATE products\nSET stock = 20\nWHERE ","solutionQuery":"INSERT INTO products (title, price, stock) VALUES ('Query Pro', 79.9, 15); UPDATE products SET stock = 20 WHERE title = 'Query Pro';","explanation":"Um fluxo DML combina criação e atualização."}
  $$::jsonb),

  ('where-01-choice', 'where-01', 'multiple-choice', 0, $$
    {"title":"Condições","question":"Qual operador exige que duas condições sejam verdadeiras?","options":[{"id":"a","label":"OR","value":"OR","correct":false},{"id":"b","label":"AND","value":"AND","correct":true},{"id":"c","label":"NOT","value":"NOT","correct":false},{"id":"d","label":"XOR","value":"XOR","correct":false}],"explanation":"AND exige que as duas condições sejam verdadeiras."}
  $$::jsonb),
  ('where-01-text', 'where-01', 'text-completion', 1, $$
    {"title":"Alternativas","question":"Complete o operador para aceitar uma condição ou outra.","content":"Use {{blank}} quando qualquer condição puder ser verdadeira.","answer":"OR","acceptedAnswers":["or"],"explanation":"OR amplia o conjunto de resultados."}
  $$::jsonb),
  ('where-01-code', 'where-01', 'code-completion', 2, $$
    {"language":"sql","title":"Combinando filtros","question":"Busque produtos caros e com estoque.","code":"WHERE price > 50 {{blank}} stock > 30","answer":"AND","acceptedAnswers":["and"],"explanation":"AND combina filtros obrigatórios."}
  $$::jsonb),
  ('where-01-writing', 'where-01', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: estoque premium","question":"Liste produtos com preço maior que 50 e estoque maior que 30.","instructions":["Use duas condições.","Combine-as com AND.","Retorne title e price."],"initialCode":"SELECT title, price\nFROM products\nWHERE price > 50\n  AND ","solutionQuery":"SELECT title, price FROM products WHERE price > 50 AND stock > 30","explanation":"Filtros compostos expressam regras de negócio."}
  $$::jsonb),

  ('where-02-choice', 'where-02', 'multiple-choice', 0, $$
    {"title":"Lista de valores","question":"Qual operador verifica se um valor está em uma lista?","options":[{"id":"a","label":"IN","value":"IN","correct":true},{"id":"b","label":"LIST","value":"LIST","correct":false},{"id":"c","label":"ANY OF","value":"ANY OF","correct":false},{"id":"d","label":"MATCH","value":"MATCH","correct":false}],"explanation":"IN evita repetir vários ORs."}
  $$::jsonb),
  ('where-02-text', 'where-02', 'text-completion', 1, $$
    {"title":"Intervalos","question":"Complete o operador para buscar valores entre dois limites.","content":"Use {{blank}} para consultar um intervalo inclusivo.","answer":"BETWEEN","acceptedAnswers":["between"],"explanation":"BETWEEN inclui os dois limites."}
  $$::jsonb),
  ('where-02-code', 'where-02', 'code-completion', 2, $$
    {"language":"sql","title":"IDs selecionados","question":"Busque os produtos 1 e 3.","code":"SELECT * FROM products WHERE id {{blank}} (1, 3);","answer":"IN","acceptedAnswers":["in"],"explanation":"IN recebe uma lista entre parênteses."}
  $$::jsonb),
  ('where-02-writing', 'where-02', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: faixa de preços","question":"Liste produtos com preço entre 40 e 90, inclusive.","instructions":["Use BETWEEN.","Considere os limites 40 e 90."],"initialCode":"SELECT title\nFROM products\nWHERE price ","solutionQuery":"SELECT title FROM products WHERE price BETWEEN 40 AND 90","explanation":"BETWEEN funciona bem para preços, datas e pontuações."}
  $$::jsonb),

  ('where-03-choice', 'where-03', 'multiple-choice', 0, $$
    {"title":"Busca textual","question":"Qual operador pesquisa um padrão de texto?","options":[{"id":"a","label":"LIKE","value":"LIKE","correct":true},{"id":"b","label":"TEXT","value":"TEXT","correct":false},{"id":"c","label":"CONTAINS","value":"CONTAINS","correct":false},{"id":"d","label":"SEARCH","value":"SEARCH","correct":false}],"explanation":"LIKE usa curingas como %."}
  $$::jsonb),
  ('where-03-text', 'where-03', 'text-completion', 1, $$
    {"title":"Valores ausentes","question":"Complete a expressão para encontrar valores nulos.","content":"Para verificar ausência de valor, escrevemos coluna {{blank}}.","answer":"IS NULL","acceptedAnswers":["is null"],"explanation":"NULL não deve ser comparado com =."}
  $$::jsonb),
  ('where-03-code', 'where-03', 'code-completion', 2, $$
    {"language":"sql","title":"Padrão de nome","question":"Busque títulos que começam com Curso.","code":"SELECT * FROM products WHERE title {{blank}} 'Curso%';","answer":"LIKE","acceptedAnswers":["like"],"explanation":"% representa qualquer sequência de caracteres."}
  $$::jsonb),
  ('where-03-writing', 'where-03', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: busca por texto","question":"Encontre produtos que contenham SQL no título.","instructions":["Use LIKE.","Procure SQL em qualquer posição."],"initialCode":"SELECT title\nFROM products\nWHERE title LIKE ","solutionQuery":"SELECT title FROM products WHERE title LIKE '%SQL%'","explanation":"LIKE cria buscas flexíveis."}
  $$::jsonb),

  ('where-04-choice', 'where-04', 'multiple-choice', 0, $$
    {"title":"Limite inclusivo","question":"Qual operador inclui o próprio valor na comparação?","options":[{"id":"a","label":">","value":">","correct":false},{"id":"b","label":">=","value":">=","correct":true},{"id":"c","label":"=>","value":"=>","correct":false},{"id":"d","label":"==","value":"==","correct":false}],"explanation":">= significa maior ou igual."}
  $$::jsonb),
  ('where-04-text', 'where-04', 'text-completion', 1, $$
    {"title":"Valores substitutos","question":"Qual função substitui NULL por um valor padrão?","content":"A função {{blank}} pode substituir valores nulos.","answer":"COALESCE","acceptedAnswers":["coalesce"],"explanation":"COALESCE retorna o primeiro valor não nulo."}
  $$::jsonb),
  ('where-04-code', 'where-04', 'code-completion', 2, $$
    {"language":"sql","title":"Preço mínimo","question":"Busque produtos a partir de 59.9.","code":"SELECT * FROM products WHERE price {{blank}} 59.9;","answer":">=","explanation":"Use uma comparação inclusiva."}
  $$::jsonb),
  ('where-04-writing', 'where-04', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: faixa superior","question":"Liste produtos a partir de 59.9, do mais caro para o mais barato.","instructions":["Use >= 59.9.","Ordene price com DESC."],"initialCode":"SELECT title, price\nFROM products\nWHERE price >= 59.9\nORDER BY ","solutionQuery":"SELECT title, price FROM products WHERE price >= 59.9 ORDER BY price DESC","explanation":"Comparação e ordenação deixam o resultado pronto para análise."}
  $$::jsonb),

  ('where-05-choice', 'where-05', 'multiple-choice', 0, $$
    {"title":"Precedência","question":"O que agrupa condições complexas?","options":[{"id":"a","label":"Vírgulas","value":"Vírgulas","correct":false},{"id":"b","label":"Parênteses","value":"Parênteses","correct":true},{"id":"c","label":"Ponto e vírgula","value":"Ponto e vírgula","correct":false},{"id":"d","label":"Aspas simples","value":"Aspas simples","correct":false}],"explanation":"Parênteses deixam a intenção explícita."}
  $$::jsonb),
  ('where-05-text', 'where-05', 'text-completion', 1, $$
    {"title":"Negação","question":"Complete o operador que inverte uma condição.","content":"Para negar uma condição, usamos {{blank}}.","answer":"NOT","acceptedAnswers":["not"],"explanation":"NOT inverte verdadeiro e falso."}
  $$::jsonb),
  ('where-05-code', 'where-05', 'code-completion', 2, $$
    {"language":"sql","title":"Usuários não inativos","question":"Complete a condição de negação.","code":"SELECT name FROM users WHERE {{blank}} active;","answer":"NOT","acceptedAnswers":["not"],"explanation":"NOT pode vir antes de uma expressão booleana."}
  $$::jsonb),
  ('where-05-writing', 'where-05', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: nomes com A","question":"Liste usuários ativos cujo nome começa com A.","instructions":["Combine active = true com LIKE.","Use o padrão A%."],"initialCode":"SELECT name\nFROM users\nWHERE active = true\n  AND name LIKE ","solutionQuery":"SELECT name FROM users WHERE active = true AND name LIKE 'A%'","explanation":"Você traduziu uma regra de negócio em filtros SQL."}
  $$::jsonb),

  ('ddl-01-choice', 'ddl-01', 'multiple-choice', 0, $$
    {"title":"Nova tabela","question":"Qual comando cria uma tabela?","options":[{"id":"a","label":"MAKE TABLE","value":"MAKE TABLE","correct":false},{"id":"b","label":"CREATE TABLE","value":"CREATE TABLE","correct":true},{"id":"c","label":"NEW TABLE","value":"NEW TABLE","correct":false},{"id":"d","label":"BUILD TABLE","value":"BUILD TABLE","correct":false}],"explanation":"CREATE TABLE define uma nova estrutura."}
  $$::jsonb),
  ('ddl-01-text', 'ddl-01', 'text-completion', 1, $$
    {"title":"Tipos numéricos","question":"Qual tipo representa números inteiros?","content":"Para IDs sem casas decimais, use {{blank}}.","answer":"INTEGER","acceptedAnswers":["integer","int"],"explanation":"INTEGER representa números inteiros."}
  $$::jsonb),
  ('ddl-01-code', 'ddl-01', 'code-completion', 2, $$
    {"language":"sql","title":"Definindo colunas","question":"Complete o tipo do ID.","code":"CREATE TABLE courses (id {{blank}} PRIMARY KEY, title TEXT);","answer":"INTEGER","acceptedAnswers":["integer","int"],"explanation":"IDs normalmente usam INTEGER."}
  $$::jsonb),
  ('ddl-01-writing', 'ddl-01', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: criar tabela","question":"Crie lessons_demo com id inteiro obrigatório e title textual obrigatório.","instructions":["Crie lessons_demo.","Use id INTEGER PRIMARY KEY.","Use title TEXT NOT NULL."],"initialCode":"CREATE TABLE IF NOT EXISTS lessons_demo (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL\n);","solutionQuery":"CREATE TABLE IF NOT EXISTS lessons_demo (id INTEGER PRIMARY KEY, title TEXT NOT NULL)","explanation":"Uma boa tabela começa com tipos e regras claras."}
  $$::jsonb),

  ('ddl-02-choice', 'ddl-02', 'multiple-choice', 0, $$
    {"title":"Identidade","question":"Qual restrição identifica unicamente cada linha?","options":[{"id":"a","label":"FOREIGN KEY","value":"FOREIGN KEY","correct":false},{"id":"b","label":"PRIMARY KEY","value":"PRIMARY KEY","correct":true},{"id":"c","label":"UNIQUE ROW","value":"UNIQUE ROW","correct":false},{"id":"d","label":"IDENTITY","value":"IDENTITY","correct":false}],"explanation":"PRIMARY KEY identifica cada registro."}
  $$::jsonb),
  ('ddl-02-text', 'ddl-02', 'text-completion', 1, $$
    {"title":"Obrigatoriedade","question":"Complete a restrição que impede valores ausentes.","content":"Uma coluna obrigatória recebe {{blank}}.","answer":"NOT NULL","acceptedAnswers":["not null"],"explanation":"NOT NULL garante que a coluna tenha valor."}
  $$::jsonb),
  ('ddl-02-code', 'ddl-02', 'code-completion', 2, $$
    {"language":"sql","title":"E-mail obrigatório","question":"Complete a definição de email.","code":"email TEXT {{blank}}","answer":"NOT NULL","acceptedAnswers":["not null"],"explanation":"NOT NULL impede cadastros sem e-mail."}
  $$::jsonb),
  ('ddl-02-writing', 'ddl-02', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: tabela de matrículas","question":"Crie enrollments com id como chave, user_id obrigatório e status textual.","instructions":["Defina a chave primária.","Torne user_id obrigatório.","Adicione status TEXT."],"initialCode":"CREATE TABLE enrollments (\n  id INTEGER PRIMARY KEY,\n  user_id INTEGER NOT NULL,\n  status TEXT\n);","solutionQuery":"CREATE TABLE enrollments (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, status TEXT)","explanation":"Restrições protegem a qualidade dos dados."}
  $$::jsonb),

  ('ddl-03-choice', 'ddl-03', 'multiple-choice', 0, $$
    {"title":"Evolução","question":"Qual comando altera a estrutura de uma tabela?","options":[{"id":"a","label":"UPDATE TABLE","value":"UPDATE TABLE","correct":false},{"id":"b","label":"ALTER TABLE","value":"ALTER TABLE","correct":true},{"id":"c","label":"CHANGE TABLE","value":"CHANGE TABLE","correct":false},{"id":"d","label":"EDIT TABLE","value":"EDIT TABLE","correct":false}],"explanation":"ALTER TABLE evolui a estrutura."}
  $$::jsonb),
  ('ddl-03-text', 'ddl-03', 'text-completion', 1, $$
    {"title":"Nova coluna","question":"Complete a sintaxe para adicionar uma coluna.","content":"ALTER TABLE users {{blank}} bio TEXT;","answer":"ADD COLUMN","acceptedAnswers":["add column"],"explanation":"ADD COLUMN acrescenta um campo."}
  $$::jsonb),
  ('ddl-03-code', 'ddl-03', 'code-completion', 2, $$
    {"language":"sql","title":"Coluna de destaque","question":"Adicione featured em products.","code":"ALTER TABLE products {{blank}} featured INTEGER DEFAULT 0;","answer":"ADD COLUMN","acceptedAnswers":["add column"],"explanation":"A coluna recebe um valor padrão."}
  $$::jsonb),
  ('ddl-03-writing', 'ddl-03', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: alterar tabela","question":"Adicione featured em products com valor padrão 0.","instructions":["Use ALTER TABLE.","Adicione featured INTEGER.","Defina DEFAULT 0."],"initialCode":"ALTER TABLE products\nADD COLUMN featured INTEGER DEFAULT 0;","solutionQuery":"ALTER TABLE products ADD COLUMN featured INTEGER DEFAULT 0","explanation":"ALTER TABLE permite evoluir sem recriar a tabela."}
  $$::jsonb),

  ('ddl-04-choice', 'ddl-04', 'multiple-choice', 0, $$
    {"title":"Referência","question":"Qual restrição aponta para a chave de outra tabela?","options":[{"id":"a","label":"PRIMARY KEY","value":"PRIMARY KEY","correct":false},{"id":"b","label":"FOREIGN KEY","value":"FOREIGN KEY","correct":true},{"id":"c","label":"REFERENCE KEY","value":"REFERENCE KEY","correct":false},{"id":"d","label":"LINK KEY","value":"LINK KEY","correct":false}],"explanation":"FOREIGN KEY conecta registros relacionados."}
  $$::jsonb),
  ('ddl-04-text', 'ddl-04', 'text-completion', 1, $$
    {"title":"Tabela referenciada","question":"Complete a palavra que indica a tabela de destino.","content":"FOREIGN KEY (user_id) {{blank}} users(id).","answer":"REFERENCES","acceptedAnswers":["references"],"explanation":"REFERENCES informa a tabela apontada."}
  $$::jsonb),
  ('ddl-04-code', 'ddl-04', 'code-completion', 2, $$
    {"language":"sql","title":"Declarando relação","question":"Complete a restrição de user_id.","code":"user_id INTEGER, {{blank}} (user_id) REFERENCES users(id)","answer":"FOREIGN KEY","acceptedAnswers":["foreign key"],"explanation":"A foreign key mantém a relação com users."}
  $$::jsonb),
  ('ddl-04-writing', 'ddl-04', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: avaliações","question":"Crie reviews com relações para users e products.","instructions":["Crie duas foreign keys.","Relacione user_id com users.","Relacione product_id com products."],"initialCode":"CREATE TABLE reviews (\n  id INTEGER PRIMARY KEY,\n  user_id INTEGER,\n  product_id INTEGER,\n  FOREIGN KEY (user_id) REFERENCES users(id),\n  FOREIGN KEY (product_id) REFERENCES products(id)\n);","solutionQuery":"CREATE TABLE reviews (id INTEGER PRIMARY KEY, user_id INTEGER, product_id INTEGER, FOREIGN KEY (user_id) REFERENCES users(id), FOREIGN KEY (product_id) REFERENCES products(id))","explanation":"Relacionamentos conectam tabelas em um modelo."}
  $$::jsonb),

  ('ddl-05-choice', 'ddl-05', 'multiple-choice', 0, $$
    {"title":"Modelagem","question":"Qual decisão reduz duplicação de dados?","options":[{"id":"a","label":"Guardar tudo em uma tabela","value":"Guardar tudo em uma tabela","correct":false},{"id":"b","label":"Separar entidades relacionadas","value":"Separar entidades relacionadas","correct":true},{"id":"c","label":"Repetir nomes","value":"Repetir nomes","correct":false},{"id":"d","label":"Remover chaves","value":"Remover chaves","correct":false}],"explanation":"Separar entidades reduz redundância."}
  $$::jsonb),
  ('ddl-05-text', 'ddl-05', 'text-completion', 1, $$
    {"title":"Unicidade","question":"Complete a restrição que impede e-mails duplicados.","content":"Para garantir um e-mail único, use {{blank}}.","answer":"UNIQUE","acceptedAnswers":["unique"],"explanation":"UNIQUE protege valores que não podem se repetir."}
  $$::jsonb),
  ('ddl-05-code', 'ddl-05', 'code-completion', 2, $$
    {"language":"sql","title":"Índice","question":"Complete o nome do índice.","code":"CREATE INDEX {{blank}} ON users(email);","answer":"idx_users_email","explanation":"Um nome descritivo facilita a manutenção."}
  $$::jsonb),
  ('ddl-05-writing', 'ddl-05', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: perfil do usuário","question":"Crie user_profiles com user_id como chave e relação para users.","instructions":["Use user_id como PRIMARY KEY.","Adicione bio TEXT.","Relacione user_id com users(id)."],"initialCode":"CREATE TABLE IF NOT EXISTS user_profiles (\n  user_id INTEGER PRIMARY KEY,\n  bio TEXT,\n  FOREIGN KEY (user_id) REFERENCES users(id)\n);","solutionQuery":"CREATE TABLE IF NOT EXISTS user_profiles (user_id INTEGER PRIMARY KEY, bio TEXT, FOREIGN KEY (user_id) REFERENCES users(id))","explanation":"Você criou uma estrutura pronta para crescer."}
  $$::jsonb),

  ('join-01-choice', 'join-01', 'multiple-choice', 0, $$
    {"title":"Correspondências","question":"O que o INNER JOIN retorna?","options":[{"id":"a","label":"Todas as linhas da esquerda","value":"Todas as linhas da esquerda","correct":false},{"id":"b","label":"Somente linhas com correspondência","value":"Somente linhas com correspondência","correct":true},{"id":"c","label":"Somente linhas nulas","value":"Somente linhas nulas","correct":false},{"id":"d","label":"Apenas a primeira linha","value":"Apenas a primeira linha","correct":false}],"explanation":"INNER JOIN mantém pares existentes nas duas tabelas."}
  $$::jsonb),
  ('join-01-text', 'join-01', 'text-completion', 1, $$
    {"title":"Condição do join","question":"Complete a palavra que introduz a condição.","content":"A condição aparece depois de {{blank}}.","answer":"ON","acceptedAnswers":["on"],"explanation":"ON explica como as tabelas se relacionam."}
  $$::jsonb),
  ('join-01-code', 'join-01', 'code-completion', 2, $$
    {"language":"sql","title":"Conectando pedidos","question":"Complete o join entre usuários e pedidos.","code":"FROM users {{blank}} orders ON users.id = orders.user_id;","answer":"INNER JOIN","acceptedAnswers":["inner join"],"explanation":"INNER JOIN conecta pedidos aos usuários."}
  $$::jsonb),
  ('join-01-writing', 'join-01', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: pedidos com dono","question":"Retorne nome do usuário e total de cada pedido.","instructions":["Relacione users.id com orders.user_id.","Retorne name e total."],"initialCode":"SELECT users.name, orders.total\nFROM users\nINNER JOIN orders\n  ON ","solutionQuery":"SELECT users.name, orders.total FROM users INNER JOIN orders ON users.id = orders.user_id","explanation":"JOIN reúne informações distribuídas em tabelas."}
  $$::jsonb),

  ('join-02-choice', 'join-02', 'multiple-choice', 0, $$
    {"title":"Preservar registros","question":"Qual join mantém todas as linhas da tabela à esquerda?","options":[{"id":"a","label":"INNER JOIN","value":"INNER JOIN","correct":false},{"id":"b","label":"LEFT JOIN","value":"LEFT JOIN","correct":true},{"id":"c","label":"RIGHT JOIN","value":"RIGHT JOIN","correct":false},{"id":"d","label":"CROSS JOIN","value":"CROSS JOIN","correct":false}],"explanation":"LEFT JOIN preserva a tabela principal."}
  $$::jsonb),
  ('join-02-text', 'join-02', 'text-completion', 1, $$
    {"title":"Apelido de tabela","question":"Complete o termo usado para criar um apelido.","content":"Em FROM users u, a letra u é um {{blank}}.","answer":"ALIAS","acceptedAnswers":["alias"],"explanation":"Alias deixa consultas longas mais legíveis."}
  $$::jsonb),
  ('join-02-code', 'join-02', 'code-completion', 2, $$
    {"language":"sql","title":"Pedidos opcionais","question":"Complete o join que preserva todos os usuários.","code":"FROM users u LEFT {{blank}} orders o ON u.id = o.user_id","answer":"JOIN","acceptedAnswers":["join"],"explanation":"LEFT JOIN inclui usuários sem pedidos."}
  $$::jsonb),
  ('join-02-writing', 'join-02', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: todos os usuários","question":"Liste cada usuário e seus pedidos, incluindo quem não comprou.","instructions":["Use LEFT JOIN.","Relacione u.id com o.user_id.","Retorne usuários sem pedidos."],"initialCode":"SELECT u.name, o.total\nFROM users u\nLEFT JOIN orders o\n  ON ","solutionQuery":"SELECT u.name, o.total FROM users u LEFT JOIN orders o ON u.id = o.user_id","explanation":"LEFT JOIN encontra também a ausência de dados."}
  $$::jsonb),

  ('join-03-choice', 'join-03', 'multiple-choice', 0, $$
    {"title":"Legibilidade","question":"Por que usar aliases em JOINs?","options":[{"id":"a","label":"Para apagar tabelas","value":"Para apagar tabelas","correct":false},{"id":"b","label":"Para encurtar referências","value":"Para encurtar referências","correct":true},{"id":"c","label":"Para criar usuários","value":"Para criar usuários","correct":false},{"id":"d","label":"Para ordenar automaticamente","value":"Para ordenar automaticamente","correct":false}],"explanation":"Aliases diferenciam e encurtam referências."}
  $$::jsonb),
  ('join-03-text', 'join-03', 'text-completion', 1, $$
    {"title":"Conexão","question":"Complete o termo que liga duas tabelas.","content":"A expressão que conecta colunas vem depois de {{blank}}.","answer":"ON","acceptedAnswers":["on"],"explanation":"ON recebe a condição de relacionamento."}
  $$::jsonb),
  ('join-03-code', 'join-03', 'code-completion', 2, $$
    {"language":"sql","title":"Pedido e usuário","question":"Complete a condição do join.","code":"FROM orders o JOIN users u {{blank}} o.user_id = u.id","answer":"ON","acceptedAnswers":["on"],"explanation":"A condição compara as chaves relacionadas."}
  $$::jsonb),
  ('join-03-writing', 'join-03', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: três tabelas","question":"Retorne id do pedido, nome do usuário e título do produto.","instructions":["Use aliases o, u e p.","Relacione orders com users.","Conecte products usando p.id = 1."],"initialCode":"SELECT o.id, u.name, p.title\nFROM orders o\nJOIN users u ON o.user_id = u.id\nJOIN products p ON ","solutionQuery":"SELECT o.id, u.name, p.title FROM orders o JOIN users u ON o.user_id = u.id JOIN products p ON p.id = 1","explanation":"Múltiplos JOINs montam uma visão completa."}
  $$::jsonb),

  ('join-04-choice', 'join-04', 'multiple-choice', 0, $$
    {"title":"Agrupamento","question":"Qual cláusula agrupa linhas para COUNT ou SUM?","options":[{"id":"a","label":"GROUP BY","value":"GROUP BY","correct":true},{"id":"b","label":"ORDER BY","value":"ORDER BY","correct":false},{"id":"c","label":"PACK BY","value":"PACK BY","correct":false},{"id":"d","label":"COLLECT BY","value":"COLLECT BY","correct":false}],"explanation":"GROUP BY cria grupos para agregações."}
  $$::jsonb),
  ('join-04-text', 'join-04', 'text-completion', 1, $$
    {"title":"Filtro de grupos","question":"Complete a cláusula que filtra depois da agregação.","content":"Para filtrar grupos após COUNT ou SUM, usamos {{blank}}.","answer":"HAVING","acceptedAnswers":["having"],"explanation":"HAVING é o WHERE dos grupos."}
  $$::jsonb),
  ('join-04-code', 'join-04', 'code-completion', 2, $$
    {"language":"sql","title":"Contando pedidos","question":"Agrupe pedidos por usuário.","code":"SELECT user_id, COUNT(*) FROM orders {{blank}} user_id;","answer":"GROUP BY","acceptedAnswers":["group by"],"explanation":"GROUP BY user_id cria um grupo por usuário."}
  $$::jsonb),
  ('join-04-writing', 'join-04', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: pedidos por usuário","question":"Conte quantos pedidos cada usuário possui, incluindo quem não tem.","instructions":["Use LEFT JOIN.","Agrupe pelo id e nome.","Ordene pela contagem decrescente."],"initialCode":"SELECT u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY ","solutionQuery":"SELECT u.name, COUNT(o.id) AS order_count FROM users u LEFT JOIN orders o ON u.id = o.user_id GROUP BY u.id, u.name ORDER BY order_count DESC","explanation":"Agregações com JOIN viram métricas úteis."}
  $$::jsonb),

  ('join-05-choice', 'join-05', 'multiple-choice', 0, $$
    {"title":"Join correto","question":"Qual join mostra usuários mesmo sem pedidos?","options":[{"id":"a","label":"INNER JOIN","value":"INNER JOIN","correct":false},{"id":"b","label":"LEFT JOIN","value":"LEFT JOIN","correct":true},{"id":"c","label":"SELF JOIN","value":"SELF JOIN","correct":false},{"id":"d","label":"CROSS JOIN","value":"CROSS JOIN","correct":false}],"explanation":"LEFT JOIN mantém usuários sem correspondência."}
  $$::jsonb),
  ('join-05-text', 'join-05', 'text-completion', 1, $$
    {"title":"Totalização","question":"Qual função soma os valores de uma coluna?","content":"Para somar totais, usamos {{blank}}.","answer":"SUM","acceptedAnswers":["sum"],"explanation":"SUM calcula a soma dos valores."}
  $$::jsonb),
  ('join-05-code', 'join-05', 'code-completion', 2, $$
    {"language":"sql","title":"Total por usuário","question":"Complete o join da consulta final.","code":"FROM users u LEFT {{blank}} orders o ON u.id = o.user_id","answer":"JOIN","acceptedAnswers":["join"],"explanation":"LEFT JOIN permite total zero para quem não tem pedidos."}
  $$::jsonb),
  ('join-05-writing', 'join-05', 'code-writing', 3, $$
    {"language":"sql","title":"Desafio: total gasto","question":"Calcule quanto cada usuário gastou, incluindo usuários sem pedidos.","instructions":["Use LEFT JOIN.","Some orders.total.","Troque NULL por 0 com COALESCE.","Ordene do maior para o menor."],"initialCode":"SELECT u.name, COALESCE(SUM(o.total), 0) AS total_spent\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY ","solutionQuery":"SELECT u.name, COALESCE(SUM(o.total), 0) AS total_spent FROM users u LEFT JOIN orders o ON u.id = o.user_id GROUP BY u.id, u.name ORDER BY total_spent DESC","explanation":"Você combinou tabelas e produziu uma métrica real."}
  $$::jsonb);
