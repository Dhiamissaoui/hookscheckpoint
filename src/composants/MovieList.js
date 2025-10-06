import MovieCard from "./MovieCard"

const MovieList=({movies, search, rate})=>{
    var x = movies.filter((el,i,t)=> el.title.toUpperCase().includes(search.toUpperCase()) && el.rating >= rate)
    return(
        <>
        
        
        <div>
        {
            x.length === 0 ? 
            <h1>Not Found</h1> 
            : 
            <div>
                <h1 style={{textAlign:'center'}}>VOICI LES FILMS</h1>
                <div  style={{display:'flex',justifyContent:'space-around',flexWrap:'wrap' }}>
                {
                    x.map((el,i,t)=> <MovieCard   el={el}/>)
                } 
                </div>               
            </div>
            
            
        }
        </div>
        </>
    )
}
export default MovieList