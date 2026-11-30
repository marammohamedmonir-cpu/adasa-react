import React from 'react'
import './Footer.css'
export default function Footer() {
  return (
   <>
   <section className='Footer'>
       <div className="up d-flex justify-content-around">
           <div className="p4-up-footer">
            <div className="title-p4-up-footer d-flex gap-2">
                  <div className="char3">
                    <p>ع</p>
                </div>
                <h5>عدسة</h5>
            </div>
            <div className="content-p4-up-footer">
                <p>مدونة متخصصة في فن التصوير الفوتوغرافي
                    <br></br>
                    نشارك معكم أسرار المحترفين ونصائح عملية
                    <br></br>
                    لتطوير مهاراتكم
                    
                </p>
            </div>
            <div className="links-p4-up-footer d-flex gap-2">
                <div className="link-p4-up-footer">
                    <i class="fa-brands fa-youtube"></i>
                </div>
                  <div className="link-p4-up-footer">
                   <i class="fa-brands fa-linkedin-in"></i>
                </div>
                  <div className="link-p4-up-footer">
                   <i class="fa-brands fa-github"></i>
                </div>
                  <div className="link-p4-up-footer">
                <i class="fa-brands fa-x-twitter"></i>
                </div>
            </div>
         </div>
            <div className="p3-up-footer">
            <div className="title-p3-up-footer d-flex gap-2">
                  <div className="line">
                </div>
                <h5>استكشف</h5>
              
            </div>
            <div className="list-p3-up-footer">
                <ul>
                    <li>
                         <i class="fa-solid fa-chevron-left"></i>
                        الرئيسية
                       
                    </li>
                       <li>
                          <i class="fa-solid fa-chevron-left"></i>
                        المدونة
                      
                    </li>
                       <li>
                         <i class="fa-solid fa-chevron-left"></i>
                      من نحن 
                       
                    </li>
                </ul>
            </div>
         </div>
          <div className="p2-up-footer">
              <div className="title-p3-up-footer d-flex gap-2">
                <div className="line">
                </div>
                <h5>التصنيفات</h5>
                
            </div>
             <div className="list-p3-up-footer">
                <ul>
                    <li>
                          <i class="fa-solid fa-chevron-left"></i>
                          اضاءة
                      
                    </li>
                       <li>
                          <i class="fa-solid fa-chevron-left"></i>
                           بورتريه
                      
                    </li>
                       <li>
                         <i class="fa-solid fa-chevron-left"></i>
                         مناظر طبيعية      
                       
                    </li>
                      <li>
                        <i class="fa-solid fa-chevron-left"></i>
                   تقنيات
                        
                    </li>
                </ul>
            </div>
         </div>
         <div className="p1-up-footer">
  <div className="title-p3-up-footer d-flex gap-2 ms-5">
      <div className="line">
                </div>
              <h5>ابقى على اطلاع</h5>
              
            </div>
            <div className="content-p1-up-footer">
                <p>اشترك للحصول على أحدث المقالات 
                  <br></br>  والتحديثات</p>
            </div>
            <input type="text" placeholder='أدخل بريدك الالكتروني' />
            <br></br>
            <button className='rounded-pill border-0'>اشتراك</button>
         </div>
       </div>
      <hr></hr>
       <div className="down d-flex justify-content-between">

<div className="p2-down-footer">
    <p>© 2026 عدسة. صنع بكل <i class="fa-solid fa-heart"></i> جميع الحقوق محفوظة</p>
</div>
<div className="p1-down-footer d-flex gap-3">
<a href='' className=''>شروط الخدمة</a>
<a href=''>سياسة الخصوصية</a>
</div>
       </div>
   </section>
   </>
  )
}
