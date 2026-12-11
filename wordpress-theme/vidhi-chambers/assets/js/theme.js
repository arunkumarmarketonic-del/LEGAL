document.addEventListener('DOMContentLoaded', () => {
  // BCI Rule 36 acknowledgement bar
  const bciBar = document.getElementById('vc-bci-notice');
  const bciBtn = document.getElementById('vc-bci-ack');
  if (bciBar && bciBtn) {
    if (localStorage.getItem('vc_bci_ack') !== '1') {
      bciBar.classList.remove('d-none');
    }
    bciBtn.addEventListener('click', () => {
      localStorage.setItem('vc_bci_ack', '1');
      bciBar.classList.add('d-none');
    });
  }

  // Services Directory live search & category filter
  const searchInput = document.getElementById('vc-service-search');
  const filterBtns = document.querySelectorAll('.vc-cat-filter');
  const cards = document.querySelectorAll('.vc-service-card');
  let activeCat = 'all';

  function filterServices() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    cards.forEach((card) => {
      const cats = (card.getAttribute('data-cats') || '').split(',');
      const text = card.getAttribute('data-title') || '';
      const catMatch = activeCat === 'all' || cats.includes(activeCat);
      const qMatch = !q || text.includes(q);
      card.style.display = catMatch && qMatch ? '' : 'none';
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterServices);
  }
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-cat') || 'all';
      filterBtns.forEach((b) => {
        b.classList.remove('btn-navy');
        b.classList.add('btn-outline-secondary');
      });
      btn.classList.add('btn-navy');
      btn.classList.remove('btn-outline-secondary');
      filterServices();
    });
  });

  // Enquiry Form AJAX submission
  const enquiryForm = document.getElementById('vc-enquiry-form');
  const alertBox = document.getElementById('vc-enquiry-alert');
  if (enquiryForm && typeof vcAjax !== 'undefined') {
    enquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
      }
      const formData = new FormData(enquiryForm);
      formData.append('action', 'vc_submit_enquiry');
      formData.append('nonce', vcAjax.nonce);

      try {
        const res = await fetch(vcAjax.ajaxUrl, { method: 'POST', body: formData });
        const json = await res.json();
        if (alertBox) {
          alertBox.classList.remove('d-none', 'alert-danger', 'alert-success');
          if (json.success) {
            alertBox.classList.add('alert-success');
            alertBox.textContent = json.data.message;
            enquiryForm.reset();
          } else {
            alertBox.classList.add('alert-danger');
            alertBox.textContent = (json.data && json.data.message) || 'Submission failed.';
          }
        }
      } catch {
        if (alertBox) {
          alertBox.classList.remove('d-none');
          alertBox.classList.add('alert-danger');
          alertBox.textContent = 'Network error while submitting enquiry.';
        }
      }
    });
  }
});
