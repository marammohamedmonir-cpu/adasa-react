import React from 'react'
import './NotFound.css'
import { Link } from 'react-router';
export default function NotFound() {
  return (
   
    <>
    <section className='NotFound'>
          <h1>404</h1>
          <div className="icon-notFound rounded-circle">
            <i class="fa-regular fa-face-frown"></i>
          </div>
          <h2>عفواً! الصفحة غير موجودة</h2>
          <p>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى
            <br></br>
            المسار الصحيح.
          </p>
          <div className="buttons-notFound">
           <Link to="/" className="btn1-NotFound rounded-pill">
    <i className="fa-regular fa-house"></i>
    الذهاب إلى الرئيسية
</Link>

<Link to="/blog" className="btn2-NotFound rounded-pill">
    <i className="fa-regular fa-newspaper"></i>
    تصفح المقالات
</Link>
          </div>
          <hr></hr>
          <span>قد تجد هذه مفيدة:</span>

    </section>
    </>
  )
}
