import { mockSqlSchema } from '@/mocks/databaseMock'
import type {
  CodeCompletionExercise,
  CodeWritingExercise,
  LessonExercise,
  LessonSession,
  MultipleChoiceExercise,
  TextCompletionExercise,
} from '@/types/lesson'

function choice(
  id: string,
  title: string,
  question: string,
  options: string[],
  correctIndex: number,
  explanation: string,
): MultipleChoiceExercise {
  return {
    id,
    type: 'multiple-choice',
    title,
    question,
    explanation,
    options: options.map((value, index) => ({
      id: `${id}-${index}`,
      label: value,
      value,
      correct: index === correctIndex,
    })),
  }
}

function text(
  id: string,
  title: string,
  question: string,
  content: string,
  answer: string,
  explanation: string,
  acceptedAnswers: string[] = [],
): TextCompletionExercise {
  return {
    id,
    type: 'text-completion',
    title,
    question,
    content,
    answer,
    acceptedAnswers,
    placeholder: 'Digite sua resposta...',
    explanation,
  }
}

function code(
  id: string,
  title: string,
  question: string,
  snippet: string,
  answer: string,
  explanation: string,
  acceptedAnswers: string[] = [],
): CodeCompletionExercise {
  return {
    id,
    type: 'code-completion',
    language: 'sql',
    title,
    question,
    code: snippet,
    answer,
    acceptedAnswers,
    placeholder: 'complete aqui',
    explanation,
  }
}

function writing(
  id: string,
  title: string,
  question: string,
  solutionQuery: string,
  initialCode: string,
  instructions: string[],
  explanation: string,
  expectedResult?: CodeWritingExercise['expectedResult'],
): CodeWritingExercise {
  return {
    id,
    type: 'code-writing',
    language: 'sql',
    title,
    question,
    instructions,
    initialCode,
    databaseSchema: mockSqlSchema,
    solutionQuery,
    expectedResult,
    explanation,
  }
}

function lesson(id: string, title: string, exercises: LessonExercise[]): LessonSession {
  return { id, journeyId: 'sql', title, exercises }
}

