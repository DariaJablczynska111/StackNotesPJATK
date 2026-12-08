import { useState } from 'react'
import Tag from './Tag'
import './NoteCard.css'

type NoteCardProps = {
  image: string
  title: string
  subject: string
  author: string
  likes: number
  comments: number
}

export default function NoteCard({
  image,
  title,
  subject,
  author,
  likes,
  comments,
}: NoteCardProps) {
  const [liked, setLiked] = useState(false)

  const toggleLike = () => {
    setLiked((prev) => !prev)
  }
  const openNote = () => {
    alert(`Otwierasz notatkę: ${title}`)
  }
  const filterSubject = () => {
    alert(`Wybrany przedmiot: ${subject}`)
  }
  const openComments = () => {
    alert(`Komentarze do notatki: ${title}`)
  }
  const openAuthor = () => {
    alert(`Profil użytkownika: ${author}`)
  }
  return (
    <article className='note-card'>
      <div className='note-image'>
        <button type='button' className='note-open-image' onClick={openNote}>
          <img src={image} alt={title} />
        </button>
        <button type='button' className='note-card-tag' onClick={filterSubject}>
          <Tag label={subject} />
        </button>
      </div>

      <h2 className='note-title'>
        <button type='button' className='note-open-title' onClick={openNote}>
          {title}
        </button>
      </h2>

      <button type='button' className='note-author' onClick={openAuthor}>
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
          aria-hidden='true'
        >
          <circle cx='12' cy='7' r='4' />
          <path d='M3 22v-2a9 9 0 0 1 18 0v2Z' />
        </svg>
        <span>• {author}</span>
      </button>

      <div className='note-stats'>
        <button
          type='button'
          className='note-like'
          onClick={toggleLike}
          aria-pressed={liked}
          aria-label='Polubienie notatki'
        >
          <svg
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill={liked ? 'currentColor' : 'none'}
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <path
              d='M12 21S2 14 2 7a5.5 5.5 0 0 1 10-3
        5.5 5.5 0 0 1 10 3c0 7-10 14-10 14Z'
            />
          </svg>
          {likes + (liked ? 1 : 0)}
        </button>

        <button
          type='button'
          className='note-comments'
          onClick={openComments}
          aria-label='Otwórz komentarze'
        >
          <svg
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <path
              d='M21 11.5a9 9 0 0 1-9 9
        10 10 0 0 1-4-.8L3 21l1.3-5
        A9 9 0 1 1 21 11.5Z'
            />
          </svg>
          {comments}
        </button>
      </div>
    </article>
  )
}
