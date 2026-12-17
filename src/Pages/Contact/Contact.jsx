import { useState, useEffect } from "react"
import axios from "axios"
import Cards from "../../Components/Cards"

function Contact() {
  const [data, setData] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const itemsPerPage = 5

  const fetchData = async () => {
    try {
      setLoading(true)
      setError("")

      const response = await axios.get(
        "https://dattebayo-api.onrender.com/characters?page=1&limit=20"
      )

      const narutoData = response.data.characters.map((character) => ({
        name: character.name,
        image: character.images?.[0] || "",
        ki: character.personal?.affiliation || "Ninja"
      }))

      const updatedData = narutoData.map((character) => {
        if (character.name === "Jiraiya") {
          return {
            name: "Kakashi Hatake",
            image: "https://static.wikia.nocookie.net/naruto/images/2/27/Kakashi_Hatake.png",
            ki: "Konohagakure"
          }
        }
        return character
      })

      setData(updatedData)
    } catch (error) {
      console.error("Naruto API Error:", error)
      setError("Failed to load Naruto characters. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const totalPages = Math.ceil(data.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentData = data.slice(startIndex, startIndex + itemsPerPage)

  return (
    <>
      <h1>Naruto Page</h1>

      {loading ? (
        <p>Loading Naruto characters...</p>
      ) : error ? (
        <p>{error}</p>
      ) : data.length === 0 ? (
        <p>No Naruto characters available.</p>
      ) : (
        <>
          <Cards dragonballData={currentData} />

          <div className="pagination">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            <span>Page {currentPage} of {totalPages}</span>

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </button>
          </div>
        </>
      )}
    </>
  )
}

export default Contact
