var tl = gsap.timeline()

tl.from("#nav h3", {
    y : -50,
    opacity : 0,
    duration : 0.8,
    delay : 0.4,
    stagger : 0.3
})  

tl.from("#main h1",{
    x : -2000,
    opacity:0,
    duration:1,
    stagger:0.25
})

tl.from("#main img",{
    x:200,
    opacity:0,
    rotate:45,
    duration:1.1,
    stagger : 0.1

})

tl.from("#footer #photography ",{
    y: 50,
    opacity:0,
    duration:1
})

tl.from("#footer .text ",{
    y: 50,
    opacity:0,
    duration:1
})


















