import { useState, useEffect } from "react"
import axios from "axios"
import Cards from "../../Components/Cards"
import Pagination from "../../Components/Pagination"
import usePagination from "../../Components/usePagination"

function About() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // PAGINATION
  const {
    currentPage,
    totalPages,
    currentData,
    setCurrentPage
  } = usePagination(data, 5)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError("")

      const response = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=20"
      )

      const pokemonData = response.data.results.map((pokemon) => {
        const id = pokemon.url.split("/").filter(Boolean).pop()

        return {
          name: pokemon.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
          ki: `Pokemon #${id}`
        }
      })

      setData(pokemonData)
    } catch (error) {
      console.error("Pokemon API Error:", error)
      setError("Failed to load Pokemon. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <h1>Pokemon Page</h1>

      {loading ? (
        <p>Loading Pokemon...</p>
      ) : error ? (
        <p>{error}</p>
      ) : data.length === 0 ? (
        <p>No Pokemon available.</p>
      ) : (
        <>
          <Cards dragonballData={currentData} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </>
  )
}

export default About