const sqlLessonSessions: Record<string, LessonSession> = {
  'sql-intro-01': lesson('sql-intro-01', 'Comandos básicos', [
    choice('sql-intro-01-choice', 'Comando de consulta', 'Qual comando usamos para consultar dados?', ['INSERT', 'SELECT', 'UPDATE', 'DELETE'], 1, 'SELECT recupera dados de uma ou mais tabelas.'),
    text('sql-intro-01-text', 'Origem dos dados', 'Complete a cláusula que indica a tabela consultada:', 'Para ler dados de uma tabela, usamos a cláusula {{blank}}.', 'FROM', 'FROM define a origem dos dados.', ['from']),
    code('sql-intro-01-code', 'Projetando colunas', 'Selecione apenas o nome dos usuários:', 'SELECT {{blank}} FROM users;', 'name', 'A coluna vem logo depois do SELECT.', ['NAME', '`name`', '"name"']),
    writing('sql-intro-01-writing', 'Desafio: usuários ativos', 'Retorne nome e e-mail dos usuários ativos.', 'SELECT name, email FROM users WHERE active = true', 'SELECT name, email\nFROM users\nWHERE ', ['Use a tabela users.', 'Retorne somente name e email.', 'Filtre active = true.'], 'Você combinou SELECT, FROM e WHERE para responder uma pergunta real.', { columns: ['name', 'email'], rows: [{ name: 'João Silva', email: 'joao@example.com' }, { name: 'Maria Souza', email: 'maria@example.com' }, { name: 'Ana Costa', email: 'ana@example.com' }] }),
  ]),
  'sql-intro-02': lesson('sql-intro-02', 'Selecionando colunas', [
    choice('sql-intro-02-choice', 'Apelidos de coluna', 'Qual palavra cria um apelido para uma coluna?', ['AS', 'BY', 'ON', 'IN'], 0, 'AS deixa o resultado mais legível sem alterar a tabela.'),
    text('sql-intro-02-text', 'Valores únicos', 'Complete o comando que remove repetições:', 'Para retornar cada valor uma única vez, usamos {{blank}}.', 'DISTINCT', 'DISTINCT elimina valores repetidos no resultado.', ['distinct']),
    code('sql-intro-02-code', 'Criando um alias', 'Dê o alias user_name para a coluna name:', 'SELECT name AS {{blank}} FROM users;', 'user_name', 'O alias aparece no cabeçalho do resultado.'),
    writing('sql-intro-02-writing', 'Desafio: resultado legível', 'Retorne name como user_name e o e-mail de cada usuário.', 'SELECT name AS user_name, email FROM users', 'SELECT name AS user_name, email\nFROM users', ['Use AS para renomear name.', 'Mantenha a coluna email.'], 'Aliases deixam consultas prontas para relatórios e telas.', { columns: ['user_name', 'email'], rows: [{ user_name: 'João Silva', email: 'joao@example.com' }, { user_name: 'Maria Souza', email: 'maria@example.com' }, { user_name: 'Carlos Oliveira', email: 'carlos@example.com' }, { user_name: 'Ana Costa', email: 'ana@example.com' }, { user_name: 'Pedro Santos', email: 'pedro@example.com' }] }),
  ]),
  'sql-intro-03': lesson('sql-intro-03', 'Filtrando dados', [
    choice('sql-intro-03-choice', 'Filtro de linhas', 'Qual cláusula filtra as linhas retornadas?', ['ORDER BY', 'GROUP BY', 'WHERE', 'LIMIT'], 2, 'WHERE aplica uma condição antes de exibir os registros.'),
    text('sql-intro-03-text', 'Comparação numérica', 'Complete o operador para buscar preços maiores que 50:', 'SELECT * FROM products WHERE price {{blank}} 50;', '>', 'O operador > significa maior que.', ['>']),
    code('sql-intro-03-code', 'Filtrando produtos', 'Selecione produtos com preço maior que 50:', 'SELECT * FROM products WHERE price {{blank}} 50;', '>', 'Use > para comparar números.'),
    writing('sql-intro-03-writing', 'Desafio: produtos premium', 'Retorne título e preço dos produtos que custam mais de 50.', 'SELECT title, price FROM products WHERE price > 50', 'SELECT title, price\nFROM products\nWHERE ', ['Use products.', 'Retorne title e price.', 'Use uma condição maior que 50.'], 'WHERE transforma uma consulta ampla em uma resposta objetiva.', { columns: ['title', 'price'], rows: [{ title: 'Curso de React Avançado', price: 89.9 }, { title: 'Modelagem de Banco de Dados', price: 59.9 }] }),
  ]),
  'sql-intro-04': lesson('sql-intro-04', 'Ordenando resultados', [
    choice('sql-intro-04-choice', 'Ordenação', 'Qual cláusula organiza o resultado?', ['SORT BY', 'ORDER BY', 'ARRANGE BY', 'GROUP BY'], 1, 'ORDER BY organiza os registros por uma ou mais colunas.'),
    text('sql-intro-04-text', 'Ordem decrescente', 'Complete a palavra para ordenar do maior para o menor:', 'ORDER BY price {{blank}};', 'DESC', 'DESC exibe os maiores valores primeiro.', ['desc', 'descending']),
    code('sql-intro-04-code', 'Ordem crescente', 'Ordene os produtos do menor para o maior preço:', 'SELECT * FROM products ORDER BY price {{blank}};', 'ASC', 'ASC é a ordem crescente.', ['asc', 'ascending']),
    writing('sql-intro-04-writing', 'Desafio: ranking de preços', 'Retorne os dois produtos mais caros.', 'SELECT title, price FROM products ORDER BY price DESC LIMIT 2', 'SELECT title, price\nFROM products\nORDER BY price DESC\nLIMIT ', ['Ordene por price do maior para o menor.', 'Limite o resultado a 2 linhas.'], 'ORDER BY e LIMIT juntos criam rankings úteis.', { columns: ['title', 'price'], rows: [{ title: 'Curso de React Avançado', price: 89.9 }, { title: 'Modelagem de Banco de Dados', price: 59.9 }] }),
  ]),
  'sql-intro-05': lesson('sql-intro-05', 'Desafio: SELECT completo', [
    choice('sql-intro-05-choice', 'Limitar resultados', 'Qual cláusula limita a quantidade de linhas?', ['TOP', 'LIMIT', 'TAKE', 'FIRST'], 1, 'No SQLite, LIMIT define quantas linhas serão retornadas.'),
    text('sql-intro-05-text', 'Origem', 'Complete a consulta que lê usuários:', 'SELECT name {{blank}} users;', 'FROM', 'FROM conecta as colunas à tabela consultada.', ['from']),
    code('sql-intro-05-code', 'Booleanos', 'Busque usuários ativos:', 'SELECT name FROM users WHERE active = {{blank}};', 'true', 'Em SQLite, true representa 1.', ['TRUE', '1']),
    writing('sql-intro-05-writing', 'Desafio: ativos em ordem', 'Liste os nomes dos usuários ativos em ordem alfabética.', 'SELECT name FROM users WHERE active = true ORDER BY name ASC', 'SELECT name\nFROM users\nWHERE active = true\nORDER BY ', ['Filtre active = true.', 'Ordene name de forma crescente.'], 'Parabéns: você combinou seleção, filtro e ordenação.', { columns: ['name'], rows: [{ name: 'Ana Costa' }, { name: 'João Silva' }, { name: 'Maria Souza' }] }),
  ]),

  'dml-01': lesson('dml-01', 'INSERT', [
    choice('dml-01-choice', 'Inserção', 'Qual comando adiciona uma nova linha?', ['INSERT INTO', 'ADD ROW', 'CREATE ROW', 'PUSH INTO'], 0, 'INSERT INTO adiciona registros em uma tabela.'),
    text('dml-01-text', 'Valores', 'Complete a cláusula que acompanha os dados inseridos:', 'INSERT INTO products (title) {{blank}} (\'SQL Starter\');', 'VALUES', 'VALUES recebe os valores das colunas.', ['values']),
    code('dml-01-code', 'Novo produto', 'Complete a inserção de um produto:', 'INSERT INTO products (title, price, stock) {{blank}} (\'SQL Starter\', 29.9, 10);', 'VALUES', 'A lista de valores segue a mesma ordem das colunas.', ['values']),
    writing('dml-01-writing', 'Desafio: cadastrar produto', 'Insira um produto chamado SQL Starter, com preço 29.9 e estoque 10.', 'INSERT INTO products (title, price, stock) VALUES (\'SQL Starter\', 29.9, 10)', 'INSERT INTO products (title, price, stock)\nVALUES ', ['Insira uma linha em products.', 'Use os valores SQL Starter, 29.9 e 10.'], 'INSERT transforma dados novos em registros consultáveis.', { columns: [], rows: [] }),
  ]),
  'dml-02': lesson('dml-02', 'UPDATE', [
    choice('dml-02-choice', 'Atualização', 'Qual comando altera registros existentes?', ['CHANGE', 'UPDATE', 'EDIT', 'ALTER ROW'], 1, 'UPDATE modifica valores de linhas já existentes.'),
    text('dml-02-text', 'Atribuição', 'Complete a cláusula usada para definir novos valores:', 'UPDATE products {{blank}} price = 99 WHERE id = 1;', 'SET', 'SET informa quais colunas serão atualizadas.', ['set']),
    code('dml-02-code', 'Reajuste seguro', 'Aumente o preço do produto em 10%:', 'UPDATE products SET price = price * {{blank}} WHERE id = 1;', '1.1', 'Multiplicar por 1.1 acrescenta 10% ao valor.'),
    writing('dml-02-writing', 'Desafio: repor estoque', 'Aumente em 10 unidades o estoque do produto 1.', 'UPDATE products SET stock = stock + 10 WHERE id = 1', 'UPDATE products\nSET stock = stock + 10\nWHERE ', ['Altere apenas products.', 'Use stock = stock + 10.', 'Filtre pelo id 1.'], 'Uma condição WHERE evita atualizar a tabela inteira.', { columns: [], rows: [] }),
  ]),
  'dml-03': lesson('dml-03', 'DELETE', [
    choice('dml-03-choice', 'Exclusão', 'Qual comando remove linhas?', ['DROP ROW', 'DELETE', 'REMOVE TABLE', 'CLEAR'], 1, 'DELETE remove linhas e preserva a estrutura da tabela.'),
    text('dml-03-text', 'Proteção', 'Complete a cláusula que define quais linhas serão removidas:', 'DELETE FROM products {{blank}} id = 3;', 'WHERE', 'Sem WHERE, DELETE remove todas as linhas.', ['where']),
    code('dml-03-code', 'Filtrando a remoção', 'Remova produtos sem estoque:', 'DELETE FROM products WHERE stock {{blank}} 0;', '=', 'A igualdade compara o estoque com zero.', ['=']),
    writing('dml-03-writing', 'Desafio: remover produto', 'Remova o produto que possui id 3.', 'DELETE FROM products WHERE id = 3', 'DELETE FROM products\nWHERE ', ['Use DELETE FROM products.', 'Remova somente id = 3.'], 'DELETE é poderoso: sempre confira o filtro antes de executar.', { columns: [], rows: [] }),
  ]),
  'dml-04': lesson('dml-04', 'Transações seguras', [
    choice('dml-04-choice', 'Transação', 'Qual comando inicia uma transação explícita?', ['START QUERY', 'BEGIN TRANSACTION', 'OPEN DATABASE', 'SAVE TABLE'], 1, 'BEGIN TRANSACTION agrupa alterações até COMMIT ou ROLLBACK.'),
    text('dml-04-text', 'Confirmar', 'Complete o comando que confirma uma transação:', 'Para confirmar alterações, usamos {{blank}}.', 'COMMIT', 'COMMIT torna as alterações permanentes.', ['commit']),
    code('dml-04-code', 'Iniciando transação', 'Complete o comando de início:', 'BEGIN {{blank}};', 'TRANSACTION', 'BEGIN TRANSACTION deixa a intenção explícita.', ['transaction']),
    writing('dml-04-writing', 'Desafio: atualização atômica', 'Atualize o estoque do produto 2 dentro de uma transação e confirme a alteração.', 'BEGIN TRANSACTION; UPDATE products SET stock = 0 WHERE id = 2; COMMIT;', 'BEGIN TRANSACTION;\nUPDATE products\nSET stock = 0\nWHERE id = 2;\nCOMMIT;', ['Use BEGIN TRANSACTION.', 'Atualize somente id = 2.', 'Finalize com COMMIT.'], 'Transações protegem operações que precisam acontecer juntas.', { columns: [], rows: [] }),
  ]),
  'dml-05': lesson('dml-05', 'Desafio: manipulação', [
    choice('dml-05-choice', 'DML', 'Qual sequência representa inserir, alterar e remover?', ['SELECT, WHERE, JOIN', 'INSERT, UPDATE, DELETE', 'CREATE, ALTER, DROP', 'GROUP, ORDER, LIMIT'], 1, 'INSERT, UPDATE e DELETE são os comandos principais de manipulação.'),
    text('dml-05-text', 'Desfazer', 'Complete o comando que desfaz uma transação:', 'Se algo deu errado antes do COMMIT, usamos {{blank}}.', 'ROLLBACK', 'ROLLBACK retorna ao estado anterior da transação.', ['rollback']),
    code('dml-05-code', 'Inserção final', 'Complete o comando para cadastrar um produto:', 'INSERT INTO products (title, price, stock) {{blank}} (\'Query Pro\', 79.9, 15);', 'VALUES', 'VALUES completa o INSERT.', ['values']),
    writing('dml-05-writing', 'Desafio: fluxo completo', 'Cadastre Query Pro e depois atualize seu estoque para 20.', 'INSERT INTO products (title, price, stock) VALUES (\'Query Pro\', 79.9, 15); UPDATE products SET stock = 20 WHERE title = \'Query Pro\';', 'INSERT INTO products (title, price, stock)\nVALUES (\'Query Pro\', 79.9, 15);\nUPDATE products\nSET stock = 20\nWHERE ', ['Execute os dois comandos na mesma resposta.', 'Use INSERT e depois UPDATE.', 'Localize o produto pelo título.'], 'Um fluxo DML completo combina criação e atualização de dados.', { columns: [], rows: [] }),
  ]),
  'dml-06': lesson('dml-06', 'Desafio: estoque e auditoria', [
    choice('dml-06-choice', 'Operação segura', 'O que devemos fazer antes de um UPDATE em produção?', ['Remover o WHERE', 'Conferir o SELECT com o mesmo filtro', 'Usar DROP TABLE', 'Duplicar todos os dados'], 1, 'Testar o filtro com SELECT ajuda a confirmar as linhas afetadas.'),
    text('dml-06-text', 'Auditoria', 'Complete o verbo que registra uma alteração:', 'Uma tabela de auditoria pode {{blank}} quem fez a mudança.', 'REGISTRAR', 'Auditoria permite rastrear alterações importantes.', ['registrar', 'logar']),
    code('dml-06-code', 'Reajuste de estoque', 'Atualize produtos com estoque abaixo de 40:', 'UPDATE products SET stock = stock + 5 WHERE stock {{blank}} 40;', '<', 'O operador < seleciona somente estoques abaixo de 40.', ['<']),
    writing('dml-06-writing', 'Desafio: reposição em lote', 'Aumente em 5 o estoque de todos os produtos com estoque menor que 40.', 'UPDATE products SET stock = stock + 5 WHERE stock < 40', 'UPDATE products\nSET stock = stock + 5\nWHERE stock ', ['Use UPDATE.', 'Aplique stock + 5.', 'Filtre os produtos abaixo de 40.'], 'Você aplicou uma atualização em lote com um filtro seguro.', { columns: [], rows: [] }),
  ]),

  'where-01': lesson('where-01', 'AND, OR e NOT', [
    choice('where-01-choice', 'Condições', 'Qual operador exige que duas condições sejam verdadeiras?', ['OR', 'AND', 'NOT', 'XOR'], 1, 'AND só retorna linhas que atendem às duas condições.'),
    text('where-01-text', 'Alternativas', 'Complete o operador para aceitar uma condição ou outra:', 'Use {{blank}} quando qualquer uma das condições puder ser verdadeira.', 'OR', 'OR amplia o conjunto de resultados.', ['or']),
    code('where-01-code', 'Combinando filtros', 'Busque produtos caros e com estoque:', 'WHERE price > 50 {{blank}} stock > 30', 'AND', 'AND combina filtros obrigatórios.', ['and']),
    writing('where-01-writing', 'Desafio: estoque premium', 'Liste produtos com preço maior que 50 e estoque maior que 30.', 'SELECT title, price FROM products WHERE price > 50 AND stock > 30', 'SELECT title, price\nFROM products\nWHERE price > 50\n  AND ', ['Use duas condições.', 'Combine-as com AND.', 'Retorne title e price.'], 'Filtros compostos permitem expressar regras de negócio.', { columns: ['title', 'price'], rows: [{ title: 'Curso de React Avançado', price: 89.9 }] }),
  ]),
  'where-02': lesson('where-02', 'IN e BETWEEN', [
    choice('where-02-choice', 'Lista de valores', 'Qual operador verifica se um valor está em uma lista?', ['IN', 'LIST', 'ANY OF', 'MATCH'], 0, 'IN evita repetir vários ORs para uma lista fixa.'),
    text('where-02-text', 'Intervalos', 'Complete o operador para buscar valores entre dois limites:', 'Use {{blank}} para consultar um intervalo inclusivo.', 'BETWEEN', 'BETWEEN inclui os dois limites do intervalo.', ['between']),
    code('where-02-code', 'IDs selecionados', 'Busque os produtos 1 e 3:', 'SELECT * FROM products WHERE id {{blank}} (1, 3);', 'IN', 'IN recebe uma lista entre parênteses.', ['in']),
    writing('where-02-writing', 'Desafio: faixa de preços', 'Liste os produtos com preço entre 40 e 90, inclusive.', 'SELECT title FROM products WHERE price BETWEEN 40 AND 90', 'SELECT title\nFROM products\nWHERE price ', ['Use BETWEEN.', 'Considere os limites 40 e 90.'], 'BETWEEN é ótimo para faixas de preço, datas e pontuações.', { columns: ['title'], rows: [{ title: 'Dominando SQL' }, { title: 'Curso de React Avançado' }, { title: 'Modelagem de Banco de Dados' }] }),
  ]),
  'where-03': lesson('where-03', 'LIKE e IS NULL', [
    choice('where-03-choice', 'Busca textual', 'Qual operador pesquisa um padrão de texto?', ['LIKE', 'TEXT', 'CONTAINS', 'SEARCH'], 0, 'LIKE usa curingas como % para padrões de texto.'),
    text('where-03-text', 'Valores ausentes', 'Complete a expressão para encontrar valores nulos:', 'Para verificar ausência de valor, escrevemos coluna {{blank}}.', 'IS NULL', 'NULL não deve ser comparado com =; use IS NULL.', ['is null']),
    code('where-03-code', 'Padrão de nome', 'Busque produtos cujo título começa com Curso:', 'SELECT * FROM products WHERE title {{blank}} \'Curso%\';', 'LIKE', 'O curinga % representa qualquer sequência de caracteres.', ['like']),
    writing('where-03-writing', 'Desafio: busca por texto', 'Encontre produtos que contenham SQL no título.', 'SELECT title FROM products WHERE title LIKE \'%SQL%\'', 'SELECT title\nFROM products\nWHERE title LIKE ', ['Use LIKE.', 'Procure o texto SQL em qualquer posição.'], 'LIKE cria buscas flexíveis sem precisar conhecer o texto inteiro.', { columns: ['title'], rows: [{ title: 'Dominando SQL' }] }),
  ]),
  'where-04': lesson('where-04', 'Comparações e funções', [
    choice('where-04-choice', 'Limite inclusivo', 'Qual operador inclui o próprio valor na comparação de maior ou igual?', ['>', '>=', '=>', '=='], 1, '>= significa maior ou igual.'),
    text('where-04-text', 'Valores substitutos', 'Qual função transforma NULL em um valor padrão?', 'A função {{blank}} pode substituir valores nulos no resultado.', 'COALESCE', 'COALESCE retorna o primeiro valor não nulo.', ['coalesce']),
    code('where-04-code', 'Preço mínimo', 'Busque produtos com preço a partir de 59.9:', 'SELECT * FROM products WHERE price {{blank}} 59.9;', '>=', 'Use uma comparação inclusiva.', ['>=']),
    writing('where-04-writing', 'Desafio: faixa superior', 'Liste título e preço dos produtos a partir de 59.9, do mais caro para o mais barato.', 'SELECT title, price FROM products WHERE price >= 59.9 ORDER BY price DESC', 'SELECT title, price\nFROM products\nWHERE price >= 59.9\nORDER BY ', ['Use >= 59.9.', 'Ordene price com DESC.'], 'Comparações e ordenação juntas deixam o resultado pronto para análise.', { columns: ['title', 'price'], rows: [{ title: 'Curso de React Avançado', price: 89.9 }, { title: 'Modelagem de Banco de Dados', price: 59.9 }] }),
  ]),
  'where-05': lesson('where-05', 'Desafio: filtros', [
    choice('where-05-choice', 'Precedência', 'O que ajuda a agrupar condições complexas?', ['Vírgulas', 'Parênteses', 'Ponto e vírgula', 'Aspas simples'], 1, 'Parênteses deixam a intenção da expressão explícita.'),
    text('where-05-text', 'Negação', 'Complete o operador que inverte uma condição:', 'Para negar uma condição, usamos {{blank}}.', 'NOT', 'NOT inverte verdadeiro e falso.', ['not']),
    code('where-05-code', 'Usuários que não estão inativos', 'Complete a condição de negação:', 'SELECT name FROM users WHERE {{blank}} active;', 'NOT', 'NOT pode aparecer antes de uma expressão booleana.', ['not']),
    writing('where-05-writing', 'Desafio: nomes com A', 'Liste usuários ativos cujo nome começa com A.', 'SELECT name FROM users WHERE active = true AND name LIKE \'A%\'', 'SELECT name\nFROM users\nWHERE active = true\n  AND name LIKE ', ['Combine active = true com LIKE.', 'Use o padrão A%.'], 'Você já consegue traduzir uma regra de negócio em filtros SQL.', { columns: ['name'], rows: [{ name: 'Ana Costa' }] }),
  ]),

  'ddl-01': lesson('ddl-01', 'CREATE TABLE', [
    choice('ddl-01-choice', 'Nova tabela', 'Qual comando cria uma tabela?', ['MAKE TABLE', 'CREATE TABLE', 'NEW TABLE', 'BUILD TABLE'], 1, 'CREATE TABLE define uma nova estrutura de dados.'),
    text('ddl-01-text', 'Tipos numéricos', 'Qual tipo representa números inteiros?', 'Para IDs sem casas decimais, use o tipo {{blank}}.', 'INTEGER', 'INTEGER representa números inteiros.', ['integer', 'int']),
    code('ddl-01-code', 'Definindo colunas', 'Complete o tipo do ID:', 'CREATE TABLE courses (id {{blank}} PRIMARY KEY, title TEXT);', 'INTEGER', 'IDs normalmente usam INTEGER com chave primária.', ['integer', 'int']),
    writing('ddl-01-writing', 'Desafio: criar tabela', 'Crie lessons_demo com id inteiro obrigatório e title textual obrigatório.', 'CREATE TABLE IF NOT EXISTS lessons_demo (id INTEGER PRIMARY KEY, title TEXT NOT NULL)', 'CREATE TABLE IF NOT EXISTS lessons_demo (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL\n);', ['Crie a tabela lessons_demo.', 'Use id INTEGER PRIMARY KEY.', 'Use title TEXT NOT NULL.'], 'Uma boa tabela começa com tipos e regras claras.', { columns: [], rows: [] }),
  ]),
  'ddl-02': lesson('ddl-02', 'Chaves primárias', [
    choice('ddl-02-choice', 'Identidade', 'Qual restrição identifica unicamente cada linha?', ['FOREIGN KEY', 'PRIMARY KEY', 'UNIQUE ROW', 'IDENTITY'], 1, 'PRIMARY KEY não permite duplicidade e identifica cada registro.'),
    text('ddl-02-text', 'Obrigatoriedade', 'Complete a restrição que impede valores ausentes:', 'Uma coluna obrigatória recebe a restrição {{blank}}.', 'NOT NULL', 'NOT NULL garante que a coluna tenha valor.', ['not null']),
    code('ddl-02-code', 'E-mail obrigatório', 'Complete a definição de email:', 'email TEXT {{blank}}', 'NOT NULL', 'NOT NULL impede cadastros sem e-mail.', ['not null']),
    writing('ddl-02-writing', 'Desafio: tabela de matrículas', 'Crie enrollments com id como chave primária, user_id obrigatório e status textual.', 'CREATE TABLE enrollments (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, status TEXT)', 'CREATE TABLE enrollments (\n  id INTEGER PRIMARY KEY,\n  user_id INTEGER NOT NULL,\n  status TEXT\n);', ['Defina a chave primária.', 'Torne user_id obrigatório.', 'Adicione status TEXT.'], 'Restrições protegem a qualidade dos dados desde a origem.', { columns: [], rows: [] }),
  ]),
  'ddl-03': lesson('ddl-03', 'ALTER e DROP', [
    choice('ddl-03-choice', 'Evolução', 'Qual comando altera a estrutura de uma tabela existente?', ['UPDATE TABLE', 'ALTER TABLE', 'CHANGE TABLE', 'EDIT TABLE'], 1, 'ALTER TABLE adiciona ou modifica elementos da estrutura.'),
    text('ddl-03-text', 'Nova coluna', 'Complete a sintaxe para adicionar uma coluna:', 'ALTER TABLE users {{blank}} bio TEXT;', 'ADD COLUMN', 'ADD COLUMN acrescenta um campo à tabela.', ['add column']),
    code('ddl-03-code', 'Coluna de destaque', 'Adicione featured em products:', 'ALTER TABLE products {{blank}} featured INTEGER DEFAULT 0;', 'ADD COLUMN', 'A coluna pode receber um valor padrão.', ['add column']),
    writing('ddl-03-writing', 'Desafio: alterar tabela', 'Adicione a coluna featured em products com valor padrão 0.', 'ALTER TABLE products ADD COLUMN featured INTEGER DEFAULT 0', 'ALTER TABLE products\nADD COLUMN featured INTEGER DEFAULT 0;', ['Use ALTER TABLE.', 'Adicione featured INTEGER.', 'Defina DEFAULT 0.'], 'ALTER TABLE permite evoluir o modelo sem recriar a tabela.', { columns: [], rows: [] }),
  ]),
  'ddl-04': lesson('ddl-04', 'Relacionamentos', [
    choice('ddl-04-choice', 'Referência', 'Qual restrição aponta para a chave de outra tabela?', ['PRIMARY KEY', 'FOREIGN KEY', 'REFERENCE KEY', 'LINK KEY'], 1, 'FOREIGN KEY conecta registros relacionados.'),
    text('ddl-04-text', 'Tabela referenciada', 'Complete a palavra que indica a tabela de destino:', 'FOREIGN KEY (user_id) {{blank}} users(id).', 'REFERENCES', 'REFERENCES informa a tabela e coluna apontadas.', ['references']),
    code('ddl-04-code', 'Declarando a relação', 'Complete a restrição de user_id:', 'user_id INTEGER, {{blank}} (user_id) REFERENCES users(id)', 'FOREIGN KEY', 'A foreign key mantém a relação com users.', ['foreign key']),
    writing('ddl-04-writing', 'Desafio: tabela de avaliações', 'Crie reviews com relações para users e products.', 'CREATE TABLE reviews (id INTEGER PRIMARY KEY, user_id INTEGER, product_id INTEGER, FOREIGN KEY (user_id) REFERENCES users(id), FOREIGN KEY (product_id) REFERENCES products(id))', 'CREATE TABLE reviews (\n  id INTEGER PRIMARY KEY,\n  user_id INTEGER,\n  product_id INTEGER,\n  FOREIGN KEY (user_id) REFERENCES users(id),\n  FOREIGN KEY (product_id) REFERENCES products(id)\n);', ['Crie duas foreign keys.', 'Relacione user_id com users.', 'Relacione product_id com products.'], 'Relacionamentos transformam tabelas isoladas em um modelo conectado.', { columns: [], rows: [] }),
  ]),
  'ddl-05': lesson('ddl-05', 'Desafio: modele seu banco', [
    choice('ddl-05-choice', 'Modelagem', 'Qual decisão reduz duplicação de dados?', ['Guardar tudo em uma tabela', 'Separar entidades relacionadas', 'Repetir nomes para facilitar', 'Remover chaves'], 1, 'Separar entidades e conectá-las com chaves reduz redundância.'),
    text('ddl-05-text', 'Unicidade', 'Complete a restrição que impede e-mails duplicados:', 'Para garantir um e-mail único, use {{blank}}.', 'UNIQUE', 'UNIQUE protege valores que não podem se repetir.', ['unique']),
    code('ddl-05-code', 'Índice', 'Complete o nome do índice:', 'CREATE INDEX {{blank}} ON users(email);', 'idx_users_email', 'Um nome descritivo facilita a manutenção do banco.'),
    writing('ddl-05-writing', 'Desafio: perfil do usuário', 'Crie user_profiles com user_id como chave primária e foreign key para users.', 'CREATE TABLE IF NOT EXISTS user_profiles (user_id INTEGER PRIMARY KEY, bio TEXT, FOREIGN KEY (user_id) REFERENCES users(id))', 'CREATE TABLE IF NOT EXISTS user_profiles (\n  user_id INTEGER PRIMARY KEY,\n  bio TEXT,\n  FOREIGN KEY (user_id) REFERENCES users(id)\n);', ['Use user_id como PRIMARY KEY.', 'Adicione bio TEXT.', 'Relacione user_id com users(id).'], 'Você fechou o módulo criando uma estrutura pronta para crescer.', { columns: [], rows: [] }),
  ]),
  'ddl-06': lesson('ddl-06', 'Índices e performance', [
    choice('ddl-06-choice', 'Busca rápida', 'Qual objeto ajuda a acelerar buscas em uma coluna?', ['VIEW', 'INDEX', 'TRIGGER', 'SEQUENCE'], 1, 'Índices organizam referências para localizar valores com mais eficiência.'),
    text('ddl-06-text', 'Plano de execução', 'Complete o comando que mostra como uma consulta será executada:', 'Para analisar uma consulta, usamos EXPLAIN {{blank}}.', 'QUERY PLAN', 'EXPLAIN QUERY PLAN ajuda a investigar desempenho.', ['query plan']),
    code('ddl-06-code', 'Criando índice', 'Crie um índice para busca por email:', 'CREATE {{blank}} idx_users_email ON users(email);', 'INDEX', 'CREATE INDEX cria uma estrutura de busca.', ['index']),
    writing('ddl-06-writing', 'Desafio: índice de usuários', 'Crie um índice chamado idx_users_email para a coluna email.', 'CREATE INDEX idx_users_email ON users(email)', 'CREATE INDEX idx_users_email\nON users(email);', ['Use CREATE INDEX.', 'Nomeie o índice idx_users_email.', 'Aponte para users(email).'], 'Um índice bem escolhido melhora buscas frequentes.', { columns: [], rows: [] }),
  ]),
  'ddl-07': lesson('ddl-07', 'Desafio: schema completo', [
    choice('ddl-07-choice', 'Schema', 'O que um schema representa?', ['Uma única linha', 'A estrutura organizada do banco', 'Somente um índice', 'Um valor calculado'], 1, 'Schema reúne tabelas, relações, restrições e outros objetos.'),
    text('ddl-07-text', 'Consistência', 'Complete a restrição que garante que um valor exista:', 'Para impedir ausência de valor, usamos {{blank}}.', 'NOT NULL', 'NOT NULL protege campos essenciais.', ['not null']),
    code('ddl-07-code', 'Tabela de eventos', 'Complete a chave primária da tabela:', 'CREATE TABLE events (id INTEGER {{blank}}, name TEXT NOT NULL);', 'PRIMARY KEY', 'A chave identifica cada evento.', ['primary key']),
    writing('ddl-07-writing', 'Desafio: tabela de eventos', 'Crie events com id como chave primária, name obrigatório e created_at textual.', 'CREATE TABLE events (id INTEGER PRIMARY KEY, name TEXT NOT NULL, created_at TEXT)', 'CREATE TABLE events (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  created_at TEXT\n);', ['Defina id como PRIMARY KEY.', 'Torne name obrigatório.', 'Adicione created_at TEXT.'], 'Você encerrou DDL modelando uma tabela pronta para receber dados.', { columns: [], rows: [] }),
  ]),

  'join-01': lesson('join-01', 'INNER JOIN', [
    choice('join-01-choice', 'Correspondências', 'O que o INNER JOIN retorna?', ['Todas as linhas da esquerda', 'Somente linhas com correspondência', 'Somente linhas nulas', 'Apenas a primeira linha'], 1, 'INNER JOIN mantém apenas registros que possuem par nas duas tabelas.'),
    text('join-01-text', 'Condição do join', 'Complete a palavra que introduz a condição:', 'A condição de relacionamento aparece depois de {{blank}}.', 'ON', 'ON explica como as tabelas se relacionam.', ['on']),
    code('join-01-code', 'Conectando pedidos', 'Complete o join entre usuários e pedidos:', 'FROM users {{blank}} orders ON users.id = orders.user_id;', 'INNER JOIN', 'INNER JOIN conecta pedidos aos seus usuários.', ['inner join']),
    writing('join-01-writing', 'Desafio: pedidos com dono', 'Retorne nome do usuário e total de cada pedido.', 'SELECT users.name, orders.total FROM users INNER JOIN orders ON users.id = orders.user_id', 'SELECT users.name, orders.total\nFROM users\nINNER JOIN orders\n  ON ', ['Relacione users.id com orders.user_id.', 'Retorne name e total.'], 'JOIN revela informações que estavam distribuídas em tabelas diferentes.', { columns: ['name', 'total'], rows: [{ name: 'João Silva', total: 150.5 }, { name: 'Maria Souza', total: 89.9 }, { name: 'João Silva', total: 230 }, { name: 'Ana Costa', total: 45 }] }),
  ]),
  'join-02': lesson('join-02', 'LEFT JOIN', [
    choice('join-02-choice', 'Preservar registros', 'Qual join mantém todas as linhas da tabela à esquerda?', ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'], 1, 'LEFT JOIN preserva a tabela principal mesmo sem correspondência.'),
    text('join-02-text', 'Apelido de tabela', 'Complete o termo usado para criar um apelido:', 'Em FROM users u, a letra u é um {{blank}}.', 'ALIAS', 'Alias torna consultas longas mais legíveis.', ['alias']),
    code('join-02-code', 'Pedidos opcionais', 'Complete o join que preserva todos os usuários:', 'FROM users u LEFT {{blank}} orders o ON u.id = o.user_id', 'JOIN', 'LEFT JOIN inclui usuários sem pedidos.', ['join']),
    writing('join-02-writing', 'Desafio: todos os usuários', 'Liste cada usuário e seus pedidos, incluindo quem ainda não comprou.', 'SELECT u.name, o.total FROM users u LEFT JOIN orders o ON u.id = o.user_id', 'SELECT u.name, o.total\nFROM users u\nLEFT JOIN orders o\n  ON ', ['Use LEFT JOIN.', 'Relacione u.id com o.user_id.', 'Retorne também usuários sem pedidos.'], 'LEFT JOIN é essencial para encontrar ausência de dados relacionados.', { columns: ['name', 'total'], rows: [{ name: 'João Silva', total: 150.5 }, { name: 'Maria Souza', total: 89.9 }, { name: 'João Silva', total: 230 }, { name: 'Carlos Oliveira', total: null }, { name: 'Ana Costa', total: 45 }, { name: 'Pedro Santos', total: null }] }),
  ]),
  'join-03': lesson('join-03', 'Aliases e múltiplos JOINs', [
    choice('join-03-choice', 'Legibilidade', 'Por que usar aliases em JOINs?', ['Para apagar tabelas', 'Para encurtar e diferenciar referências', 'Para criar usuários', 'Para ordenar automaticamente'], 1, 'Aliases deixam várias tabelas mais fáceis de ler.'),
    text('join-03-text', 'Conexão', 'Complete o termo que liga duas tabelas:', 'A expressão que conecta colunas relacionadas vem depois de {{blank}}.', 'ON', 'ON recebe a condição de relacionamento.', ['on']),
    code('join-03-code', 'Pedido e usuário', 'Complete a condição do join:', 'FROM orders o JOIN users u {{blank}} o.user_id = u.id', 'ON', 'A condição compara as chaves relacionadas.', ['on']),
    writing('join-03-writing', 'Desafio: consulta com três tabelas', 'Retorne id do pedido, nome do usuário e título do produto.', 'SELECT o.id, u.name, p.title FROM orders o JOIN users u ON o.user_id = u.id JOIN products p ON p.id = 1', 'SELECT o.id, u.name, p.title\nFROM orders o\nJOIN users u ON o.user_id = u.id\nJOIN products p ON ', ['Use os aliases o, u e p.', 'Relacione orders com users.', 'Conecte products usando p.id = 1.'], 'Múltiplos JOINs permitem montar uma visão completa do negócio.', { columns: ['id', 'name', 'title'], rows: [{ id: 101, name: 'João Silva', title: 'Dominando SQL' }, { id: 102, name: 'Maria Souza', title: 'Dominando SQL' }, { id: 103, name: 'João Silva', title: 'Dominando SQL' }, { id: 104, name: 'Ana Costa', title: 'Dominando SQL' }] }),
  ]),
  'join-04': lesson('join-04', 'JOIN com agregações', [
    choice('join-04-choice', 'Agrupamento', 'Qual cláusula agrupa linhas para usar COUNT ou SUM?', ['GROUP BY', 'ORDER BY', 'PACK BY', 'COLLECT BY'], 0, 'GROUP BY cria grupos para funções de agregação.'),
    text('join-04-text', 'Filtro de grupos', 'Complete a cláusula que filtra depois da agregação:', 'Para filtrar grupos após COUNT ou SUM, usamos {{blank}}.', 'HAVING', 'HAVING é o equivalente do WHERE para grupos.', ['having']),
    code('join-04-code', 'Contando pedidos', 'Agrupe pedidos por usuário:', 'SELECT user_id, COUNT(*) FROM orders {{blank}} user_id;', 'GROUP BY', 'GROUP BY user_id cria um grupo por usuário.', ['group by']),
    writing('join-04-writing', 'Desafio: pedidos por usuário', 'Conte quantos pedidos cada usuário possui, incluindo quem não tem pedidos.', 'SELECT u.name, COUNT(o.id) AS order_count FROM users u LEFT JOIN orders o ON u.id = o.user_id GROUP BY u.id, u.name ORDER BY order_count DESC', 'SELECT u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY ', ['Use LEFT JOIN para manter todos.', 'Agrupe pelo id e nome.', 'Ordene pela contagem decrescente.'], 'Agregações com JOIN transformam linhas em métricas úteis.', { columns: ['name', 'order_count'], rows: [{ name: 'João Silva', order_count: 2 }, { name: 'Maria Souza', order_count: 1 }, { name: 'Ana Costa', order_count: 1 }, { name: 'Carlos Oliveira', order_count: 0 }, { name: 'Pedro Santos', order_count: 0 }] }),
  ]),
  'join-05': lesson('join-05', 'Desafio final', [
    choice('join-05-choice', 'Join correto', 'Qual join mostra usuários mesmo sem pedidos?', ['INNER JOIN', 'LEFT JOIN', 'SELF JOIN', 'CROSS JOIN'], 1, 'LEFT JOIN mantém os usuários sem registros correspondentes.'),
    text('join-05-text', 'Totalização', 'Qual função soma os valores de uma coluna?', 'Para somar totais, usamos {{blank}}.', 'SUM', 'SUM calcula a soma dos valores do grupo.', ['sum']),
    code('join-05-code', 'Total por usuário', 'Complete o join da consulta final:', 'FROM users u LEFT {{blank}} orders o ON u.id = o.user_id', 'JOIN', 'LEFT JOIN permite exibir total zero para quem não tem pedidos.', ['join']),
    writing('join-05-writing', 'Desafio: total gasto', 'Calcule quanto cada usuário gastou, incluindo usuários sem pedidos.', 'SELECT u.name, COALESCE(SUM(o.total), 0) AS total_spent FROM users u LEFT JOIN orders o ON u.id = o.user_id GROUP BY u.id, u.name ORDER BY total_spent DESC', 'SELECT u.name, COALESCE(SUM(o.total), 0) AS total_spent\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY ', ['Use LEFT JOIN.', 'Some orders.total.', 'Troque NULL por 0 com COALESCE.', 'Ordene o total do maior para o menor.'], 'Desafio concluído: você já consegue combinar tabelas e produzir uma métrica real.', { columns: ['name', 'total_spent'], rows: [{ name: 'João Silva', total_spent: 380.5 }, { name: 'Maria Souza', total_spent: 89.9 }, { name: 'Ana Costa', total_spent: 45 }, { name: 'Carlos Oliveira', total_spent: 0 }, { name: 'Pedro Santos', total_spent: 0 }] }),
  ]),
  'join-06': lesson('join-06', 'Desafio: relatório comercial', [
    choice('join-06-choice', 'Relatório comercial', 'Qual função calcula a quantidade de pedidos?', ['SUM', 'COUNT', 'AVG', 'COALESCE'], 1, 'COUNT conta linhas ou valores não nulos.'),
    text('join-06-text', 'Média', 'Complete a função usada para calcular um valor médio:', 'Para calcular o ticket médio, usamos {{blank}}.', 'AVG', 'AVG retorna a média dos valores.', ['avg']),
    code('join-06-code', 'Agrupando clientes', 'Complete a cláusula de agrupamento:', 'SELECT u.name, AVG(o.total) FROM users u JOIN orders o ON u.id = o.user_id {{blank}} u.id;', 'GROUP BY', 'GROUP BY cria uma linha de métrica por usuário.', ['group by']),
    writing('join-06-writing', 'Desafio: ticket médio', 'Calcule o ticket médio de cada usuário que possui pedidos.', 'SELECT u.name, AVG(o.total) AS average_order FROM users u INNER JOIN orders o ON u.id = o.user_id GROUP BY u.id, u.name ORDER BY average_order DESC', 'SELECT u.name, AVG(o.total) AS average_order\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id\nGROUP BY ', ['Use INNER JOIN.', 'Calcule AVG(o.total).', 'Agrupe por usuário.', 'Ordene pela média decrescente.'], 'Você transformou JOINs em um relatório comercial acionável.', { columns: ['name', 'average_order'], rows: [{ name: 'João Silva', average_order: 190.25 }, { name: 'Maria Souza', average_order: 89.9 }, { name: 'Ana Costa', average_order: 45 }] }),
  ]),
}

export function getSqlLessonSession(lessonId = 'sql-intro-01'): LessonSession {
  return structuredClone(sqlLessonSessions[lessonId] ?? sqlLessonSessions['sql-intro-01'])
}

export { sqlLessonSessions }
