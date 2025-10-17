import { Link } from 'react-router-dom'
import { newsData } from '../data/news'

function Home() {
  return (
    <div className="home">
      <h1>Top News</h1>
      <div className="news-list">
        {newsData.map(news => (
          <div key={news.id} className="news-item">
            <h2><Link to={`/article/${news.id}`}>{news.title}</Link></h2>
            <p>{news.summary}</p>
            <small>{news.date}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
