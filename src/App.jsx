import { useEffect, useRef, useState } from 'react'
import './App.css'

// 1. Ссылка на твой другой сайт («Выговорись»)
const VENT_SITE_URL = 'https://example.com/vent'

// 2. Вставь сюда ссылку на опубликованный CSV из Google Таблицы
const GOOGLE_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSZ_tIuB7SW6_1LRDbQDT8p-QazGpTuplF2m4ejHxBPeKANRL7ow2NYoG86IFdESZO9WbdRlLIHQPgp/pub?gid=0&single=true&output=csv'

// Картинки аватарок из папки public/
const USER_AVATAR_URL = '/heart-avatar.png'
const VIS_AVATAR_URL = '/sword-avatar.png'

// Подпись под именем в шапке собеседника
const VIS_A_VIS_STATUS = 'В плену своего избегания'

// Текст правил для модального окна (можно править прямо здесь)
const RULES_ITEMS = [
  'Это пространство для честных сообщений, они никуда не отправляются, чисто как груша для битья, для сбрасывания пара.',
  'Можешь обзывать собеседника как хочешь, ограничений нет.',
  'Писать можешь тоже все что хочешь, никто не узнает.',
  'Имя собеседника и вся переписка живут только в текущей вкладке — при закрытии или обновлении сайта всё исчезает.',
  'Сайт создан исключительно для моральной поддержки, так как автор сам находился в этом состоянии.',
  'Фразы поддержки подбираются случайно из списка и не сохраняются на сервере.',
  'Не используй сайт как замену реальной помощи, если становится совсем тяжело обратись к психологу, или к друзьям.',
  'Ты не одна зайка.',
]

// Запасной список (используется, пока ссылка не вставлена или если таблица недоступна)
const FALLBACK_PHRASES = [
  'Он знает твой номер и соц сети, если бы ему было важна ваша связь, он бы объявился.',
  'Твоя ценность не определяется его вниманием.',
  'Станет легче, обещаю.',
  'Ты достигнешь предела, до которого будешь позволять ему с собой так поступать.',
  'Его игнор – знак что тебя кто-то оберегает от плохого.',
  'Хотела бы для своей дочери такого парня?',
  'Твой человек не уйдет от тебя.',
  'Ты не должна себя ломать ради другого человека, ты уникальна',
  'Когда мужское раздавали, его на три буквы послали)',
  'Он даже ногтя твоего не стоит, а ты на него время тратишь.',
  'Он не последний поезд.',
  'И тебе нужен взрослый ребенок?',
  'Карма существует.',
  'Назло ему стань лучшей версией себя!',
  'Да кто он вообще такой чтобы занимать твое драгоценное время?',
  'Проблема не в тебе.',
  'Не теряй себя из-за того кому на тебя плевать.',
  'Любовь не заслуживают, она либо есть, либо её нет.',
  'Поставь точку и живи как ты хочешь!',
  'В будущем ты встретишь настоящего мужчину.',
  'Долго будешь себя не уважать?',
  'Как говорила Олечка Бузова: Если надо объяснять, значит не надо объяснять.',
  'Это тебя истощает.',
  'Спасибо Богу за то, что было, и с божьей помощью закончилось.',
  'Бриллианту, как тебе, прощаются острые грани.',
  'Ты сладкий персик, но у него на них аллергия.',
  'Чем ярче горят мосты за тобой, тем светлее путь, по которому ты идешь',
  'Ты путаешь любовь с зависимостью',
  'Ты пытаешься понять того, кто сам себя не понимает.',
  'Ты хочешь в нем видеть того человека, каким он никогда не был.',
  'Зачем мусор с помойки тащишь?',
  'Ты не обязана заслуживать любовь хорошим поведением.',
  'Иногда отсутствие ответа — тоже ответ.',
  'Не путай редкие проявления внимания с постоянной заботой.',
  'Ты скучаешь по воспоминаниям, а не обязательно по тому, что происходит сейчас.',
  'Человек, которому ты действительно дорога, не будет постоянно заставлять тебя сомневаться в этом.',
  'Сколько ещё раз ты готова пережить одно и то же ради надежды, что всё изменится?',
  'Не превращай чужое безразличие в доказательство собственной неполноценности.',
  'Ты не можешь построить отношения за двоих.',
  'Иногда нужно перестать искать объяснения там, где достаточно посмотреть на поступки.',
  'Тебе не нужно быть удобной, чтобы тебя не бросили.',
  'Пока ты ждёшь его сообщения, твоя жизнь продолжает проходить мимо.',
  'Не каждый человек, которого ты потеряла, был твоей потерей.',
  'Ты заслуживаешь отношений, в которых не приходится выпрашивать внимание.',
  'Перестань придумывать оправдания человеку, который не ищет оправданий для себя.',
  'Ты можешь любить человека и одновременно понимать, что он тебе не подходит.',
  'Не позволяй нескольким хорошим моментам оправдывать месяцы плохого отношения.',
  'Твоя жизнь не должна превращаться в ожидание чужого решения.',
  'Ты не обязана возвращаться туда, откуда с таким трудом выбиралась.',
  'Если тебе постоянно больно рядом с человеком, это уже повод задуматься.',
  'Не проверяй его страницу. Ты всё равно не найдёшь там ответов на свои вопросы.',
  'Ты можешь скучать, но это не значит, что нужно возвращаться.',
  'Не делай из человека целую вселенную, забывая, что у тебя есть своя.',
  'Ты не проиграла только потому, что кто-то не захотел остаться.',
  'Иногда самое достойное сообщение — то, которое ты так и не отправила.',
  'Не нужно доказывать свою ценность человеку, который её не замечает.',
  'Ты тратишь силы на анализ его поведения, которые могла бы потратить на собственную жизнь.',
  'Не жди, пока человек причинит тебе ещё больше боли, чтобы разрешить себе уйти.',
  'Тебе необязательно перестать любить его сегодня. Достаточно сегодня не причинять боль себе.',
  'Ты не можешь заставить человека выбрать тебя, но можешь сама перестать выбирать то, что тебя разрушает.',
  'Однажды ты будешь рада, что эта история закончилась именно тогда, когда закончилась.',
  'Ты не сможешь заставить его действовать, доказывая что-то.',
  'Он сам всё понимает, но не просто не хочет.',
  'Хочешь чтобы он сам появился? Забери всю свою невзаимную энергию и займись собой (Спойлер: когда он появится, ты уже тогда осознаешь, как плохо он с тобой поступал и сама сделаешь ему больно)',
  'Он почувствует потерю только тогда, когда ты перестанешь питать его своей энергией.',
  'А ведь ты важна и любима без его участия в твоей жизни…',
  'Тебе судьба уготовила кого-то получше',
  'Искренне пожелай ему удачи и отпусти, тогда карма настигнет его за всё плохое к тебе.',
  'Почему он может себе позволить жить без страданий о тебе, а ты нет? Позволь и себе.',
  'Когда захочешь ему написать в реальности, представь его лицо в момент получения сообщения где он вздыхает и думает: «Когда же она уже от меня отстанет». Ты не достойна такого отношения к себе.',
]

