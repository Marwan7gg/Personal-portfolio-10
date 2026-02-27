// current nav

    const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let currentId = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {
            currentId = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.hash === `#${currentId}`) {
            link.classList.add('active');
        }
    });
});




    // ==============
let scode =document.getElementById("scode");
let spantoggel = document.getElementById("spantoggel");
// let suntoggel = document.getElementById.apply("suntoggel")
let moontoggel = document.getElementById("moontoggel");

function changetheme(){
    scode.classList.toggle("dark");
    spantoggel.classList.toggle("dark:translate-x-8");
    // // suntoggel.classList.toggle("dark:scale-0");
    // // suntoggel.classList.toggle("dark:rotate-90");
    // // suntoggel.classList.toggle("dark:opacity-0");
    // moontoggel.classList.toggle("");
}

// =============================
var buttons = document.querySelectorAll('#portfolio-filters button')
var wepCards = document.querySelectorAll('[data-category="web"]')
var appCards = document.querySelectorAll('[data-category="app"]')
var designCards = document.querySelectorAll('[data-category="design"]')
var ecommerceCards = document.querySelectorAll('[data-category="ecommerce"]')
var cards = document.querySelectorAll('.portfolio-item')

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function (e) {

        if (e.target.id == 'All') {
            for (let j = 0; j < cards.length; j++) {
                cards[j].classList.remove('hide')
            }
        }

        else if (e.target.id == 'web') {
            wepCards.forEach(card => card.classList.remove('hide'))
            appCards.forEach(card => card.classList.add('hide'))
            designCards.forEach(card => card.classList.add('hide'))
            ecommerceCards.forEach(card => card.classList.add('hide'))
        }

        else if (e.target.id == 'Apps') {
            wepCards.forEach(card => card.classList.add('hide'))
            appCards.forEach(card => card.classList.remove('hide'))
            designCards.forEach(card => card.classList.add('hide'))
            ecommerceCards.forEach(card => card.classList.add('hide'))
        }

        else if (e.target.id == 'design') {
            wepCards.forEach(card => card.classList.add('hide'))
            appCards.forEach(card => card.classList.add('hide'))
            designCards.forEach(card => card.classList.remove('hide'))
            ecommerceCards.forEach(card => card.classList.add('hide'))
        }

        else if (e.target.id == 'Etrade') {
            wepCards.forEach(card => card.classList.add('hide'))
            appCards.forEach(card => card.classList.add('hide'))
            designCards.forEach(card => card.classList.add('hide'))
            ecommerceCards.forEach(card => card.classList.remove('hide'))
        }

    })
}
// ========================================

    let nextbutton=document.getElementById('next-testimonial')
    let prevbutton=document.getElementById('prev-testimonial')

    let tesCards=document.querySelectorAll('#testimonials-carousel .testimonial-card')

    let i=0
    let n=6
    nextbutton.addEventListener('click',function(){
        tesCards[i].classList.add('hide')
        i++;
    })


    prevbutton.addEventListener('click',function(){
        n--;
        tesCards[n].classList.remove('hide')
    })
// ==========================================

let gearbutton =document.getElementById('settings-toggle')
let sidebar= document.getElementById('settings-sidebar')


gearbutton.addEventListener('click',function(){
    sidebar.classList.toggle('translate-x-full')
    gearbutton.classList.toggle('-translate-x-[668%]')
})


let body=document.querySelector('body')

let alex=document.getElementById('alex-button')

let Taj=document.getElementById('Taj-button')

let Cairo=document.getElementById('Cairo-button')

alex.addEventListener('click',function(){
    body.classList.remove('font-tajawal')
    body.classList.remove('font-cairo')
    body.classList.add('font-alexandria')
})

Taj.addEventListener('click',function(){
    body.classList.add('font-tajawal')
    body.classList.remove('font-cairo')
    body.classList.remove('font-alexandria')
})

Cairo.addEventListener('click',function(){
    body.classList.remove('font-tajawal')
    body.classList.add('font-cairo')
    body.classList.remove('font-alexandria')
})

// =========================

let themeColors=document.querySelectorAll('.from-primary ')

let theme1=document.getElementById('themeButton1')
let theme2=document.getElementById('themeButton2')
let theme3=document.getElementById('themeButton3')
let theme4=document.getElementById('themeButton4')
let theme5=document.getElementById('themeButton5')
let theme6=document.getElementById('themeButton6')

theme1.addEventListener('click' , function(){
    for(let i=0 ; i<themeColors.length;i++){
    themeColors[i].classList.remove('from-primary')
    themeColors[i].classList.remove('to-secondary')
    themeColors[i].classList.add('themeColor1')
    themeColors[i].classList.remove('themeColor2')
    themeColors[i].classList.remove('themeColor3')
    themeColors[i].classList.remove('themeColor4')
    themeColors[i].classList.remove('themeColor5')
    themeColors[i].classList.remove('themeColor6')
    }
})

theme2.addEventListener('click' , function(){
    for(let i=0 ; i<themeColors.length;i++){
    themeColors[i].classList.remove('from-primary')
    themeColors[i].classList.remove('to-secondary')
    themeColors[i].classList.remove('themeColor1')
    themeColors[i].classList.add('themeColor2')
    themeColors[i].classList.remove('themeColor3')
    themeColors[i].classList.remove('themeColor4')
    themeColors[i].classList.remove('themeColor5')
    themeColors[i].classList.remove('themeColor6')
    }
})

theme3.addEventListener('click' , function(){
    for(let i=0 ; i<themeColors.length;i++){
    themeColors[i].classList.remove('from-primary')
    themeColors[i].classList.remove('to-secondary')
    themeColors[i].classList.remove('themeColor1')
    themeColors[i].classList.remove('themeColor2')
    themeColors[i].classList.add('themeColor3')
    themeColors[i].classList.remove('themeColor4')
    themeColors[i].classList.remove('themeColor5')
    themeColors[i].classList.remove('themeColor6')
    }
})

theme4.addEventListener('click' , function(){
    for(let i=0 ; i<themeColors.length;i++){
    themeColors[i].classList.remove('from-primary')
    themeColors[i].classList.remove('to-secondary')
    themeColors[i].classList.remove('themeColor1')
    themeColors[i].classList.remove('themeColor2')
    themeColors[i].classList.remove('themeColor3')
    themeColors[i].classList.add('themeColor4')
    themeColors[i].classList.remove('themeColor5')
    themeColors[i].classList.remove('themeColor6')
    }
})

theme5.addEventListener('click' , function(){
    for(let i=0 ; i<themeColors.length;i++){
    themeColors[i].classList.remove('from-primary')
    themeColors[i].classList.remove('to-secondary')
    themeColors[i].classList.remove('themeColor1')
    themeColors[i].classList.remove('themeColor2')
    themeColors[i].classList.remove('themeColor3')
    themeColors[i].classList.remove('themeColor4')
    themeColors[i].classList.add('themeColor5')
    themeColors[i].classList.remove('themeColor6')
    }
})

theme6.addEventListener('click' , function(){
    for(let i=0 ; i<themeColors.length;i++){
    themeColors[i].classList.remove('from-primary')
    themeColors[i].classList.remove('to-secondary')
    themeColors[i].classList.remove('themeColor1')
    themeColors[i].classList.remove('themeColor2')
    themeColors[i].classList.remove('themeColor3')
    themeColors[i].classList.remove('themeColor4')
    themeColors[i].classList.remove('themeColor5')
    themeColors[i].classList.add('themeColor6')
    }
})

