import { useState } from 'react'
import { Button } from './components/ui/Button'
import NavigationItem from './components/ui/NavigationItem'
import NoteCard from './components/ui/NoteCard'
import RelatedTopic from './components/ui/RelatedTopic'
import SaveButton from './components/ui/SaveButton'
import SearchBar from './components/ui/SearchBar'
import ShareButton from './components/ui/ShareButton'
import Sidebar from './components/ui/Sidebar'
import Tag from './components/ui/Tag'

function App() {
  const [count, setCount] = useState(0)
  const [activeTab, setActiveTab] = useState('Strona główna')

  const [selectedTopic, setSelectedTopic] = useState('')

  const notes = [
    { title: 'LTP - synapsy', topics: ['LTP', 'Synapsa'] },
    { title: 'Receptory NMDA', topics: ['NMDA', 'LTP'] },
    { title: 'Receptory AMPA', topics: ['AMPA', 'Synapsa'] },
    { title: 'Plastyczność synaptyczna', topics: ['LTP', 'NMDA', 'AMPA'] },
  ]

  const filteredNotes = notes.filter((note) => note.topics.includes(selectedTopic))

  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 p-8 text-slate-900'>
      <div className='text-center'>
        <h1 className='text-4xl font-bold'>Get started</h1>
        <p className='mt-2 text-slate-600'>
          Edit <code className='rounded bg-slate-200 px-1'>src/App.tsx</code> and save to test Hot
          Reload
        </p>
      </div>
      <button
        type='button'
        className='rounded-lg bg-primary px-4 py-2 font-semibold text-white shadow hover:opacity-90 font-display'
        onClick={() => setCount((c) => c + 1)}
      >
        Count is {count}
      </button>

      <Button
        onClick={() => {
          console.log('testing')
        }}
        className='text-white'
      >
        Zapisz
      </Button>
      <Button variant='secondary'>Anuluj</Button>
      <Button variant='ghost' size='sm'>
        Więcej
      </Button>
      <Button variant='danger' disabled>
        Usuń
      </Button>
      <Button size='lg' className='w-full text-yellow-50'>
        Kup teraz
      </Button>
      <SearchBar />
      <Tag label='NEUROBIOLOGIA' />
      <NoteCard
        image='/notatka.png'
        title='LTP - synapsy'
        subject='NEUROBIOLOGIA'
        author='Andrzej.K'
        likes={92}
        comments={35}
      />
      <Sidebar>
        <NavigationItem
          label='Strona główna'
          active={activeTab === 'Strona główna'}
          onClick={() => setActiveTab('Strona główna')}
          icon={
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
            >
              <path d='M3 10L12 2L21 10V22H15V15H9V22H3Z' />
            </svg>
          }
        />

        <NavigationItem
          label='Szukaj notatek'
          active={activeTab === 'Szukaj notatek'}
          onClick={() => setActiveTab('Szukaj notatek')}
          icon={
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
            >
              <circle cx='10' cy='10' r='7' />
              <path d='M15 15L22 22' />
            </svg>
          }
        />

        <NavigationItem
          label='Moje zasoby'
          active={activeTab === 'Moje zasoby'}
          onClick={() => setActiveTab('Moje zasoby')}
          icon={
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
            >
              <path d='M3 5H9L11 7H21V20H3Z' />
            </svg>
          }
        />
        <NavigationItem
          label='Ranking'
          active={activeTab === 'Ranking'}
          onClick={() => setActiveTab('Ranking')}
          icon={
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
            >
              <path d='M7 3H17V9A5 5 0 0 1 7 9Z' />
              <path d='M7 5H3V8Q3 12 8 12' />
              <path d='M17 5H21V8Q21 12 16 12' />
              <path d='M12 14V20M7 21H17' />
            </svg>
          }
        />
        <NavigationItem
          label='Partnerzy'
          active={activeTab === 'Partnerzy'}
          onClick={() => setActiveTab('Partnerzy')}
          icon={
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
            >
              <path d='M2 8L12 3L22 8L12 13Z' />
              <path d='M6 10V17Q12 22 18 17V10' />
              <path d='M22 8V16' />
            </svg>
          }
        />
        <hr
          style={{
            width: '243px',
            border: 'none',
            borderTop: '1px solid #CAB37D',
          }}
        />
        <NavigationItem
          label='Ustawienia'
          active={activeTab === 'Ustawienia'}
          onClick={() => setActiveTab('Ustawienia')}
          icon={
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
            >
              <path d='M9 3H15L16 6L19 5L22 10L19 12L22 14L19 19L16 18L15 21H9L8 18L5 19L2 14L5 12L2 10L5 5L8 6Z' />
              <circle cx='12' cy='12' r='3' />
            </svg>
          }
        />
        <NavigationItem
          label='Pomoc'
          active={activeTab === 'Pomoc'}
          onClick={() => setActiveTab('Pomoc')}
          icon={
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
            >
              <circle cx='12' cy='12' r='10' />
              <path d='M9 8A3 3 0 1 1 13 11Q12 12 12 14' />
              <circle cx='12' cy='17' r='0.5' />
            </svg>
          }
        />
      </Sidebar>

      <SaveButton />

      <ShareButton />

      <div style={{ display: 'flex', gap: '20px' }}>
        {['LTP', 'Synapsa', 'NMDA', 'AMPA'].map((topic) => (
          <RelatedTopic
            key={topic}
            label={topic}
            selected={selectedTopic === topic}
            onClick={() => setSelectedTopic(topic)}
          />
        ))}
      </div>

      {selectedTopic && (
        <div>
          <h2>Notatki związane z: {selectedTopic}</h2>

          {filteredNotes.map((note) => (
            <NoteCard
              key={note.title}
              image='/notatka.png'
              title={note.title}
              subject='NEUROBIOLOGIA'
              author='Andrzej.K'
              likes={92}
              comments={35}
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default App
