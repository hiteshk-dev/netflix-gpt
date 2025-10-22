// import { useEffect } from "react";
// import { useDispatch } from "react-redux";
// import {API_OPTIONS} from '../utils/constants'
// import {addNowPlayingMovies} from '../utils/moviesSlice'

// const useNowPlayingMovies = () => {

//     const dispatch = useDispatch()

//     const getNowPlayingMovies= async ()=>{
//         const data = await fetch('',API_OPTIONS)
//         const json = data.json()
//         dispatch(addNowPlayingMovies(json.results))
//     }

//     useEffect(()=>{
//         getNowPlayingMovies()
//     },[])
// }

// export default useNowPlayingMovies