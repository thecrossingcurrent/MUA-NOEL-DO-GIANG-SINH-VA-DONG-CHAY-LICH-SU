(function () {
  var copyButton = document.getElementById('copy-link');

  if (!copyButton) {
    return;
  }

  copyButton.addEventListener('click', function () {
    var url = window.location.href;
    var label = copyButton.querySelector('span');
    var originalText = label ? label.textContent : '';

    var done = function (success) {
      if (!label) {
        return;
      }
      label.textContent = success ? 'Đã sao chép!' : 'Không thể sao chép';
      copyButton.classList.toggle('is-copied', success);
      window.setTimeout(function () {
        label.textContent = originalText;
        copyButton.classList.remove('is-copied');
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        done(true);
      }, function () {
        done(false);
      });
    } else {
      var textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        done(true);
      } catch (err) {
        done(false);
      }
      document.body.removeChild(textarea);
    }
  });
})();

/* ----------------------------------------------------------
   Populate social share links with the current page URL.
   Buttons stay inert if JS is off; copy-link still works above.
   ---------------------------------------------------------- */
(function () {
  var links = document.querySelectorAll('[data-share]');
  if (!links.length) {
    return;
  }

  var url = encodeURIComponent(window.location.href);
  var title = encodeURIComponent(document.title);

  links.forEach(function (link) {
    var network = link.getAttribute('data-share');
    if (network === 'facebook') {
      link.href = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
    } else if (network === 'x') {
      link.href = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + title;
    }
  });
})();
