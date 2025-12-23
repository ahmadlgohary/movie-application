import "../css/Home.css"

import MovieCard from "../components/MovieCard"
import { SearchMovies, getPopularMovies } from "../services/api"

import { useState, useEffect } from "react"

function Home() {

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            }
            catch(error){
                setError("Failed to load Movies")
            }
            finally{
                setLoading(false)
            }
        }
        loadPopularMovies()
    }, [])

    async function handleSearch(event) {
        event.preventDefault()

        if (!searchQuery.trim()) return
        if(loading) return

        setLoading(true)
        
        try{
            const searchResults = await SearchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        }
        catch(error){
            console.log(error)
            setError("Failed to search movies ...")
        }
        finally{    
            setLoading(false)
        }
    }

    return (
        <div className="Home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type="text" 
                placeholder="Search for Movies ..." 
                className="search-input" 
                value={searchQuery}
                onChange={(error)=>{setSearchQuery(error.target.value)}}
                />
                
                <button type="submit" className="search-button">Search</button>
            </form>
            {error && <div className="error-message">{error}</div>}
            {loading ? (<div className="loading">Loading ...</div>) :
                (
                    <div className="movies-grid">
                        {movies.map((movie) => (
                            <MovieCard movie={movie} key={movie.id} />
                        ))}
                    </div>
                )
            }
        </div>
    )
}

export default Home