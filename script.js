const cards = document.querySelectorAll('.card, .project, .step');

    window.addEventListener('scroll', () => {
      cards.forEach(card => {
        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 80){
          card.style.opacity = '1';
          card.style.transform = 'translateY(0px)';
        }
      })
    })

    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = '0.6s';
    })