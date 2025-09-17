import { useSelector, useDispatch } from "react-redux"
import { voteAnecdote } from "../reducers/anecdoteReducer"
import { newNotification } from "../reducers/notificationReducer"

const AnecdoteList = () => {
  const anecdotes = useSelector(state => 
    [...state.anecdotes]
    .sort((a, b) => b.votes - a.votes)
    .filter(anecdote =>
      state.filter === "ALL"
      ? true
      : anecdote.content.toLowerCase().includes(state.filter.toLowerCase())))

  const dispatch = useDispatch()

  const handleClick = (anecdote) => {
    dispatch(voteAnecdote(anecdote.id))
    dispatch(newNotification(anecdote.content, 3))
  }

  return (
    <div>
      <h2>Anecdotes</h2>
      {anecdotes.map(anecdote =>
        <div key={anecdote.id}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleClick(anecdote)}>vote</button>
          </div>
        </div>
      )}
      </div>
  )
}

export default AnecdoteList