// Парсим первый столбец CSV (корректно учитываем запятые и кавычки внутри фраз)
function parseFirstColumnCsv(csvText) {
  const rows = []
  let row = []
  let cell = ''
  let insideQuotes = false

  for (let i = 0; i < csvText.length; i += 1) {
    const char = csvText[i]
    const nextChar = csvText[i + 1]

    if (insideQuotes) {
      if (char === '"' && nextChar === '"') {
        cell += '"'
        i += 1
      } else if (char === '"') {
        insideQuotes = false
      } else {
        cell += char
      }
    } else if (char === '"') {
      insideQuotes = true
    } else if (char === ',') {
      row.push(cell)
      cell = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && nextChar === '\n') i += 1
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else {
      cell += char
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell)
    rows.push(row)
  }

  return rows
    .map((r) => (r[0] || '').trim())
    .filter(Boolean)
}

function createShuffledDeck(items, excludeLast = '') {
  const deck = [...items]
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }

  if (deck.length > 1 && deck[deck.length - 1] === excludeLast) {
    const swapIdx = Math.floor(Math.random() * (deck.length - 1))
    ;[deck[deck.length - 1], deck[swapIdx]] = [deck[swapIdx], deck[deck.length - 1]]
  }

  return deck
}

function SwordAvatar() {
  return (
    <span className="vis-avatar" aria-hidden="true">
      <img
        src={VIS_AVATAR_URL}
        alt=""
        className="vis-avatar__img"
      />
    </span>
  )
}

function UserHeartAvatar() {
  return (
    <span className="user-avatar" aria-hidden="true">
      <img
        src={USER_AVATAR_URL}
        alt=""
        className="user-avatar__img"
      />
    </span>
  )
}

