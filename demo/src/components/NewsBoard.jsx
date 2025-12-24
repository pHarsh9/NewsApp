import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'

const NewsBoard = ({ category }) => {
    console.log(import.meta.env.VITE_API_KEY)
    const [articles, setArticles] = useState([])
    useEffect(() => {
        let url = `https://newsapi.org/v2/top-headlines?category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`
        fetch(url).then(response => response.json()).then(data => setArticles(data.articles))
    }, [category])
    
    return (
        <div className='bg-dark'>
            <h2 className='text-center text-light'>Latest <span className='badge text-dark bg-light'>News</span></h2>
            {
                articles.map((news, index) => {
                    return <NewsItem key={index}
                    title = {news.title}
                    description = {news.description}
                    src = {news.urlToImage}
                    url = {news.url}
                    />
                })
            }
        </div>
    )
}

export default NewsBoard
