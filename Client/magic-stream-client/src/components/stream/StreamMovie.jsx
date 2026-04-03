import { useParams } from 'react-router-dom';
import ReactPlayerImport from 'react-player';
import './StreamMovie.css';

const ReactPlayer = ReactPlayerImport?.default ?? ReactPlayerImport;

const StreamMovie = () => {

  let params = useParams();
  let key = params.yt_id;
  console.log("kekekekekyyyy", key)

  return (
    <div className="react-player-container">
      {(key != null) ? <ReactPlayer controls={true} playing={true} url={`https://www.youtube.com/watch?v=${key}`}
        width='100%' height='100%' /> : null}
    </div>
  )
}

export default StreamMovie
