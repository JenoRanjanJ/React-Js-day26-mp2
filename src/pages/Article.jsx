import { useParams } from 'react-router-dom'
import { newsData } from '../data/news'

function Article() {
  const { id } = useParams()
  const article = newsData.find(news => news.id === parseInt(id))

  if (!article) {
    return <div className="article">Article not found</div>
  }

  return (
    <div className="article">
      <h1>{article.title}</h1>
      <p><small>{article.date}</small></p>
      <p>{article.content}</p>
    </div>
  )
}

export default Article
