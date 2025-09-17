import axios from "axios";

const baseUrl = "http://localhost:3001/anecdotes"

export const getAll = async () => {
      const res = await axios.get(baseUrl)
      return res.data
    }

export const addNew = async function (newAnecdote) {
    const res = await axios.post(baseUrl, newAnecdote)
    return res.data
}

export const addVote = async (anecdote) => {
    const res = await axios.put(`${baseUrl}/${anecdote.id}`, {...anecdote, votes: anecdote.votes + 1})
    return res.data
}