let curser=document.querySelector(".curser")
let curserBlur=document.querySelector(".curser-blur")
document.addEventListener("mousemove",function(e){
curser.style.left=e.x+"px"
curser.style.top=e.y+"px"
curserBlur.style.left=e.x -100+"px"
curserBlur.style.top=e.y -100+"px"
})




gsap.to("#nav",{
    backgroundColor:"black",
    duration:0.5,
    height:60,
    scrollTrigger:{
trigger:"#nav",
scroller:"body",

start:"top -10%",
end:"top -11%",
scrub:1
    }
  
})
gsap.to("#main",{
backgroundColor:"black",
scrollTrigger:{
    trigger:"#main",
    scroller:"body",
    start:"top -25%",
end:"top -70%",
scrub:2
}
})

    let h4=document.querySelectorAll('#nav h4')
    h4.forEach(function(e){
e.addEventListener("mousemove",function(){
    curser.style.scale=3
    curser.style.backgroundColor="transparent"
    curser.style.border="1px solid #fff"

})


e.addEventListener("mouseleave",function(){
    curser.style.scale=1
    curser.style.backgroundColor="#86AE1C"
     curser.style.border="1px solid #86AE1C"
   

})
    })

    gsap.from(".about img,.about-us",{
        y:50,
       opacity: 0,
        duration:1,
        stagger:0.1,
        scrollTrigger:{
            trigger:".about",
            scroller:"body",
            
             start: "top 50%",
            end: "top 44%"
        }

    })

    gsap.from(".card",{
        scale:0.9,
       opacity: 0,
        duration:1,
        stagger:0.1,
        scrollTrigger:{
            trigger:".card",
            scroller:"body",
            
            start: "top 60%",
            end: "top 55%"
        }

    })

      gsap.from("#coma1",{
        x:-30,
        y:-30,
      
        scrollTrigger:{
            trigger:"#coma1",
            scroller:"body",
            
            start: "top 55%",
            end: "top 45%",
            scrub:4
        }

    })

      gsap.from("#coma2",{
        x:30,
        y:30,
      
        scrollTrigger:{
            trigger:"#coma1",
            scroller:"body",
            
            start: "top 55%",
            end: "top 45%",
            scrub:4
        }

    })

    gsap.from(".page-4 h1",{
        
        y:8,
      
        scrollTrigger:{
            trigger:".page-4 h1",
            scroller:"body",
            
           start: "top 100%",
end: "top 50%",
            scrub:3
        }

    })



     var swiper = new Swiper(".mySwiper", {
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
      },
    });