  let doctors = [
    {rate:"4.5",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFb_FVm2b_TibAtGk-wEUeYQYrbbDFYeEqvQ&s",name:"Ahmed Mohamed",spec:"Ear,Nose and Throat",loc:"Naser City"},
    {rate:"4.2",img:"https://i0.wp.com/dr-elmoatassem.com/wp-content/uploads/2021/02/prof-dr.ahmed-el-moatassem.jpg?fit=960%2C980&ssl=1",name:"Ahmed El-Motassem",spec:"Ophthalmology",loc:"Heliopolis, Salah Salem Street"},
    {rate:"3.9",img:"https://cdn.prod.website-files.com/63636331bbb20712dea25871/691069815c9e3dce754691cb_%D9%86%D9%87%D8%A7%D9%84%20%D8%A7%D9%84%D8%AE%D9%88%D9%84%D9%8A.jpg",name:"Sara Mahmoud",spec:"Pediatrician",loc:"Heliopolis, Salah Salem Street"},
    {rate:"4.8",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0ZvYUe_sTFDc7Fbo6VzxnEwS3JlPWMxTDxA&s",name:"Khaled Hassan",spec:"Orthopedic",loc:"El-Sheikh Zayed"},
    {rate:"4.5",img:"https://images.pexels.com/photos/32254660/pexels-photo-32254660.jpeg",name:"Mona Ali",spec:"Dermatologist",loc:"Maadi, Road 9"},
    {rate:"4.2",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0pGMNLIDUuerCVZIlbcqIhAlaLhAMbZS_6A&s",name:"Omar Youssef",spec:"Cardiologist",loc:"Heliopolis"},
    {rate:"4.5",img:"https://www.dalilimedical.com/webp_uploads/361.webp",name:"Nour Farid",spec:"Neurologist",loc:"Nasr City, Abbas El-Akkad Street"},
    {rate:"4.6",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDTLt54ToF7TMqKTroA8oFNWRcBSdYwGLoCg&s",name:"Hany Samir",spec:"Dentist",loc:"Dokki, Tahrir Street"},
    {rate:"4.8",img:"https://img.saudigerman.com/wp-content/uploads/2023/05/21144756/Dr-Dahila-p.jpg",name:"Aya Mostafa",spec:"Pediatrician",loc:"Maadi, Road 9, Cairo, Egypt"},
    {rate:"4",img:"https://d2x6aborucmd3z.cloudfront.net/Assets/Images/SelfServiceDoctors/ENTec11691771519a07/Profile/doctor-gamal-kandil-ear--nose-and-throat_20230806143937560.jpg",name:"Amr Magdy",spec:"Orthopedic",loc:"New Cairo, Fifth Settlement"},
    {rate:"4.8",img:"https://omaninternationalhospital.com/wp-content/uploads/2025/04/Dr.-Amira-Al-Kharusi-1.jpg",name:"Reem Khalil",spec:"Audiology",loc:"Zamalek, 26th of July Street"},
    {rate:"4.5",img:"https://images.squarespace-cdn.com/content/v1/5efa0fe78713d718e5a23e0d/1632916317271-CXWLUJSRKPNLROHEZFJB/as-salam-Dr.Shaimaa-El-kholy.png",name:"Shaimaa Elkholy",spec:"Psychiatry",loc:"Nasr City, Abbas El-Akkad Street"},
    {rate:"4.7",img:"https://cdn-dr-images.vezeeta.com/Assets/Images/SelfServiceDoctors/ENTd97f46e4bad32cc4/Profile/150/ahmed--khalid-al-ghazawy--orthopedics_20210916120648329.jpg",name:"Ahmed Ali",spec:"Neurologist",loc:"Zamalek, 26th of July Street"},
    {rate:"4.8",img:"https://koshofat.com/wp-content/uploads/2019/01/%D8%AF%D9%83%D8%AA%D9%88%D8%B1%D8%A9-%D8%A8%D8%B3%D9%85%D8%A9-%D9%84%D8%A8%D9%8A%D8%A8-160x160.jpg",name:"Basma Labib",spec:"Dermatologist",loc:"Nasr City, Abbas El-Akkad Street"},
    {rate:"4.3",img:"https://cdn-dr-images.vezeeta.com/Assets/Images/SelfServiceDoctors/ENT742cd6/Profile/150/doctor-mohamed--salah-abdelsalam-diabetes-and-endocrinology_20250305142754920.jpg",name:"Khalid Naser",spec:"Dietitian and Nutrition",loc:"6th of October City, Central District"},
    {rate:"4.1",img:"https://doctorsstorageprod.blob.core.windows.net/424100/Profile/passport_258c077b-09ed-4c49-a91a-e36d821f86f0.jpg?sv=2017-04-17&sr=b&si=PrivatePolicy&sig=ckHPwo6bk4%2Bgp5NAoWNVaNbKvKVMbSS1DwwOXqXOK4U%3D",name:"Mahmoud Ahmed",spec:"Ear,Nose and Throat",loc:"New Cairo, Fifth Settlement, North 90 Street"},
    {rate:"4.5",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmbEvdXVWCVFeOOTRsBvdcOCMFepSc98c_Yg&s",name:"Mahmoud Hassan",spec:"Dentist",loc:"Al Rehab City, Group 120"},
    {rate:"4.6",img:"https://nadaraclinic.com/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-12-at-2.25.59-PM-768x608.jpeg?lm=651FEFA7",name:"Dalia Azzat",spec:"Audiology",loc:"Nasr City, Abbas El-Akkad Street"},
    {rate:"4.7",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAzUD1rw2ozhly0YvfDieaBlL6ouBPX4123A&s",name:"Hoda Mahmoud",spec:"Thoracic Surgery",loc:"Dokki, Tahrir Street"},
    {rate:"4.8",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0Y1m_H9HMfK9EPxygpIBRIHA-4xDnfHRP1g&s",name:"Amar Nasar",spec:"Ophthalmology",loc:"Maadi, Road 9"}
  ];

  let doctorList = document.getElementById("doctorList");

  doctors.forEach(doc => {
    let isProfileDoctor = doc.name === "Ahmed El-Motassem"; 
    doctorList.innerHTML += `
      <div class="swiper-slide card" 
       data-spec="${doc.spec}"
       ${isProfileDoctor ? `onclick="goToProfile('${doc.img}','${doc.name}','${doc.spec}','${doc.loc}','${doc.rate}')"` : ""}
      >
        <div class="rating">
          <i class="fa-solid fa-star"></i> ${doc.rate}
        </div>

        <img src="${doc.img}" alt="${doc.name}"> 
        <div class="name">
          <h3>${doc.name}</h3>
        </div>
        <p>${doc.spec}</p>
        <div class="location">
          <b><i class="fa-solid fa-location-dot"></i> ${doc.loc}</b>
        </div>
      </div>
    `;
  });

  const swiper = new Swiper(".mySwiper", {
    slidesPerView:"auto",
    slidesPerGroup:5,
    grid: { rows: 2 ,fill:"row"},
    spaceBetween: 20,
    autoplay:{
      delay:2500,
      disableOnInteraction:false,
    },
    loop:false,
  });

  function goToProfile(img, name, spec, loc, rate){
    window.location.href =
    `profile.html?name=${encodeURIComponent(name)}&spec=${encodeURIComponent(spec)}&loc=${encodeURIComponent(loc)}&img=${encodeURIComponent(img)}&rate=${rate}`;
  }

  let specialItems = document.querySelectorAll('#specialList li');

  specialItems.forEach(item => {
    item.addEventListener('click', () => {
      specialItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
        
      let selectedSpec = item.getAttribute('data-spec');
      filterDoctors(selectedSpec);
    });
  });

  function filterDoctors(spec) {
    let cards = document.querySelectorAll('.swiper-slide.card');

    cards.forEach(card => {
      let cardSpec = card.getAttribute('data-spec');

      if (spec === "All" || cardSpec === spec) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });

    if (spec === "All") {
      swiper.enable();
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
      swiper.disable(); 
    }

    swiper.update();
  }

