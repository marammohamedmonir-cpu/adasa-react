import React from 'react'
import './Home.css'
import image1 from './assets/image1.jpeg'
import image2 from './assets/image2.jpeg'
import image3 from './assets/image3.jpeg'
import user1 from './assets/user1.jpeg'
import user2 from './assets/user2.jpeg'
import user3 from './assets/user3.jpeg'
import simage1 from './assets/smallimg1.jpeg'
import simage2 from './assets/smallimg2.jpeg'
import simage3 from './assets/smallimg3.jpeg'
import data from './data/posts.json';
import { Link } from 'react-router';
export default function Home() {
  return (
   <>
   <section className='home'>
  <div className="part1-home">
      <div className="hallo rounded-pill">
  <i class="fa-solid fa-circle"></i>
  <i class="fa-solid fa-circle"></i>
  <p>مرحباً بك في عدسة</p>
    </div>
    <h1>اكتشف <span>فن</span>
      <br></br>
      التصوير الفوتوغرافي
    </h1>
    <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في
      <br></br>
      التصوير.
    </p>
    <div className="buttons-part1-home">
      <button className='btn1-part1 rounded-pill'>استكشف المقالات <i class="fa-solid fa-arrow-left-long"></i></button>
      <button className='btn2-part1 rounded-pill'><i class="fa-solid fa-circle-info"></i> اعرف المزيد</button>
    </div>
    <div className="cards-part1">
    <div className="card-part1 ">
<i class="fa-solid fa-newspaper"></i>
<p>50+</p>
<span>مقالة</span>
    </div>
    <div className="card-part1 ">
      <i class="fa-solid fa-users"></i>
      <p>10ألف+</p>
      <span>قارئ</span>
    </div>
    <div className="card-part1 ">
      <i class="fa-solid fa-folder-open"></i>
      <p>4</p>
      <span>تصنيفات</span>
    </div>
    <div className="card-part1 ">
      <i class="fa-solid fa-pen-nib"></i>
      <p>6</p>
      <span>كاتب</span>
    </div>
    </div>
  </div>
  {/* part 2 */}
 <div className="part2-home">
  <div className="pill-part2-home rounded-pill ">
    <i class="fa-solid fa-circle"></i>
    <i class="fa-solid fa-circle"></i>
    <p>
مميز</p>
  </div>
  <h2>مقالات مختارة</h2>
  <div className="content-button-part2-home d-flex justify-content-between mb-4">
  <div className="content-part2-home">
        <p>محتوى منتقى لبدء رحلة تعلمك</p>
  </div>
  <div className="button-part2-home">
<button>عرض الكل <i class="fa-solid fa-angle-left"></i></button>
  </div>
  </div>
 <div className="cards-part2-home">
  {data.posts.slice(0, 3).map((post) => (
    <Link
      to={`/blog/${post.slug}`}
      className="card-part2-home d-flex justify-content-center"
      key={post.id}
    >
      <div className="image-part2-home">
        <img src={post.image} alt={post.title} />
      </div>

      <div className="conent-part2-home-card">

        <div className="cat-time d-flex gap-2">
          <div className="cat-part2-home rounded-pill">
            <p>{post.category}</p>
          </div>

          <div className="icon-time-part2-home">
            <i className="fa-regular fa-clock"></i>
          </div>

          <div className="time-part2-home">
            <p>{post.readTime}</p>
          </div>
        </div>

        <p>{post.title}</p>

        <span>{post.excerpt}</span>

        <div className="image-user-button d-flex justify-content-between">

          <div className="image-name-part2-home d-flex gap-2">
            <div className="simage-part2-home">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="rounded-pill"
              />
            </div>

            <div className="name-part2-home">
              <p>{post.author.name}</p>
              <span>{post.date}</span>
            </div>
          </div>

          <span className="read-article">
            اقرأ المقال
            <i className="fa-solid fa-arrow-left-long"></i>
          </span>

        </div>

      </div>
    </Link>
  ))}
</div>
 </div>
{/* part 3 */}
<div className="part3-home">
  <div className="hallo rounded-pill">
      <i class="fa-solid fa-circle"></i>
  <i class="fa-solid fa-circle"></i>
  <p>
التصنيفات</p>
  </div>
  <h2>استكشف حسب الموضوع</h2>
  <p>اعثر على محتوى مصمم حسب اهتماماتك</p>
  <div className="cards-part3">
    <div className="card-part3">
          <div className="dispaly">
             <div className="icon-card-part3">
            <i class="fa-solid fa-sun"></i>
           </div>
           <p>إضاءة</p>
           <span>3 مقالة</span>
          </div>
           <div className="non-display rounded-circle">
        <i class="fa-solid fa-angle-left"></i>
       </div>
    </div>
     <div className="card-part3">
       <div className="display">
         <div className="icon-card-part3">
         <i class="fa-solid fa-user"></i>
           </div>
           <p>بورتريه</p>
           <span>3 مقالة</span>
       </div>
       <div className="non-display rounded-circle">
        <i class="fa-solid fa-angle-left"></i>
       </div>
    </div>
     <div className="card-part3">
        <div className="display">
          <div className="icon-card-part3">
           <i class="fa-solid fa-shapes"></i>
           </div>
           <p>مناظر طبيعية</p>
           <span>2 مقالة</span>
        </div>
         <div className="non-display rounded-circle">
        <i class="fa-solid fa-angle-left"></i>
       </div>
    </div>
     <div className="card-part3">
       <div className="display">
         <div className="icon-card-part3">
           <i class="fa-solid fa-sliders"></i>
           </div>
           <p>تقنيات</p>
           <span>5 مقالة</span>
       </div>
        <div className="non-display rounded-circle">
        <i class="fa-solid fa-angle-left"></i>
       </div>
    </div>
  </div>
   <div className="card-part3 uni-card-part3">
          <div className="dispaly">
             <div className="icon-card-part3">
            <i class="fa-solid fa-sun"></i>
           </div>
           <p>معدات</p>
           <span>3 مقالة</span>
          </div>
           <div className="non-display rounded-circle">
        <i class="fa-solid fa-angle-left"></i>
       </div>
    </div>
</div>
 {/* part 4 */}
 <div className="part4">
  <div className="events rounded-pill">
      <i class="fa-solid fa-circle"></i>
  <i class="fa-solid fa-circle"></i>
  <p>
الأحدث</p>
  </div>
  <h2>أحدث المقالات</h2>
  <div className="paragragh-button d-flex justify-content-between">
   <div className="paragragh">
    <p>محتوى جديد طازج من المطبعة</p>
   </div>
   <div className="button">
    <button>عرض جميع المقالات <i class="fa-solid fa-arrow-left-long"></i></button>
   </div>
  </div>
  <div className="cards-part4">
    <div className="card-part4-home">
      <div className="image-card">
        <img src={image1} alt="" />
        <div className="content-image rounded-pill">
          <p>تقنيات</p>
        </div>
      </div>
      <div className="clock">
        <i class="fa-regular fa-clock"></i>
        <p>7 دقائق للقراءة 8 يناير 2026</p>
      </div>
      <h3>أساسيات إعدادت الكاميرا: مثلث
        <br></br>
        التعريض الضوئي
      </h3>
      <p>افهم العلاقة بين فتحة العدسة و سرعة الغالق و حساسية 150 للتحكم الكامل في صورك</p>
      <hr></hr>
      <div className="user">
        <div className="userName">
          <img src={user1} alt="" className='rounded-pill'/>
        <div className="con-userName">
           <h4>داود خالد</h4>
         <p>مدرب تصوير</p>
        </div>
        </div>
          <div className="arrow rounded-circle arrow">
        <i class="fa-solid fa-angle-left"></i>
       </div>
      </div>
    </div>
     <div className="card-part4-home">
      <div className="image-card">
        <img src={image2} alt="" />
        <div className="content-image rounded-pill">
          <p>تقنيات</p>
        </div>
      </div>
      <div className="clock">
        <i class="fa-regular fa-clock"></i>
        <p>7 دقائق للقراءة 8 يناير 2026</p>
      </div>
      <h3>أساسيات إعدادت الكاميرا: مثلث
        <br></br>
        التعريض الضوئي
      </h3>
      <p>افهم العلاقة بين فتحة العدسة و سرعة الغالق و حساسية 150 للتحكم الكامل في صورك</p>
      <hr></hr>
      <div className="user">
        <div className="userName">
          <img src={user2} alt="" className='rounded-pill' />
         <div className="con-userName">
           <h4>داود خالد</h4>
         <p>مدرب تصوير</p>
        </div>
        </div>
          <div className="arrow rounded-circle arrow">
        <i class="fa-solid fa-angle-left"></i>
       </div>
      </div>
    </div>
     <div className="card-part4-home">
      <div className="image-card">
        <img src={image3} alt="" />
        <div className="content-image rounded-pill">
          <p>تقنيات</p>
        </div>
      </div>
      <div className="clock">
        <i class="fa-regular fa-clock"></i>
        <p>7 دقائق للقراءة 8 يناير 2026</p>
      </div>
      <h3>أساسيات إعدادت الكاميرا: مثلث
        <br></br>
        التعريض الضوئي
      </h3>
      <p>افهم العلاقة بين فتحة العدسة و سرعة الغالق و حساسية 150 للتحكم الكامل في صورك</p>
      <hr></hr>
      <div className="user">
        <div className="userName">
          <img src={user3} alt="" className='rounded-pill' />
         <div className="con-userName">
           <h4>داود خالد</h4>
         <p>مدرب تصوير</p>
        </div>
        </div>
          <div className="arrow rounded-circle arrow">
        <i class="fa-solid fa-angle-left"></i>
       </div>
      </div>
    </div>
  </div>
 </div>
 {/* part 5 */}
 <div className="part5">
  <div className="content-part5-home">
 <div className="icon-part5-home">
  <i className="fa-regular fa-envelope"></i>
 </div>
 <h4>اشترك في <span>نشرتنا الإخبارية</span></h4>
 <p>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
 <div className="input-button-part5-home">
  <input type="text" placeholder='أدخل على بريدك الالكتروني' />
  <button>اشترك الان</button>
 </div>
 <div className="images">
 <div className="image">
   <img src={simage1} alt="" className='rounded-pill' />
  <img src={simage2} alt="" className='rounded-pill'/>
  <img src={simage3} alt="" className='rounded-pill' />
 </div>
  <p>انضم لـ  <span>+10,000 </span>
   مصور</p>
   <p>بدون إزعاج
</p>
<p>إلغاء الاشتراك في أي وقت</p>
 </div>
  </div>
  <hr></hr>
 </div>
   </section>
  
   </>
  )
}
