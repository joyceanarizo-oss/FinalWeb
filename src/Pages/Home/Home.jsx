
import { useState, useEffect } from "react"
import axios from "axios"
import Cards from "../../Components/Cards"
import Pagination from "../../Components/Pagination"
import usePagination from "../../Components/usePagination"

function Home() {
  const [data, setData] = useState([])

  // PAGINATION
  const {
    currentPage,
    totalPages,
    currentData,
    setCurrentPage
  } = usePagination(data, 5)

  const fetchData = async () => {
    try {
      const response = await axios.get(
        "https://dragonball-api.com/api/characters"
      )

      setData(response.data.items)
    } catch (error) {
      console.error("Dragon Ball API Error:", error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <h1>Dragon Ball Page</h1>

      <Cards dragonballData={currentData} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </>
  )
}

export default Home
