(function () {
  'use strict';

  var BADGES = [{
    key: 'credo_santa',
    title: 'クレドサンタ',
    subtitle: 'CHRISTMAS LIMITED',
    image: 'data:image/webp;base64,UklGRpYjAABXRUJQVlA4WAoAAAAQAAAAjwAAjwAAQUxQSGcJAAAB8EVteyFt27btqdRl27Zt27Zt27Zt27Zt276u08Z1HUn2ZB+juivZg56674mIcCjbLhg9sRTVkmykSj8A/gfrRCVrKWVdS9Gr7RZVtxOiaXgl/bdUV73GgbquAp1fNe2uF9r44DPOP/v4XVaZDhonRc8IQ5sB40w923wLL7rYwvPOPEVzK0td/nkftdzgN05fujciQtZdF5huxT3Pv/+17/oNHdNnsG/0kL++evYFQ+SM6jiNRITv7D9p4ZGWZFbz7nrDh4Oo5Zy11lGXs9qgbTnU2hL9fsa0TaTg8k25ide88MN/iYhQK60NItrmt3FGa7QhZzTRnweP3yQWW75a5cpfiMh16rNpnFFEn67VJJYZm+nQD4jIqER5viuRvX5KqAuMLXTlICJUxqZ3Bum7laEShcnr0nf+R6SNzeQU9R0DUBWDJjbfbZqc5oqHc0kSLd07cSlVVBVMfd4Isp1YRrgm8eMFoS4kdcffiPwxl61Uv5UKIFHBfE8SqabtBThNY7eBOn/qnkNJG+tcNCEmqcKZHTOThGkfINJNaoiw41IqPvRWvwPIrNpl9R87F+nKZQATwn/F/1bPd9FKwCGaFPfPy4RzCSTI0JC5clEF4ipCE9XZLLgEEq3ppboSefykj5FCXvv557oul+I6B2YpI2GG90hFdC9GIIUCsH9OLkQO/1nIx/9vupAoYmg3Uaf3M35BKk4+IqrxxhxXxLR7PvlhBdN8EvCIKdVtgmx0I+dJTEJM/A4jN6n69ytI7uGnUya9gpDiIYZH/pXyjF6aXhivEikLXR08o/GB+jA7rKL7EibVcCCpUNmu9FyIoBOhThZf23jUb7sso+78hJo2TxQVYtpfSQcY3fopDNa4ATNDlSZ8nDRDXSFm9PwqNb1aS5HC70eK3b95wS4jEyjgOYdHmBK5gpih1/QtGZ9UhdMyaLukN63p3fFikyRs6feM6vMhgvaOTBLVRN847ZdUDBnqxTljf5+mEnHh4U0YbnpX+fzgB+dEBUJM8481PP4ilkpoh88iqpjwFNL+4cnTdpbHQkjRuRFBJab6x5mAIeFJ4KQib1zPwDpjh87MDyQc2clnUfzfNfoWMTL7VHYgxEQ/OROsIVZaMeI+MGG2+21iEHyd5/XejGKda9moW3CDCp4k7Vrd2kovOc/5Dp+BijtijnboZ3PqEoi5bB50Y+bkUd3RwUlNCcQgxxOBWfgAqHklXyWdeCwsaGx4GirW8WzNcW57ItPEj0UaOi0IzvEupPO0DQOsykOGNuWcLOHmsD3KqMDlM9zjx6oLGBkCxvmSDBfly7Cht4Vg5MwVzumh/xTSkOmh4hmkverQuFXCGTWcTipB7xfLKUUHhyHhMfaPK87SssjCtcGCAuSnZLLyITPLNL0AVRCTDyCDobttak+tX1y2LjP0mQQROnOefylg1nkN464ZUmazHb+3MS3/EKnf5GGs6Dw6Dn2INVXC829peoWL/+YNHUrYkEzA2kU+OVdgQbR22RBq2Im0/8mhk8xFco9xQE/GOiBD2D8AjyVY1HwGE4jd2CQECcdRH2axqDJrZo8katoJ6hBObYBdKWkbkhnogaIDwji9C7EUMzxkN4AUHRjGmd3wR/jPWGVivzBO5gL5ooEJRBy5Ohc5wD7aM4QaDiMV5gYmeERHNpDL1vbdMKBou3BFe5MKyyVaNCwKKGubBRzOado4XNFWPr3nFQZjov7m/i4OMikCyJUet0p4nFqLeBMpiKlgLfqBieCTR6cWCqGCJY1DXvvifKDHAvLO7kWGqdAex4dOF7IrBMw0ggwTGAvksAkjOhTbCN20oe/HC2O8HxtglLrDhLA2hsFMaHo9/GAsIH7WAPlBPPh89avh2zjPNdeQSq3Uw9kseLkQB03HhR+MJRzUIBNFDAR+SUa+LsfOL60FMoyVLCawDJiI6Kd0QBo+Cyd5qv6E8XViLviuwuxWQ+9zJlIFPB/xoM6H6fqjpAX7sfhykJx5p+OTFAzDNGBnMbgWcYOG9wa3guUwcQZ2yDCayta6caBB04DgHIz/PZmkM1roP0SfCCAPPE5FTzRLuDzxIUcNd3vmaT628XAg1Dys4jAzEJEZi1Vg6EZw37eLcT4nk5QCei0WcaTpAe7L5LrzWomhJzkjMdtMYPIpzaxl2yblFJ5lVDgJMQr+g4ww7pvx2YvGKriTNGMxYXxSWNG1OiodNB0BNbCxhGY8KyUoGGaVjQwQw2H/qYQAPj1K2i8Q3P9BXEuDh8E8DjSdHPNiW3bGBi+8ZkEy+BvKAmsg7jelEAARwb2BShiI/5dFCz1LBx8GMm6h7NyjAmMRt0fRRuhXbw73voL5X0/AWL4Wns9QkT3JvamormOW8T8Pxy5Cn/wXZ4qeSMFAWorFdBI2Io3lwgZgbL8ZRAXxdFP7FFfYciiePboTyBTbBib5JtUbpvydpehmkGmWzC49xmBsI7GINymavpo40dLQGvYhVZRoIHsn0YhFoQJIRNdRX4Kextx9pGlbkOmW8Y7zCqnS3/lrOgnqpKuuvyBd4Nw7+mu4ESRASprjnw7lK+A1n9kXfEwm3togYal+pKOaiYnAFnBFz02QfCOBhCWGROxdQnZpTGXTKnpjYqgAktMy/5ByeYcANhQ9P2mWjTE1LPQrqTxjAEZf9ZEJMu3TkTDzu6QKXHNA11RQAWSiSR9uv+wuRgVrRydB0JZIe1E4k0hztlTlWxihaOR2eXcIN8pg68ExpVyGsenbZQvYJjjPq4SmCKAiumcKkADZSZ5tSWF+Owv7aNj+UMS+12Y8WeNrcjr/uE0vzV/KRmVRwyRnjyVjssaQBh5Y0s5yCbD4kzm3TJsm9ZZZA+pFiAJ2cW/5STiCCWOvrulPLWbr9Dh7fN1EdLylg4EhXBuij7cG/2cJSjppgr0+JUKFGJjp4E8VWmuUJXpv+3FBsFMLOGm87d9wREpj8GkXPfBqXUNkX9hMFv8RieWv/IOItDKRwqqaFPrt4vI/+yE6jZpi+4cGE5FVmjnIG60sEQ14aOvJoF1P+Z/9mGn723/E1pc2muq6nNa69fERMt/dstV0nfI98tkY0dW8CZc56I5PBxPDDfnszoOWHr+rw0QvfcFGyi4eTb/cDifd8Pibn37/yy8/fPHW0zefuvMKM3TxQkrRg58Xqn0yOe5EE43nabjsbNPu3U8OydrzBNe6iVBe73ZI0/z/z3AAAFZQOCAIGgAAkFQAnQEqkACQAD5xLpJGJKKhoTNbHLiQDglsCHABjfRNvzwk/KeY7W37V/Zv13/ZPcjy8dXeUrz9+iPaR/n/+N7HP0N7AH6yeeJ6ofMB+3v7Y+7p/zvUj/g/UK/qP+x///YN+gN+6npy+x5/c/+t+6PwHftP///YA///te/wD/2cQd/Oe1P/FeDP498z/k/y/9g/Jn16f5Pof/Lvwh/B/v/oP3x/G3/U9QX8m/n/+o9CX5ztKLEf8r1BfcL6n/w/8H433956HfY//ke4B+rH/G9g/+P4PvoPsBfzn+6/+j/Le7P/Wf+3/Y/6b04/nn+V/83+h+Ab+Z/2H/p/4n21fZx+7HtDfsQ6gi5zSLEL5N97/yTO/nIv0y40ajXpmoTxfpws0WkGjX4lU54C4g==',
    meaning: '何度も参加してクレドに親しんだ人が、今度は行動で周りに届ける。',
    condition: '2026年12月24日時点で、クエスト参加4回以上の方へのクリスマス限定称号です。'
  }];

  var styleText = [
    '.badge-collection{margin:14px 0;padding:16px;border:1px solid #CFE3ED;border-radius:18px;background:linear-gradient(180deg,#fff 0%,#F7FCFE 100%);box-shadow:0 4px 12px rgba(31,105,131,.06)}',
    '.badge-collection-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:5px}',
    '.badge-collection-kicker{font-size:9px;font-weight:900;letter-spacing:.16em;color:#A97820}',
    '.badge-collection-title{margin:3px 0 0;font-size:18px;font-weight:900;color:#173244}',
    '.badge-collection-count{flex:none;border-radius:999px;background:#FFF4D5;border:1px solid #E9D39A;color:#86631B;padding:6px 10px;font-size:11px;font-weight:900}',
    '.badge-collection-lead{margin:7px 0 13px;color:#6B8090;font-size:11px;line-height:1.6}',
    '.badge-collection-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:9px}',
    '.badge-collection-item{min-width:0;padding:10px 8px 11px;border:1px solid #D7E8EF;border-radius:14px;background:#fff;text-align:center}',
    '.badge-collection-item.is-earned{border-color:#E6CF8D;background:linear-gradient(180deg,#FFFCF3,#fff)}',
    '.badge-collection-visual{position:relative;width:100%;max-width:112px;margin:0 auto 6px;aspect-ratio:1/1;display:grid;place-items:center}',
    '.badge-collection-visual img{display:block;width:100%;height:100%;object-fit:contain}',
    '.badge-collection-item.is-locked .badge-collection-visual img{filter:grayscale(1);opacity:.38}',
    '.badge-collection-lock{position:absolute;inset:0;display:grid;place-items:center;color:#55717F;font-size:23px;text-shadow:0 1px 4px #fff}',
    '.badge-collection-name{font-size:12px;font-weight:900;color:#173244;line-height:1.4;overflow-wrap:anywhere}',
    '.badge-collection-subtitle{margin-top:2px;font-size:8px;font-weight:900;letter-spacing:.08em;color:#A97820}',
    '.badge-collection-status{display:inline-block;margin-top:6px;padding:4px 8px;border-radius:999px;background:#EEF4F6;color:#657D88;font-size:9px;font-weight:900}',
    '.badge-collection-item.is-earned .badge-collection-status{background:#FFF0C8;color:#805C0B}',
    '.badge-collection-date{margin-top:5px;color:#8497A0;font-size:9px}',
    '.badge-collection-meaning{margin:12px 0 0;padding:10px 11px;border-radius:12px;background:#F4F9FB;color:#4F6D7B;font-size:10px;line-height:1.65;text-align:left}',
    '.badge-collection-error{color:#A43E36;font-size:11px;line-height:1.6;padding:8px 0}',
    '.badge-collection-retry{margin-top:7px;border:1px solid #B8D8E5;border-radius:9px;padding:7px 11px;background:#fff;color:#176D91;font-size:10px;font-weight:900;cursor:pointer}'
  ].join('');

  function byId(id) { return document.getElementById(id); }
  function translate(value) {
    return typeof window.kredoTranslateDynamic === 'function'
      ? window.kredoTranslateDynamic(value)
      : String(value == null ? '' : value);
  }
  function make(tag, className, value) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null) node.textContent = translate(value);
    return node;
  }
  function formatDate(value) {
    if (!value) return '';
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    var language = localStorage.getItem('kredoLanguage') || 'ja';
    var locale = language === 'en' ? 'en-US' : language === 'vi' ? 'vi-VN' : 'ja-JP';
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(date);
  }

  function ensureCollectionSection() {
    var existing = byId('badgeCollectionSection');
    if (existing) return existing;
    var section = make('section', 'badge-collection');
    section.id = 'badgeCollectionSection';
    section.setAttribute('aria-label', translate('称号コレクション'));

    var head = make('div', 'badge-collection-head');
    var titleWrap = make('div');
    titleWrap.appendChild(make('div', 'badge-collection-kicker', 'TITLE COLLECTION'));
    titleWrap.appendChild(make('h3', 'badge-collection-title', '称号コレクション'));
    head.appendChild(titleWrap);
    head.appendChild(make('div', 'badge-collection-count', '0 / ' + BADGES.length));
    head.lastChild.id = 'badgeCollectionCount';
    section.appendChild(head);
    section.appendChild(make('p', 'badge-collection-lead', 'クレドクエストで獲得した特別な称号を集めよう。'));

    var grid = make('div', 'badge-collection-grid');
    grid.id = 'badgeCollectionGrid';
    section.appendChild(grid);

    var meaning = make('p', 'badge-collection-meaning',
      '称号は、参加や行動の積み重ねを記録するコレクションです。');
    meaning.id = 'badgeCollectionMeaning';
    section.appendChild(meaning);

    var anchor = byId('profileIconStatus') || document.querySelector('#mypage .profile-icon-card');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(section, anchor.nextSibling);
    return section;
  }

  function renderCollection(earnedMap, isGuest) {
    var section = ensureCollectionSection();
    var grid = byId('badgeCollectionGrid');
    var count = byId('badgeCollectionCount');
    var meaning = byId('badgeCollectionMeaning');
    if (!grid) return;
    grid.replaceChildren();

    var earnedCount = BADGES.filter(function (badge) { return !!earnedMap[badge.key]; }).length;
    if (count) count.textContent = translate(earnedCount + ' / ' + BADGES.length + ' 獲得');

    BADGES.forEach(function (badge) {
      var earned = !!earnedMap[badge.key];
      var card = make('article', 'badge-collection-item ' + (earned ? 'is-earned' : 'is-locked'));
      var visual = make('div', 'badge-collection-visual');
      var image = document.createElement('img');
      image.src = badge.image;
      image.alt = translate(badge.title + ' バッジ');
      image.loading = 'lazy';
      image.onerror = function () {
        image.style.display = 'none';
        visual.appendChild(make('span', 'badge-collection-lock', '🎁'));
      };
      visual.appendChild(image);
      if (!earned) visual.appendChild(make('span', 'badge-collection-lock', '🔒'));
      card.appendChild(visual);

      card.appendChild(make('div', 'badge-collection-name', badge.title));
      card.appendChild(make('div', 'badge-collection-subtitle', badge.subtitle));
      card.appendChild(make('div', 'badge-collection-status', earned ? '獲得済み' : (isGuest ? 'ログインして確認' : '未獲得')));

      if (earned) {
        var awardedAt = earnedMap[badge.key].awarded_at;
        var date = formatDate(awardedAt);
        if (date) card.appendChild(make('div', 'badge-collection-date', date + ' 獲得'));
      } else if (!isGuest) {
        card.appendChild(make('div', 'badge-collection-date', '12/24時点・参加4回以上'));
      }
      grid.appendChild(card);
    });

    if (meaning) {
      meaning.textContent = BADGES.map(function (badge) {
        return translate(badge.title) + ': ' + translate(badge.meaning);
      }).join(' ');
      if (isGuest) meaning.textContent += translate(' ログインすると、自分の獲得状況を確認できます。');
    }
  }

  function renderError() {
    var section = ensureCollectionSection();
    var grid = byId('badgeCollectionGrid');
    if (!grid) return;
    grid.replaceChildren();
    var error = make('div', 'badge-collection-error',
      '称号を読み込めませんでした。通信状態を確認して、もう一度お試しください。');
    var retry = make('button', 'badge-collection-retry', '再読み込み');
    retry.type = 'button';
    retry.addEventListener('click', loadBadgeCollection);
    error.appendChild(document.createElement('br'));
    error.appendChild(retry);
    grid.appendChild(error);
  }

  var loading = false;
  var lastLoadedUserId = '';
  async function loadBadgeCollection() {
    if (loading) return;
    loading = true;
    try {
      ensureCollectionSection();
      var grid = byId('badgeCollectionGrid');
      if (grid) {
        grid.replaceChildren(make('div', 'badge-collection-date', '称号を読み込んでいます…'));
      }

      if (typeof supabaseClient === 'undefined' || !supabaseClient || !supabaseClient.auth) {
        throw new Error('Supabase client unavailable');
      }
      var userResult = await supabaseClient.auth.getUser();
      if (userResult.error) throw userResult.error;
      var user = userResult.data && userResult.data.user;
      if (!user) {
        lastLoadedUserId = '';
        renderCollection({}, true);
        return;
      }

      var result = await supabaseClient
        .from('kredo_user_badges')
        .select('badge_key, awarded_at')
        .eq('user_id', user.id);
      if (result.error) throw result.error;

      var earnedMap = {};
      (Array.isArray(result.data) ? result.data : []).forEach(function (row) {
        earnedMap[row.badge_key] = row;
      });
      lastLoadedUserId = user.id;
      renderCollection(earnedMap, false);
    } catch (error) {
      console.warn('Badge collection could not be loaded:', error);
      renderError();
    } finally {
      loading = false;
    }
  }

  function init() {
    var style = document.createElement('style');
    style.id = 'badgeCollectionStyles';
    style.textContent = styleText;
    document.head.appendChild(style);
    ensureCollectionSection();
    window.loadBadgeCollection = loadBadgeCollection;

    var originalShow = window.show;
    if (typeof originalShow === 'function' && !originalShow.__badgeCollectionWrapped) {
      var wrappedShow = function (id) {
        var result = originalShow.apply(this, arguments);
        if (id === 'mypage') loadBadgeCollection();
        return result;
      };
      wrappedShow.__badgeCollectionWrapped = true;
      window.show = wrappedShow;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();