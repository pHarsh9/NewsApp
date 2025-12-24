import React from 'react'

const NewsItem = ({ title, description, src, url }) => {
    return (
        <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2" style={{ maxWidth: "345px" }}>
            <img src={src} style={{ height: "200px", width: "329px" }} className="card-img-top" alt="Unable to load imgage" />
            <div className="card-body">
                <h5 className="card-title ">{title.slice(0, 50)}...</h5>
                <p className="card-text">{description?.slice(0,200)}...</p>
                <a href={url} className="btn btn-light">Read more...</a>
            </div>
        </div>
    )
}

export default NewsItem
