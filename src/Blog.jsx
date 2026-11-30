import React, { useState } from 'react';
import { Link } from "react-router";
import data from './data/posts.json';
import './Blog.css'

export default function Blog() {
   const [search, setSearch] = useState("");
const [category, setCategory] = useState("جميع المقالات");
  const filteredPosts = data.posts.filter((post) => {

    const searchResult =
        post.title.includes(search) ||
        post.excerpt.includes(search);

    const categoryResult =
        category === "جميع المقالات" ||
        post.category === category;

    return searchResult && categoryResult;
});
  return (
    <>
    <section>
      <div className="part1-blog">
        <div className="pill rounded-pill ">
          <i class="fa-solid fa-circle" id='cic'></i>
          <i class="fa-solid fa-newspaper"></i>
          <p>مدونتنا</p>
        </div>
        <h1>استكشف <span>مقالاتنا</span></h1>
        <p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
      </div>
<div className="part2-blog">
  <div className="search-filter d-flex justify-content-around">
    <div className="search">
      <input type="text" placeholder='ابحث عن مقالات' value={search}
    onChange={(e) => setSearch(e.target.value)} />
    </div>
    <div className="filter d-flex gap-2">
      <button  onClick={() => setCategory("جميع المقالات")}>جميع المقالات</button>
      <button onClick={() => setCategory("إضاءة")}>إضاءة</button>
      <button onClick={() => setCategory("بورتريه")} >بورتريه</button>
      <button onClick={() => setCategory("مناظر طبيعية")}>مناظر طبيعية</button>
      <button onClick={() => setCategory("تقنيات")}>تقنيات</button>
      <button onClick={() => setCategory("معدات")}>معدات</button>
    </div>
  </div>
  <hr></hr>
   <div className="blog-posts">

        {filteredPosts.map((post) => (
          <Link className="blog-card" key={post.id}  to={`/blog/${post.slug}`}>

            <img src={post.image} alt={post.title} />
               <div className="cat rounded-pill">
            <p>{post.category}</p>
                   </div>
            <div className="blog-card-content">
           
                 <div className="blog-info">
                   <span>{post.readTime}</span>
                <span>{post.date}</span>
              </div>
              <h2>{post.title}</h2>

              <p>{post.excerpt}</p>
                 <hr></hr>
              <div className="blog-author">
                <img src={post.author.avatar} alt={post.author.name} />
                <div>
                  <h4>{post.author.name}</h4>
                  <small>{post.author.role}</small>
                </div>
              </div>

            </div>
          </Link>
        ))}

      </div>
</div>
    </section>
    </>
  )
}
