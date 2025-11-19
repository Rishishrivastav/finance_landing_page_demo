// Small UI interactions: mobile nav toggle, smooth scroll, and simple form handling
document.addEventListener('DOMContentLoaded', function(){
  // year in footer
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  // nav toggle for small screens
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  toggle && toggle.addEventListener('click', function(){
    nav && nav.classList.toggle('show');
  });

  // close mobile nav when any nav link clicked and mark active
  document.querySelectorAll('.nav a').forEach(a=>{
    a.addEventListener('click', function(){
      if(nav) nav.classList.remove('show');
    });
  });

  // smooth anchor links (only on same page)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = this.getAttribute('href');
      if(target.length>1){
        // only smooth-scroll if element exists on this page
        const el = document.querySelector(target);
        if(el){
          e.preventDefault();
          el.scrollIntoView({behavior:'smooth',block:'start'});
        }
      }
    });
  });

  // highlight active nav link based on pathname
  (function setActiveNav(){
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a').forEach(a=>{
      const href = a.getAttribute('href');
      if(!href) return;
      const file = href.split('/').pop();
      if(file === path || (file === 'index.html' && path === '')){
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  })();

  // contact form handling (index quick form)
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !message){
        formMsg.textContent = 'Please fill all fields.';
        return;
      }
      // placeholder: POST to API here
      formMsg.textContent = 'Thanks — we received your message.';
      form.reset();
      setTimeout(()=> formMsg.textContent = '', 4000);
    });
  }

  // contact page form handler
  const formPage = document.getElementById('contactFormPage');
  const formMsgPage = document.getElementById('formMsgPage');
  if(formPage){
    formPage.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('namePage').value.trim();
      const email = document.getElementById('emailPage').value.trim();
      const message = document.getElementById('messagePage').value.trim();
      if(!name || !email || !message){
        formMsgPage.textContent = 'Please fill all required fields.';
        return;
      }
      formMsgPage.textContent = 'Thanks — we received your message. We will contact you soon.';
      formPage.reset();
      setTimeout(()=> formMsgPage.textContent = '', 6000);
    });
  }

  // EMI calculator (if present)
  const calcBtn = document.getElementById('calcBtn');
  if(calcBtn){
    calcBtn.addEventListener('click', function(){
      const P = parseFloat(document.getElementById('loanAmount').value) || 0;
      const annualR = parseFloat(document.getElementById('interestRate').value) || 0;
      const years = parseFloat(document.getElementById('tenureYears').value) || 0;
      const r = annualR/1200; // monthly rate
      const n = years*12; // months
      if(P<=0 || annualR<=0 || years<=0){
        alert('Please enter valid numbers for amount, interest and tenure.');
        return;
      }
      const emi = (P * r * Math.pow(1+r,n)) / (Math.pow(1+r,n)-1);
      const total = emi * n;
      const totalInterest = total - P;
      const nf = new Intl.NumberFormat('en-IN');
      document.getElementById('emiResult').textContent = '₹' + nf.format(Math.round(emi));
      document.getElementById('totalPay').textContent = '₹' + nf.format(Math.round(total));
      document.getElementById('totalInterest').textContent = '₹' + nf.format(Math.round(totalInterest));
    });
  }

});

// Add sticky header shadow on scroll
window.addEventListener('scroll', function(){
  const header = document.querySelector('.site-header');
  if(!header) return;
  if(window.scrollY > 8) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});