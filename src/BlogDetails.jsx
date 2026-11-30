import React from 'react';
import { useParams, Link } from 'react-router';
import data from './data/posts.json';
import './BlogDetails.css';

export default function BlogDetails() {
  const { slug } = useParams();
  const post = data.posts.find((item) => item.slug === slug);
 
  const paragraphs = post.content.split('\n\n');
  const headings = paragraphs
    .filter((item) => item.startsWith('## '))
    .map((item) => item.replace('## ', ''));

  return (
    <div className="blog-details">
      <section
        className="details-hero"
        style={{ backgroundImage: `url(${post.image})` }}
      >
        <div className="hero-overlay"></div>

        <div className="details-hero-content">

          <div className="breadcrumb-details">
            <Link to="/"><i class="fa-solid fa-house"></i></Link>
            <i className="fa-solid fa-angle-left"></i>
            <Link to="/blog">المدونة</Link>
            <i className="fa-solid fa-angle-left"></i>
            <span>{post.category}</span>
          </div>

          <div className="details-info">

            <span className="details-category">
              {post.category}
            </span>

            <span>
              <i className="fa-regular fa-calendar"></i>
              {post.date}
            </span>

            <span>
              <i className="fa-regular fa-clock"></i>
              {post.readTime}
            </span>

          </div>

          <h1>{post.title}</h1>

          <div className="details-author">

            <img src={post.author.avatar} alt={post.author.name} />

            <div>
              <h3>{post.author.name}</h3>
              <p>{post.author.role}</p>
            </div>

          </div>

        </div>
      </section>
      <section className="article-section">

        <div className="article-layout">
          <aside className="article-sidebar">

            <div className="table-content">

              <div className="sidebar-title">
                <h3>محتويات المقال</h3>

                <div className="sidebar-icon">
                  <i className="fa-solid fa-list"></i>
                </div>
              </div>

              <ul>
                {headings.map((heading, index) => (
                  <li key={index}>
                    <a href={`#section-${index}`}>
                      <span>{index + 1}</span>
                      {heading}
                    </a>
                  </li>
                ))}
              </ul>

            </div>
            <div className="article-statistics">

              <div className="stat-box">
                <i className="fa-regular fa-clock"></i>
                <h4>{post.readTime}</h4>
                <p>وقت القراءة</p>
              </div>

              <div className="stat-box">
                <i className="fa-regular fa-calendar"></i>
                <h4>{post.date}</h4>
                <p>تاريخ النشر</p>
              </div>

            </div>

          </aside>
          <main className="article-content">

            <div className="article-quote">
              "{post.excerpt}"
            </div>

            <div className="article-text">

              {paragraphs.map((paragraph, index) => {

                if (paragraph.startsWith('## ')) {

                  const headingIndex = headings.indexOf(
                    paragraph.replace('## ', '')
                  );

                  return (
                    <h2
                      id={`section-${headingIndex}`}
                      key={index}
                    >
                      <i className="fa-solid fa-camera"></i>
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }

                return <p key={index}>{paragraph}</p>;

              })}

            </div>

          </main>

        </div>

      </section>

    </div>
  );
}