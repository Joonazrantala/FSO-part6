import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useQuery, useMutation, useQueryClient, QueryClient} from '@tanstack/react-query'
import { getAll, addVote} from './requests'
import { notificationContext } from './notificationcontext'
import { useContext } from 'react'

const App = () => {
  const [notification, dispatch] = useContext(notificationContext)
  const queryclient = useQueryClient()
  const updateVoteMutation = useMutation({
      mutationFn: addVote,
      onSuccess: () => {
        queryclient.invalidateQueries({
          queryKey: ["anecdotes"]
        })
      }
    })

  const handleVote = (anecdote) => {
    updateVoteMutation.mutate(anecdote)
    dispatch("SETVOTE", anecdote.content)
  }

  const result = useQuery({
    queryKey: ["anecdotes"],
    queryFn: getAll
  })

    if ( result.isLoading ) {
    return <div>loading data...</div>
    }

    if (!result.isSuccess) {
      return <div>anecdote service not available due to problems with server</div>
    }

    const anecdotes = result.data

  return (
    <div>
      <h3>Anecdote app</h3>
    
      <Notification />
      <AnecdoteForm />
    
      {anecdotes.map(anecdote =>
        <div key={anecdote.id}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
