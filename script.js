const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  item.querySelector('.faq-question').addEventListener('click', () => {
    // Close other open items
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove('active');
    });
    // Toggle current item
    item.classList.toggle('active');
  });
});


// HOMEPAGE SLIDER

var slideImg = document.getElementById("slideImg");
var images = new Array(
  "homepage1.jpg",
  "homepage2.jpg"
);

var len = images.length;
var i =0;

function slider(){
  if(i > len-1){
    i =0;
  }
  slideImg.src =images[i];
  i++;
  setTimeout('slider()', 2000)
}

// TRANSITION SLIDER

function changeSlide(newImageSrc) {
  const img = document.querySelector('.slider img');
  
  // Fade out
  img.classList.remove('fade-in');
  img.classList.add('fade-out');

  setTimeout(() => {
    img.src = homepage2.jpg; 
    
    // Fade in
    img.classList.remove('fade-out');
    img.classList.add('fade-in');
  }, 1500); 
}


window.addEventListener("scroll", () => {
  document.documentElement.style.setProperty(
    "--scroll-offset",
    window.scrollY * 0.3 + "px"
  );
});
