import { useState, useEffect } from "react"
import axios from "axios"
import Cards from "../../Components/Cards"
import Pagination from "../../Components/Pagination"
import usePagination from "../../Components/usePagination"

function Home() {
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
        "https://dragonball-api.com/api/characters"
      )

      setData(response.data.items || [])
    } catch (error) {
      console.error("Dragon Ball API Error:", error)
      setError("Failed to load Dragon Ball characters. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <h1>Dragon Ball Page</h1>

      {loading ? (
        <p>Loading characters...</p>
      ) : error ? (
        <p>{error}</p>
      ) : data.length === 0 ? (
        <p>No Dragon Ball characters available.</p>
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

export default Home
