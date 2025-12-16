import { Course, Exercise } from '../types';

export const COURSES_DATA: Course[] = [
  { id: 'c_html', name: 'HTML', description: 'Estrutura Web Moderna', price: 29.90, icon: '🌐' },
  { id: 'c_css', name: 'CSS', description: 'Estilização e Layout', price: 29.90, icon: '🎨' },
  { id: 'c_js', name: 'JavaScript', description: 'Lógica e Interatividade', price: 39.90, icon: '⚡' },
  { id: 'c_ts', name: 'TypeScript', description: 'JavaScript Tipado', price: 39.90, icon: '📘' },
  { id: 'c_react', name: 'React', description: 'Componentes e Hooks', price: 49.90, icon: '⚛️' },
  { id: 'c_node', name: 'Node.js', description: 'Backend JavaScript', price: 45.90, icon: '🟢' },
  { id: 'c_php', name: 'PHP', description: 'Web Dinâmica Clássica', price: 35.90, icon: '🐘' },
  { id: 'c_python', name: 'Python', description: 'Flask e Django Basics', price: 45.90, icon: '🐍' },
  { id: 'c_java', name: 'Java', description: 'Spring Boot Enterprise', price: 49.90, icon: '☕' },
  { id: 'c_csharp', name: 'C#', description: 'ASP.NET Core', price: 49.90, icon: '#️⃣' },
  { id: 'c_sql', name: 'SQL', description: 'Banco de Dados Relacional', price: 39.90, icon: '🗄️' },
];

const TOPICS: Record<string, string[]> = {
  'HTML': ['Tags Semânticas', 'Formulários', 'Tabelas', 'Multimídia', 'SEO Básico', 'Estrutura DOM', 'Input Types', 'Meta Tags'],
  'CSS': ['Flexbox', 'Grid Layout', 'Cores e Fontes', 'Responsividade', 'Animações', 'Seletores Avançados', 'Box Model', 'Posicionamento'],
  'JavaScript': ['Variáveis e Tipos', 'Funções', 'Arrays', 'Objetos', 'DOM Manipulation', 'Eventos', 'Fetch API', 'ES6+ Features'],
  'TypeScript': ['Tipagem Estática', 'Interfaces', 'Generics', 'Enums', 'Type Inference', 'Utility Types', 'Classes', 'Modules'],
  'React': ['JSX', 'Components', 'Props', 'useState', 'useEffect', 'Context API', 'React Router', 'Custom Hooks'],
  'Node.js': ['Modules', 'NPM', 'Express Setup', 'Middleware', 'REST API', 'File System', 'Async/Await', 'Event Loop'],
  'PHP': ['Sintaxe Básica', 'Arrays Associativos', 'Funções', 'Superglobals', 'PDO Conexão', 'Sessões', 'Include/Require', 'OOP'],
  'Python': ['Sintaxe e Indentação', 'Listas e Dicionários', 'Funções Lambda', 'Flask Routes', 'Django Models', 'Pip', 'Virtualenv', 'Decorators'],
  'Java': ['Classes e Objetos', 'Herança', 'Polimorfismo', 'Interface', 'Spring Annotations', 'Dependency Injection', 'Maven/Gradle', 'Streams'],
  'C#': ['Namespaces', 'LINQ', 'Async Tasks', 'ASP.NET Controllers', 'Entity Framework', 'Dependency Injection', 'Razor Pages', 'Middleware'],
  'SQL': ['SELECT Basics', 'WHERE Clauses', 'JOINs (Inner, Left)', 'GROUP BY', 'HAVING', 'INSERT/UPDATE', 'CREATE TABLE', 'Subqueries']
};

export const generateExercises = (): Exercise[] => {
  const exercises: Exercise[] = [];

  COURSES_DATA.forEach(course => {
    const topics = TOPICS[course.name] || ['Conceitos Fundamentais', 'Prática Avançada'];
    
    for (let i = 1; i <= 34; i++) {
      let difficulty: 'Fácil' | 'Médio' | 'Difícil' = 'Fácil';
      if (i > 10) difficulty = 'Médio';
      if (i > 25) difficulty = 'Difícil';

      const topicIndex = (i - 1) % topics.length;
      const topic = topics[topicIndex];

      exercises.push({
        id: `${course.id}_ex_${i}`,
        course_id: course.id,
        title: `Aula ${i}: ${topic}`,
        description: `Nesta aula prática número ${i}, vamos explorar o conceito de ${topic} no contexto de ${course.name}.`,
        objective: `Criar uma solução funcional utilizando ${topic}. A solução deve ser eficiente e seguir as boas práticas.`,
        example_in: `Entrada padrão para teste de ${topic}...`,
        example_out: `Saída esperada após processamento...`,
        difficulty,
        order_number: i
      });
    }
  });

  return exercises;
};