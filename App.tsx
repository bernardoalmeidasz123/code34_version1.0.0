import React, { useState, useEffect } from 'react';
import { User, Screen, Course, Exercise, ADMIN_EMAIL, PIX_KEY, Purchase } from './types';
import { DB, BADGES_DATA } from './services/db';

// --- ICONS ---
const Icons = {
  Lock: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2-2H6a2 2 0 00-2-2H6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
  Unlock: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>,
  Check: () => <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>,
  Back: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>,
  Home: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  User: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
  Admin: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [screen, setScreen] = useState<Screen>('SPLASH');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  
  // Initialize
  useEffect(() => {
    setTimeout(() => {
      const currentUser = DB.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
        setScreen('HOME');
      } else {
        setScreen('LOGIN');
      }
    }, 1500);
  }, []);

  const handleLogout = () => {
    DB.logout();
    setUser(null);
    setScreen('LOGIN');
  };

  const isAdmin = user?.email === ADMIN_EMAIL;

  // --- SUB-COMPONENTS ---

  const SplashScreen = () => (
    <div className="flex flex-col items-center justify-center h-full bg-blue-600 text-white">
      <div className="text-6xl font-bold mb-4">Code34</div>
      <div className="animate-pulse text-sm font-medium">Carregando seus estudos...</div>
    </div>
  );

  const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      try {
        let u;
        if (isRegister) {
          u = DB.createUser(email.split('@')[0], email, pass);
        } else {
          u = DB.loginUser(email, pass);
        }
        setUser(u);
        setScreen('HOME');
      } catch (err: any) {
        setError(err.message);
      }
    };

    return (
      <div className="flex flex-col justify-center h-full p-8 bg-white">
        <h1 className="text-3xl font-bold text-blue-800 mb-2">{isRegister ? 'Criar Conta' : 'Bem-vindo'}</h1>
        <p className="text-gray-500 mb-8">Aprenda a programar na prática.</p>
        
        {error && <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="email" placeholder="E-mail" required
            className="w-full p-4 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={email} onChange={e => setEmail(e.target.value)}
          />
          <input 
            type="password" placeholder="Senha" required
            className="w-full p-4 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={pass} onChange={e => setPass(e.target.value)}
          />
          <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition">
            {isRegister ? 'Cadastrar' : 'Entrar'}
          </button>
        </form>

        <button onClick={() => setIsRegister(!isRegister)} className="mt-6 text-blue-600 text-sm font-medium text-center">
          {isRegister ? 'Já tem conta? Entre aqui.' : 'Novo por aqui? Crie sua conta.'}
        </button>
      </div>
    );
  };

  const HomeScreen = () => {
    const courses = DB.getCourses();

    return (
      <div className="flex flex-col h-full bg-gray-50">
        <div className="p-6 bg-white shadow-sm z-10 sticky top-0">
          <h1 className="text-2xl font-bold text-gray-900">Cursos Disponíveis</h1>
          <p className="text-sm text-gray-500">Escolha uma tecnologia para dominar</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
          {courses.map(course => {
            const hasAccess = user && DB.hasAccessToCourse(user.id, course.id);
            const exercises = DB.getCourseExercises(course.id);
            const completedIds = user ? DB.getCompletedExerciseIds(user.id) : [];
            const courseCompletedCount = exercises.filter(e => completedIds.includes(e.id)).length;
            const progress = Math.round((courseCompletedCount / exercises.length) * 100);

            return (
              <div 
                key={course.id} 
                onClick={() => {
                  setSelectedCourse(course);
                  setScreen(hasAccess ? 'COURSE_DETAIL' : 'PURCHASE');
                }}
                className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 active:scale-95 transition-transform cursor-pointer relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="text-4xl bg-gray-50 p-2 rounded-lg">{course.icon}</div>
                  {!hasAccess && (
                    <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Icons.Lock /> R$ {course.price.toFixed(2)}
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-800">{course.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{course.description}</p>
                
                {hasAccess ? (
                   <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                     <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{width: `${progress}%`}}></div>
                     <span className="text-xs text-green-600 font-bold mt-1 block">{progress}% Concluído</span>
                   </div>
                ) : (
                  <div className="text-blue-600 text-sm font-bold mt-2">Toque para desbloquear</div>
                )}
              </div>
            );
          })}
        </div>
        <BottomNav />
      </div>
    );
  };

  const PurchaseScreen = () => {
    if (!selectedCourse || !user) return null;
    const [proof, setProof] = useState<string>('');
    const [submitted, setSubmitted] = useState(false);
    
    // Check if already pending
    const existingPurchases = DB.getAllPurchases().filter(p => p.user_id === user.id && p.course_id === selectedCourse.id && p.status === 'PENDING');
    const isPending = existingPurchases.length > 0;

    const handleConfirm = () => {
      if (!proof && !isPending) return;
      if (!isPending) {
        DB.createPurchase(user.id, selectedCourse.id, proof);
      }
      setSubmitted(true);
    };

    if (submitted || isPending) {
      return (
        <div className="flex flex-col h-full bg-white p-6 justify-center items-center text-center">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Pagamento em Análise</h2>
          <p className="text-gray-500 mb-8">Recebemos seu comprovante! O administrador analisará em breve. Você receberá acesso assim que for aprovado.</p>
          <button onClick={() => setScreen('HOME')} className="w-full bg-gray-100 py-4 rounded-xl font-bold">Voltar ao Início</button>
        </div>
      );
    }

    return (
      <div className="flex flex-col h-full bg-white">
        <div className="p-4 flex items-center border-b">
          <button onClick={() => setScreen('HOME')} className="mr-4"><Icons.Back /></button>
          <span className="font-bold text-lg">Desbloquear Curso</span>
        </div>
        
        <div className="p-6 overflow-y-auto">
          <div className="bg-blue-50 p-6 rounded-2xl mb-6 text-center">
            <div className="text-4xl mb-2">{selectedCourse.icon}</div>
            <h2 className="text-2xl font-bold text-blue-900">{selectedCourse.name}</h2>
            <p className="text-blue-700 text-xl font-bold mt-2">R$ {selectedCourse.price.toFixed(2)}</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">1. Copie a chave PIX</label>
              <div className="flex items-center gap-2">
                <input readOnly value={PIX_KEY} className="w-full bg-gray-100 p-3 rounded text-xs text-gray-500 font-mono truncate" />
                <button 
                  onClick={() => navigator.clipboard.writeText(PIX_KEY)}
                  className="bg-blue-600 text-white p-3 rounded font-bold text-xs shrink-0"
                >Copiar</button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">2. Faça a transferência</label>
              <p className="text-sm text-gray-500">Vá ao app do seu banco e pague o valor exato.</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">3. Envie o comprovante</label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center bg-gray-50">
                <p className="text-sm text-gray-500 mb-2">Clique para simular upload</p>
                <input 
                  type="file" 
                  onChange={(e) => setProof(e.target.value)} 
                  className="text-sm w-full"
                />
              </div>
            </div>

            <button 
              onClick={handleConfirm}
              disabled={!proof}
              className={`w-full py-4 rounded-xl font-bold shadow-lg transition ${proof ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500'}`}
            >
              Enviar Comprovante
            </button>
          </div>
        </div>
      </div>
    );
  };

  const CourseDetailScreen = () => {
    if (!selectedCourse || !user) return null;
    const exercises = DB.getCourseExercises(selectedCourse.id);
    const completedIds = DB.getCompletedExerciseIds(user.id);
    
    // Logic: Exercise N is locked if N-1 is not completed (except first one)
    // Admin sees everything unlocked

    return (
      <div className="flex flex-col h-full bg-white">
        <div className="p-4 bg-blue-600 text-white shadow-md z-10">
          <button onClick={() => setScreen('HOME')} className="mb-2 opacity-80"><Icons.Back /></button>
          <h1 className="text-2xl font-bold">{selectedCourse.name}</h1>
          <p className="opacity-90 text-sm">{selectedCourse.description}</p>
          <div className="mt-2 text-xs bg-blue-700 inline-block px-2 py-1 rounded">
            {completedIds.filter(id => id.startsWith(selectedCourse.id)).length} / 34 Concluídos
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-3 pb-24">
          {exercises.map((ex, index) => {
            const isCompleted = completedIds.includes(ex.id);
            const isLocked = !isAdmin && index > 0 && !completedIds.includes(exercises[index - 1].id);
            const isNext = !isCompleted && !isLocked;

            return (
              <div 
                key={ex.id}
                onClick={() => {
                  if (!isLocked) {
                    setSelectedExercise(ex);
                    setScreen('EXERCISE_DETAIL');
                  }
                }}
                className={`flex items-center p-4 rounded-xl border transition-all ${
                  isLocked ? 'bg-gray-100 border-gray-200 opacity-60' : 
                  isCompleted ? 'bg-green-50 border-green-200' : 
                  'bg-white border-blue-100 shadow-sm hover:shadow-md cursor-pointer'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 font-bold ${
                  isCompleted ? 'bg-green-500 text-white' : 
                  isLocked ? 'bg-gray-300 text-gray-500' : 
                  'bg-blue-600 text-white'
                }`}>
                  {isCompleted ? <Icons.Check /> : ex.order_number}
                </div>
                <div className="flex-1">
                  <h4 className={`font-bold text-sm ${isCompleted ? 'text-green-800' : 'text-gray-800'}`}>
                    {ex.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                      ex.difficulty === 'Fácil' ? 'bg-green-100 text-green-700' :
                      ex.difficulty === 'Médio' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>{ex.difficulty}</span>
                    {isNext && <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded animate-pulse">Próximo</span>}
                  </div>
                </div>
                {isLocked && <div className="text-gray-400"><Icons.Lock /></div>}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const ExerciseScreen = () => {
    if (!selectedExercise || !user) return null;
    const [answer, setAnswer] = useState('');
    const completedIds = DB.getCompletedExerciseIds(user.id);
    const isAlreadyCompleted = completedIds.includes(selectedExercise.id);

    const handleComplete = () => {
      DB.completeExercise(user.id, selectedExercise.id);
      // Logic to move to next or go back
      setScreen('COURSE_DETAIL'); 
    };

    return (
      <div className="flex flex-col h-full bg-white">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <button onClick={() => setScreen('COURSE_DETAIL')} className="text-gray-600"><Icons.Back /></button>
          <span className="font-bold text-gray-700">Exercício {selectedExercise.order_number}</span>
          <div className="w-6"></div> 
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{selectedExercise.title}</h1>
          
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6">
            <h3 className="text-blue-800 font-bold mb-2 text-sm uppercase tracking-wide">Objetivo</h3>
            <p className="text-blue-900 leading-relaxed">{selectedExercise.objective}</p>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-2">Descrição</h3>
            <p className="text-gray-600 leading-relaxed">{selectedExercise.description}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 mb-6">
             <div className="bg-gray-800 text-gray-200 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                <div className="text-gray-500 mb-1 border-b border-gray-700 pb-1">Exemplo de Entrada:</div>
                {selectedExercise.example_in}
             </div>
             <div className="bg-gray-800 text-green-300 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                <div className="text-gray-500 mb-1 border-b border-gray-700 pb-1">Saída Esperada:</div>
                {selectedExercise.example_out}
             </div>
          </div>

          <div className="mb-24">
            <h3 className="font-bold text-gray-900 mb-2">Sua Resposta</h3>
            <textarea 
              className="w-full h-40 p-4 bg-gray-50 border rounded-xl font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              placeholder="// Escreva seu código aqui..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>
        </div>

        <div className="p-4 border-t bg-white absolute bottom-0 w-full">
          <button 
            onClick={handleComplete}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition ${
              isAlreadyCompleted ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isAlreadyCompleted ? 'Concluído ✓' : 'Marcar como Concluído'}
          </button>
        </div>
      </div>
    );
  };

  const AdminPanel = () => {
    const purchases = DB.getAllPurchases();
    const users = DB.getAllUsers();
    const [tab, setTab] = useState<'PENDING' | 'USERS'>('PENDING');

    const pendingPurchases = purchases.filter(p => p.status === 'PENDING');

    return (
      <div className="flex flex-col h-full bg-gray-50">
        <div className="bg-gray-900 text-white p-6">
           <h1 className="text-xl font-bold">Painel Admin</h1>
           <p className="text-xs text-gray-400">{ADMIN_EMAIL}</p>
        </div>
        
        <div className="flex border-b bg-white">
          <button onClick={() => setTab('PENDING')} className={`flex-1 p-4 font-bold text-sm ${tab === 'PENDING' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}>
             Pagamentos ({pendingPurchases.length})
          </button>
          <button onClick={() => setTab('USERS')} className={`flex-1 p-4 font-bold text-sm ${tab === 'USERS' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}>
             Usuários ({users.length})
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pb-24">
          {tab === 'PENDING' && (
             <div className="space-y-4">
                {pendingPurchases.length === 0 && <p className="text-center text-gray-400 mt-10">Nenhum pagamento pendente.</p>}
                {pendingPurchases.map(p => {
                  const pUser = users.find(u => u.id === p.user_id);
                  const pCourse = DB.getCourses().find(c => c.id === p.course_id);
                  return (
                    <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                      <div className="flex justify-between mb-2">
                        <span className="font-bold text-gray-800">{pUser?.name}</span>
                        <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Pendente</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Curso: <strong>{pCourse?.name}</strong></p>
                      <p className="text-xs text-gray-400 mb-3 truncate">Comprovante: {p.proof_path}</p>
                      <div className="flex gap-2">
                        <button onClick={() => DB.processPurchase(p.id, 'APPROVED')} className="flex-1 bg-green-100 text-green-700 py-2 rounded font-bold text-sm hover:bg-green-200">Aprovar</button>
                        <button onClick={() => DB.processPurchase(p.id, 'REJECTED')} className="flex-1 bg-red-100 text-red-700 py-2 rounded font-bold text-sm hover:bg-red-200">Rejeitar</button>
                      </div>
                    </div>
                  );
                })}
             </div>
          )}

          {tab === 'USERS' && (
            <div className="space-y-4">
              {users.map(u => (
                <div key={u.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between">
                   <div>
                     <p className="font-bold text-gray-800">{u.name}</p>
                     <p className="text-xs text-gray-500">{u.email}</p>
                   </div>
                   <div className="text-right">
                      <span className="text-xs text-blue-600 font-bold">
                        {DB.getCompletedExerciseIds(u.id).length} exercícios
                      </span>
                   </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <BottomNav />
      </div>
    );
  };

  const ProfileScreen = () => {
     if (!user) return null;
     const myCoursesCount = DB.getAllPurchases().filter(p => p.user_id === user.id && p.status === 'APPROVED').length;
     const exercisesDone = DB.getCompletedExerciseIds(user.id).length;
     const myBadges = DB.getUserBadges(user.id);
     
     return (
       <div className="flex flex-col h-full bg-white overflow-y-auto pb-20">
         <div className="p-8 flex flex-col items-center border-b bg-gradient-to-b from-white to-gray-50">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-4xl mb-4 border-4 border-white shadow-sm">
               {isAdmin ? '👑' : '👨‍💻'}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-500 mb-6">{user.email}</p>
            
            <div className="flex gap-6 w-full justify-center">
               <div className="text-center p-3 bg-white rounded-lg shadow-sm border w-1/3">
                  <div className="text-2xl font-bold text-blue-600">{myCoursesCount}</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Cursos</div>
               </div>
               <div className="text-center p-3 bg-white rounded-lg shadow-sm border w-1/3">
                  <div className="text-2xl font-bold text-blue-600">{exercisesDone}</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Exercícios</div>
               </div>
            </div>
         </div>
         
         <div className="p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span>Conquistas</span>
              <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full text-gray-600 font-medium">{myBadges.length}/{BADGES_DATA.length}</span>
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mb-8">
              {BADGES_DATA.map(badge => {
                const isUnlocked = myBadges.some(ub => ub.badge_id === badge.id);
                return (
                  <div 
                    key={badge.id}
                    className={`p-3 rounded-xl border flex flex-col items-center text-center transition-all ${
                      isUnlocked ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-100 opacity-60 grayscale'
                    }`}
                  >
                    <div className="text-3xl mb-2">{badge.icon}</div>
                    <div className="font-bold text-xs text-gray-900 mb-1">{badge.name}</div>
                    <div className="text-[10px] text-gray-500 leading-tight">{badge.description}</div>
                  </div>
                );
              })}
            </div>

            <button onClick={handleLogout} className="w-full border border-red-200 text-red-600 py-3 rounded-xl font-bold hover:bg-red-50 transition">
               Sair do App
            </button>
         </div>
         <BottomNav />
       </div>
     );
  };

  const BottomNav = () => (
    <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 flex justify-around py-3 pb-5 shadow-lg z-20">
      <button onClick={() => setScreen('HOME')} className={`flex flex-col items-center ${screen === 'HOME' ? 'text-blue-600' : 'text-gray-400'}`}>
        <Icons.Home />
        <span className="text-[10px] font-bold mt-1">Aprender</span>
      </button>
      
      {isAdmin && (
        <button onClick={() => setScreen('ADMIN_PANEL')} className={`flex flex-col items-center ${screen === 'ADMIN_PANEL' ? 'text-blue-600' : 'text-gray-400'}`}>
          <Icons.Admin />
          <span className="text-[10px] font-bold mt-1">Admin</span>
        </button>
      )}

      <button onClick={() => setScreen('PROFILE')} className={`flex flex-col items-center ${screen === 'PROFILE' ? 'text-blue-600' : 'text-gray-400'}`}>
        <Icons.User />
        <span className="text-[10px] font-bold mt-1">Perfil</span>
      </button>
    </div>
  );

  // --- MAIN RENDER ---
  return (
    <div className="bg-gray-200 min-h-screen flex justify-center items-center">
      <div className="app-container w-full h-screen sm:h-[800px] sm:rounded-3xl sm:border-8 sm:border-gray-800 sm:overflow-hidden bg-white">
        {screen === 'SPLASH' && <SplashScreen />}
        {screen === 'LOGIN' && <LoginScreen />}
        {screen === 'HOME' && <HomeScreen />}
        {screen === 'PURCHASE' && <PurchaseScreen />}
        {screen === 'COURSE_DETAIL' && <CourseDetailScreen />}
        {screen === 'EXERCISE_DETAIL' && <ExerciseScreen />}
        {screen === 'ADMIN_PANEL' && <AdminPanel />}
        {screen === 'PROFILE' && <ProfileScreen />}
      </div>
    </div>
  );
}