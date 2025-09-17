import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addNew } from "../requests"
import { notificationContext } from "../notificationcontext"
import { useContext } from "react"

const AnecdoteForm = () => {
  const [notification, dispatch] = useContext(notificationContext)
  const queryclient = useQueryClient()
  const newAnecdoteMutation = useMutation({
    mutationFn: addNew,
    onSuccess: () => {
      queryclient.invalidateQueries({
        queryKey: ["anecdotes"]
      })
      dispatch("SETNEW", content)
    },
    onError: () => {
      dispatch("SETERROR")
    }
  })

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    newAnecdoteMutation.mutate({content, votes: 0})
}

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name='anecdote' />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
