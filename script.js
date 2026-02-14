document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("thankyou").innerHTML = 
    "<h3 style='color:#00ff88;margin-top:20px;'>Thank you! We will contact you soon.</h3>";
    this.reset();
});
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    counter.innerText = '0';
    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const c = +counter.innerText;
        const increment = target / 100;

        if (c < target) {
            counter.innerText = `${Math.ceil(c + increment)}`;
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
});
document.getElementById("topBtn").onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
};
