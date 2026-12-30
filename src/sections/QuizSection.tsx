import { useState } from 'react'
import { SectionTitle, Card, Badge, NoteBox } from '../components/ui'
import { quizQuestions } from '../data/gameData'

type AnswerState = 'unanswered' | 'correct' | 'wrong'

export default function QuizSection() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [finished, setFinished] = useState(false)

  const question = quizQuestions[current]
  const selected = answers[current]
  const answered = selected !== undefined
  const isCorrect = answered && selected === question.correctIndex

  const score = Object.entries(answers).filter(([q, a]) => quizQuestions[Number(q)].correctIndex === a).length

  const answer = (index: number) => {
    if (answered) return
    setAnswers((prev) => ({ ...prev, [current]: index }))
  }

  const next = () => {
    if (current < quizQuestions.length - 1) {
      setCurrent(current + 1)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    setAnswers({})
    setCurrent(0)
    setFinished(false)
  }

  const questionStatus = (i: number): AnswerState => {
    if (answers[i] === undefined) return 'unanswered'
    return answers[i] === quizQuestions[i].correctIndex ? 'correct' : 'wrong'
  }

  if (finished) {
    const percentage = Math.round((score / quizQuestions.length) * 100)
    const verdict =
      percentage === 100
        ? { icon: '🏆', title: 'PERFEITO! Verdadeiro Portador da Luz!', color: '#fbbf24', text: 'Você dominou todas as regras. A Escuridão não tem chance contra você!' }
        : percentage >= 80
          ? { icon: '🌟', title: 'Excelente, Portador da Luz!', color: '#a78bfa', text: 'Você conhece bem o jogo. Revise os pontos errados e estará pronto para o Inferno!' }
          : percentage >= 60
            ? { icon: '📜', title: 'Bom começo, aprendiz!', color: '#60a5fa', text: 'Você já entende o essencial. Releia as seções das perguntas erradas e tente de novo.' }
            : { icon: '🕯️', title: 'A Escuridão ainda é forte...', color: '#ef4444', text: 'Volte às seções de Como Jogar e Combate, estude com calma e retorne mais preparado!' }

    return (
      <div>
        <SectionTitle icon="🧠" title="Resultado do Quiz" subtitle="Veja como você se saiu e revise as respostas." />
        <Card className="text-center mb-6 border-2" >
          <div className="text-7xl mb-4" aria-hidden>{verdict.icon}</div>
          <h2 className="font-display text-3xl font-bold mb-2" style={{ color: verdict.color }}>
            {verdict.title}
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-6">{verdict.text}</p>
          <div className="inline-flex flex-col items-center rounded-2xl border border-abyss-600 bg-abyss-900/70 px-10 py-6">
            <span className="font-display text-6xl font-bold text-ember-300">
              {score}/{quizQuestions.length}
            </span>
            <span className="text-gray-400 text-sm mt-1">{percentage}% de acerto</span>
          </div>
          <div className="mt-6">
            <button
              onClick={restart}
              className="rounded-xl bg-gradient-to-r from-ember-600 to-ember-400 px-8 py-3.5 font-display text-lg font-bold text-abyss-950 shadow-lg shadow-ember-500/25 hover:brightness-110 transition-all"
            >
              ↺ Refazer o Quiz
            </button>
          </div>
        </Card>

        {/* Review */}
        <h3 className="font-display text-xl font-bold text-ember-300 mb-4">Revisão das respostas</h3>
        <div className="space-y-3">
          {quizQuestions.map((q, i) => {
            const status = questionStatus(i)
            return (
              <Card key={i} className={status === 'correct' ? 'border-emerald-400/40' : status === 'wrong' ? 'border-blood-400/40' : ''}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl shrink-0" aria-hidden>
                    {status === 'correct' ? '✅' : status === 'wrong' ? '❌' : '⬜'}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-100 text-sm sm:text-base">
                      {i + 1}. {q.question}
                    </p>
                    <p className="text-sm mt-1.5">
                      <span className="text-gray-400">Sua resposta: </span>
                      <span className={status === 'correct' ? 'text-emerald-300' : 'text-blood-400'}>
                        {answers[i] !== undefined ? q.options[answers[i]] : '—'}
                      </span>
                    </p>
                    {status === 'wrong' && (
                      <p className="text-sm mt-1">
                        <span className="text-gray-400">Correta: </span>
                        <span className="text-emerald-300">{q.options[q.correctIndex]}</span>
                      </p>
                    )}
                    <p className="text-xs sm:text-sm text-spectral-300/90 mt-2 leading-relaxed">💡 {q.explanation}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div>
      <SectionTitle
        icon="🧠"
        title="Quiz das Regras"
        subtitle={`${quizQuestions.length} perguntas sobre tudo que você aprendeu. Sem pressa — cada resposta vem com explicação!`}
      />

      {/* Progress dots */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {quizQuestions.map((_, i) => {
          const status = questionStatus(i)
          return (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-8 w-8 rounded-lg text-xs font-bold border transition-all ${
                i === current
                  ? 'border-ember-400 bg-ember-500/25 text-ember-300 scale-110'
                  : status === 'correct'
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                    : status === 'wrong'
                      ? 'border-blood-400/50 bg-blood-500/15 text-blood-400'
                      : 'border-abyss-600 bg-abyss-800/60 text-gray-500 hover:border-spectral-400/50'
              }`}
              aria-label={`Pergunta ${i + 1}`}
            >
              {i + 1}
            </button>
          )
        })}
      </div>

      <Card className="fade-up" >
        <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
          <Badge color="#a78bfa">{question.category}</Badge>
          <span className="text-sm text-gray-400 font-semibold">
            Pergunta {current + 1} de {quizQuestions.length}
          </span>
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-bold text-gray-100 mb-5 leading-snug" key={current}>
          {question.question}
        </h2>

        <div className="space-y-3 mb-5">
          {question.options.map((option, i) => {
            const isSelected = selected === i
            const isRight = i === question.correctIndex
            let style = 'border-abyss-600/60 bg-abyss-900/50 hover:border-spectral-400/60 text-gray-200'
            if (answered) {
              if (isRight) style = 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
              else if (isSelected) style = 'border-blood-400 bg-blood-500/15 text-blood-400'
              else style = 'border-abyss-600/40 bg-abyss-900/30 text-gray-500'
            }
            return (
              <button
                key={i}
                onClick={() => answer(i)}
                disabled={answered}
                className={`w-full text-left rounded-xl border-2 px-4 py-3.5 font-medium transition-all flex items-center gap-3 ${style} ${!answered ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                    answered && isRight
                      ? 'border-emerald-400 text-emerald-300'
                      : answered && isSelected
                        ? 'border-blood-400 text-blood-400'
                        : 'border-abyss-600 text-gray-400'
                  }`}
                >
                  {answered && isRight ? '✓' : answered && isSelected ? '✗' : String.fromCharCode(65 + i)}
                </span>
                {option}
              </button>
            )
          })}
        </div>

        {answered && (
          <div className="fade-up">
            <NoteBox type={isCorrect ? 'tip' : 'danger'}>
              <strong>{isCorrect ? 'Resposta correta! 🎉' : 'Não foi dessa vez! 💀'}</strong> {question.explanation}
            </NoteBox>
            <button
              onClick={next}
              className="mt-4 w-full rounded-xl bg-gradient-to-r from-ember-600 to-ember-400 py-3.5 font-display text-lg font-bold text-abyss-950 shadow-lg shadow-ember-500/25 hover:brightness-110 transition-all"
            >
              {current < quizQuestions.length - 1 ? 'Próxima pergunta →' : 'Ver resultado final 🏁'}
            </button>
          </div>
        )}
      </Card>

      {/* Live score */}
      <p className="mt-4 text-center text-sm text-gray-400">
        Acertos até agora: <strong className="text-ember-300">{score}</strong> / {Object.keys(answers).length} respondidas
      </p>
    </div>
  )
}
