export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0b0d26] relative overflow-hidden">
      {/* Fundo com palavras */}
      <div className="absolute inset-0 text-gray-300 dark:text-gray-700 select-none overflow-hidden opacity-20 font-semibold text-2xl p-0 s">
        anotação notas registro observação lembrete escrita rascunho texto digital documento caderno bloco informação dado conteúdo registro digital anotação automática armazenamento sincronização nuvem memória digital captura organização classificação categorização estrutura textual edição compartilhamento colaboração anotação inteligente anotação contextual anotar revisar salvar registrar compreender lembrar processar síntese resumo texto contínuo escrita automática processamento textual interpretação digital sistema de anotações ambiente interativo registro neural armazenamento simbólico fluxo de texto edição colaborativa anotação em tempo real anotação online captura de ideias mapeamento conceitual marcação digital documento cognitivo observação automatizada comentário digital reflexão anotada revisão automática memória de contexto memória semântica anotação morfológica análise linguística morfologia sintaxe semântica pragmática texto digital linguagem natural estrutura sintática análise morfossintática compreensão semântica representação lexical unidade linguística significado sentido vocábulo expressão contexto discurso palavra frase oração sujeito predicado verbo substantivo adjetivo flexão derivação combinação lexical coesão textual coerência discursiva representação simbólica gramática computacional análise estrutural linguagem artificial linguagem natural processamento de linguagem natural reconhecimento de padrões compreensão automática modelo de linguagem inteligência artificial aprendizado de máquina rede neural algoritmo computação cognitiva inteligência computacional processamento neural sistema interativo comunicação digital interação homem máquina diálogo automático conversa digital chat conversa natural troca de mensagens resposta automática chatbot agente conversacional sistema cognitivo interação linguística compreensão de contexto resposta contextual conversação inteligente comunicação neural processamento simbólico raciocínio linguístico modelo estatístico codificação decodificação embeddings vetorização representação vetorial estrutura conceitual compreensão textual geração automática tradução automática síntese de texto interpretação automática produção linguística comunicação textual entendimento semântico análise estrutural análise de discurso análise morfológica processamento morfossintático raciocínio simbólico raciocínio distribuído aprendizado supervisionado aprendizado profundo raciocínio contextual rede semântica sistema de compreensão linguagem digital interface conversacional plataforma cognitiva software de diálogo ambiente virtual interação contínua comunicação fluida resposta inteligente assistente virtual assistente pessoal compreensão de fala reconhecimento de voz transcrição automática linguagem falada texto gerado comunicação automatizada processamento digital representação cognitiva estrutura semântica campo lexical mapa conceitual gramática neural compreensão sintática compreensão semântica raciocínio automático associação de ideias aprendizado contextual representação neural pensamento digital consciência linguística inteligência simbólica estrutura lógica cognição artificial linguagem estruturada processamento de dados armazenamento distribuído arquitetura digital sistema em nuvem banco de dados digital organização automática classificação semântica anotação neural estrutura computacional anotação conectada registro em tempo real interação semântica geração neural texto automatizado reflexão digital anotação colaborativa compreensão artificial anotação integrada sistema de escrita digital memória de anotações busca semântica registro automático categorização digital anotação linguística organização neural síntese automática texto interativo linguagem computacional inteligência de texto processamento distribuído fluxo linguístico compreensão cognitiva anotação de conversas análise de mensagens geração contextual aprendizado neural estrutura simbólica diálogo inteligente interação adaptativa texto neural raciocínio digital escrita simbólica anotação em linguagem natural memória contextual armazenamento inteligente compreensão de anotações processamento de conversas linguagem em rede comunicação simbólica anotação estruturada raciocínio automático anotação de ideias organização sintática anotação semântica estrutura digital análise cognitiva digitalização textual processamento cognitivo texto neural registro simbólico anotação e linguagem interação sintática sistema digital raciocínio artificial diálogo semântico anotação contextual comunicação neural estrutura morfossintática anotação cognitiva processamento colaborativo inteligência conversacional armazenamento de ideias registro contínuo compreensão de linguagem pensamento sintético fluxo neural anotação inteligente comunicação sintética linguagem automática anotação simbólica compreensão textual digital registro interativo texto morfológico anotação adaptativa análise linguística digital anotação automatizada aprendizado linguístico organização cognitiva memória sintática texto simbólico interação cognitiva compreensão neural anotação digital contínua
      </div>

      {/* Nome do sistema fora do card */}
      <h1 className="text-4xl font-bold text-white mb-6 z-10">ChatNotes</h1>

      {/* Card de login - mais largo e com layout horizontal */}
      <div className="bg-[#111336] p-10 rounded-2xl shadow-2xl w-[600px] flex items-center z-10" style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3), 0 1px 8px rgba(0, 0, 0, 0.1)' }}>
        {/* Área da logo e boas-vindas à esquerda */}
        <div className="flex flex-col items-center mr-8">
          <p className="text-gray-300 text-lg mb-2">Bem-vindo</p>
          <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mb-6">
            {/* Corrigido: caminho relativo ou URL para a imagem. Substitua pelo caminho correto do seu projeto. */}
            <img src="public/logo.png" alt="Logo" className="w-10 h-10" />
          </div>
        </div>

        {/* Área dos campos de login à direita */}
        <div className="flex-1">
          {/* Texto acima dos campos */}
          <p className="text-gray-400 text-sm mb-4">Entrar ou criar conta:</p>

          {/* Campos de login */}
          <form className="w-full flex flex-col gap-4">
            <div>
              <label className="text-gray-400 text-sm">E-mail</label>
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full mt-1 p-3 rounded-md bg-[#1a1c3b] text-white border border-transparent focus:border-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm">Senha</label>
              <input
                type="password"
                placeholder="********"
                className="w-full mt-1 p-3 rounded-md bg-[#1a1c3b] text-white border border-transparent focus:border-purple-500 outline-none"
              />
            </div>

            {/* Botões */}
            <div className="flex items-center justify-between text-sm text-gray-400">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-purple-500" />
                Lembrar senha
              </label>
              <a href="#" className="hover:text-purple-400">
                Esqueceu?
              </a>
            </div>

            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-md font-semibold mt-3 transition">
              Entrar
            </button>

            <button className="w-full border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white p-3 rounded-md font-semibold transition">
              Criar conta
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}