function App() {
  const [personName, setPersonName] = useState('')
  const [nameInput, setNameInput] = useState('')
  const [started, setStarted] = useState(false)
  const [messageInput, setMessageInput] = useState('')
  const [messages, setMessages] = useState([])
  const [phrases, setPhrases] = useState(FALLBACK_PHRASES)
  const [phraseDeck, setPhraseDeck] = useState(() => createShuffledDeck(FALLBACK_PHRASES))
  const [lastPhrase, setLastPhrase] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [rulesOpen, setRulesOpen] = useState(false)

  const messagesEndRef = useRef(null)
  const composerRef = useRef(null)

  useEffect(() => {
    if (!GOOGLE_SHEET_CSV_URL.trim()) return

    let cancelled = false

    fetch(GOOGLE_SHEET_CSV_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Не удалось загрузить таблицу')
        return res.text()
      })
      .then((csvText) => {
        if (cancelled) return
        const loaded = parseFirstColumnCsv(csvText)
        if (loaded.length > 0) {
          setPhrases(loaded)
          setPhraseDeck(createShuffledDeck(loaded))
        }
      })
      .catch((err) => {
        console.warn('Используем запасной список фраз:', err)
      })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (!menuOpen && !rulesOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setRulesOpen(false)
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen, rulesOpen])

  function resizeComposer(element) {
    if (!element) return
    element.style.height = 'auto'
    element.style.height = `${Math.min(element.scrollHeight, 240)}px`
  }

  function startChat(event) {
    event.preventDefault()
    const trimmed = nameInput.trim()
    if (!trimmed) return

    setPersonName(trimmed)
    setStarted(true)
  }

  function pickNextPhrase() {
    if (!phrases.length) return ''

    let currentDeck = phraseDeck
    if (currentDeck.length === 0) {
      currentDeck = createShuffledDeck(phrases, lastPhrase)
    }

    const nextPhrase = currentDeck[currentDeck.length - 1]
    const remainingDeck = currentDeck.slice(0, -1)

    setPhraseDeck(remainingDeck)
    setLastPhrase(nextPhrase)
    return nextPhrase
  }

  function submitMessage() {
    const text = messageInput.trim()
    if (!text) return

    const phrase = pickNextPhrase()
    const baseId = Date.now() + Math.random()

    setMessages((prev) => [
      ...prev,
      { id: `${baseId}-user`, type: 'user', text },
      ...(phrase ? [{ id: `${baseId}-support`, type: 'support', text: phrase }] : []),
    ])

    setMessageInput('')
    if (composerRef.current) {
      composerRef.current.style.height = ''
    }
  }

  function handleMessageSubmit(event) {
    event.preventDefault()
    submitMessage()
  }

  function handleComposerKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submitMessage()
    }
  }

  function openRulesModal() {
    setMenuOpen(false)
    setRulesOpen(true)
  }

  function closeOverlays() {
    setRulesOpen(false)
    setMenuOpen(false)
  }

  return (
    <main className={`stage ${!started ? 'stage--naming' : 'stage--chat'}`}>
      <header className="top-bar">
        {started && (
          <button
            type="button"
            className={`menu-button ${menuOpen ? 'menu-button--active' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            title="Меню"
          >
            <span />
            <span />
            <span />
          </button>
        )}

        {started ? (
          <div className="vis-header">
            <div className="vis-header__inner">
              <SwordAvatar />
              <div className="vis-header__meta">
                <div className="vis-header__name">{personName}</div>
                <div className="vis-header__status">{VIS_A_VIS_STATUS}</div>
              </div>
            </div>
            <div className="vis-header__line" />
          </div>
        ) : (
          <div className="header-pill header-pill--ghost" aria-hidden="true" />
        )}
      </header>

      {!started ? (
        <section className="naming-overlay" aria-label="Ввод имени">
          <form className="naming-card" onSubmit={startChat}>
            <label className="naming-title" htmlFor="vis-a-vis-input">
              Обзови своего визави
            </label>

            <div className="naming-input-wrap">
              <input
                id="vis-a-vis-input"
                className="naming-input"
                type="text"
                autoFocus
                maxLength={40}
                value={nameInput}
                onChange={(event) => setNameInput(event.target.value)}
              />
            </div>

            <button
              className="naming-submit"
              type="submit"
              disabled={!nameInput.trim()}
            >
              Полетели писать
            </button>
          </form>
        </section>
      ) : (
        <section className="chat-stream" aria-live="polite">
          {messages.map((item) =>
            item.type === 'user' ? (
              <div className="user-row" key={item.id}>
                <div className="user-bubble">{item.text}</div>
                <UserHeartAvatar />
              </div>
            ) : (
              <div className="support-row" key={item.id}>
                <div className="support-pill">{item.text}</div>
              </div>
            ),
          )}
          <div ref={messagesEndRef} />
        </section>
      )}

      <form className="composer-wrap" onSubmit={handleMessageSubmit}>
        <div className={`composer-box ${!started ? 'composer-box--ghost' : ''}`}>
          <textarea
            ref={composerRef}
            className="composer-input"
            rows={1}
            placeholder="Напиши ему..."
            disabled={!started}
            value={messageInput}
            onChange={(event) => {
              setMessageInput(event.target.value)
              resizeComposer(event.target)
            }}
            onKeyDown={handleComposerKeyDown}
          />
        </div>
      </form>

      {(menuOpen || rulesOpen) && (
        <div
          className="blur-backdrop"
          onClick={closeOverlays}
          role="presentation"
        >
          {menuOpen && !rulesOpen && (
            <nav
              className="menu-dropdown"
              aria-label="Меню"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="menu-item"
                onClick={openRulesModal}
              >
                Правила
              </button>
              <a
                className="menu-item"
                href={VENT_SITE_URL}
                onClick={() => setMenuOpen(false)}
              >
                Выговорись
              </a>
            </nav>
          )}

          {rulesOpen && (
            <section
              className="rules-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="rules-modal-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="rules-modal__head">
                <h2 id="rules-modal-title" className="rules-modal__title">
                  Правила
                </h2>
                <button
                  type="button"
                  className="rules-modal__close"
                  onClick={closeOverlays}
                  aria-label="Закрыть правила"
                >
                  ×
                </button>
              </div>

              <ul className="rules-modal__list">
                {RULES_ITEMS.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>

              <button
                type="button"
                className="rules-modal__cta"
                onClick={closeOverlays}
              >
                Понятно
              </button>
            </section>
          )}
        </div>
      )}
    </main>
  )
}

export default App