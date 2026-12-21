document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Offerings Category Filter
  const filterTabs = document.querySelectorAll('.filter-tab');
  const offeringCards = document.querySelectorAll('.offering-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.filter;

      filterTabs.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      offeringCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        if (category === 'all' || cardCategory === category) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // Retail vs B2B Audience Switcher
  const audienceBtns = document.querySelectorAll('.audience-btn');
  const audienceSummary = document.getElementById('audience-summary');
  const audienceList = document.getElementById('audience-list');

  const audienceContent = {
    b2b: {
      summary:
        'Designed for cafes, restaurants, hotels, bakeries, and food retailers. Stock your display with zero waste and consistent JAKIM Halal-certified quality.',
      points: [
        'Pre-cut 8-inch whole cakes for fast, uniform portioning',
        'Frozen delivery locks in freshness for up to 15 days in the freezer',
        'Thaws in just 1 hour—ready to plate and serve on demand',
        'Trusted by Kuantan cafes including Ms. Elliot at Hock Bee'
      ]
    },
    retail: {
      summary:
        'Crafted for everyday celebrations, family gatherings, and gifting across Kuantan and Malaysia—enjoy patisserie quality straight from your home freezer or chiller.',
      points: [
        'Keep in the freezer for up to 15 days or chiller for up to 3 days',
        'Thaw for 1 hour before serving for peak mousse and ganache texture',
        'Available in Petite Gateaux, Whole Cakes, Artisanal Breads, and Macarons',
        'Order directly via WhatsApp or visit us at Jalan Air Putih, Kuantan'
      ]
    }
  };

  audienceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.audience;
      const data = audienceContent[mode];
      if (!data) return;

      audienceBtns.forEach((item) => item.classList.remove('is-active'));
      btn.classList.add('is-active');

      if (audienceSummary) {
        audienceSummary.textContent = data.summary;
      }
      if (audienceList) {
        audienceList.innerHTML = data.points
          .map((point) => `<li>${point}</li>`)
          .join('');
      }
    });
  });

  // Quick Inquiry Builder (WhatsApp & Email)
  const inquiryForm = document.getElementById('inquiry-form');
  const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
  const sendEmailBtn = document.getElementById('send-email-btn');

  function buildInquiryMessage() {
    const name = (document.getElementById('inquiry-name')?.value || '').trim();
    const type = document.getElementById('inquiry-type')?.value || 'B2B Partner';
    const interest = document.getElementById('inquiry-interest')?.value || 'Whole Cakes (8-inch)';
    const notes = (document.getElementById('inquiry-notes')?.value || '').trim();

    const lines = [
      'Hello Koko Choco PLT,',
      '',
      `Inquiry Type: ${type}`,
      `Product Interest: ${interest}`
    ];

    if (name) {
      lines.push(`Name / Business: ${name}`);
    }
    if (notes) {
      lines.push(`Message: ${notes}`);
    }

    return lines.join('\n');
  }

  if (inquiryForm && sendWhatsappBtn) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = encodeURIComponent(buildInquiryMessage());
      window.open(`https://wa.me/60189123516?text=${text}`, '_blank', 'noopener');
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      const type = document.getElementById('inquiry-type')?.value || 'Inquiry';
      const subject = encodeURIComponent(`Koko Choco PLT — ${type}`);
      const body = encodeURIComponent(buildInquiryMessage());
      window.location.href = `mailto:kokocafemy@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
