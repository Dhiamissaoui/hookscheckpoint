import Rating from '@mui/material/Rating';
import { Button } from 'react-bootstrap';


const FiltreMovie = ({setSearch, setRate, rate, search}) => {

  var resetFilter=()=>{
    setRate(0)
    setSearch('')
  }

  return (
    <div >
      <input value={search} type='text' onChange={(e)=> setSearch(e.target.value)} />
      <Rating value={rate} onChange={(e, nv)=> setRate(nv == null ? 0 : nv )}/>
      <Button onClick={resetFilter}>Reset</Button> 
    



    </div>
  )
}
export default FiltreMovie