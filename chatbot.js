// ShopEasy Chatbot Widget - chatbot.js
(function () {

  // ─── Product Catalog ────────────────────────────────────────────────────────
  const products = [
    { id: 1, name: "Smart Watch", price: 8999, category: "Electronics", rating: 4.5, stock: true, badge: "Hot", emoji: "⌚", description: "Stylish smartwatch with health tracking, notifications, and 7-day battery life." },
    { id: 2, name: "Wireless Headphones", price: 1499, category: "Electronics", rating: 4.3, stock: true, badge: "", emoji: "🎧", description: "Over-ear Bluetooth headphones with deep bass and 20hr playtime." },
    { id: 3, name: "Gaming Keyboard", price: 3499, category: "Electronics", rating: 4.6, stock: true, badge: "", emoji: "⌨️", description: "Mechanical RGB gaming keyboard with anti-ghosting and tactile switches." },
    { id: 4, name: "Gaming Mouse", price: 1799, category: "Electronics", rating: 4.4, stock: true, badge: "", emoji: "🖱️", description: "High-DPI gaming mouse with programmable buttons and ergonomic grip." },
    { id: 5, name: "Laptop 15 inch", price: 49999, category: "Electronics", rating: 4.7, stock: true, badge: "Hot", emoji: "💻", description: "Powerful 15-inch laptop with Intel i5, 16GB RAM, 512GB SSD, and Full HD display." },
    { id: 6, name: "Bluetooth Speaker", price: 599, category: "Electronics", rating: 4.2, stock: true, badge: "Sale", emoji: "🔊", description: "Compact waterproof Bluetooth speaker with 10W output and 8hr battery." },
    { id: 7, name: "Tablet", price: 12999, category: "Electronics", rating: 4.4, stock: true, badge: "", emoji: "📱", description: "10-inch Android tablet with 4GB RAM, 64GB storage, and FHD display." },
    { id: 8, name: "Power Bank", price: 1299, category: "Electronics", rating: 4.3, stock: true, badge: "", emoji: "🔋", description: "20000mAh fast-charging power bank with dual USB and Type-C ports." },
    { id: 9, name: "Running Shoes", price: 2499, category: "Fashion", rating: 4.5, stock: true, badge: "", emoji: "👟", description: "Lightweight breathable running shoes with cushioned sole for long runs." },
    { id: 10, name: "T-Shirt", price: 499, category: "Fashion", rating: 4.1, stock: true, badge: "Sale", emoji: "👕", description: "100% cotton round-neck T-shirt available in multiple colors and sizes." },
    { id: 11, name: "Hoodie", price: 1399, category: "Fashion", rating: 4.4, stock: true, badge: "", emoji: "🧥", description: "Fleece-lined hoodie with kangaroo pocket and adjustable drawstring." },
    { id: 12, name: "Jeans", price: 1499, category: "Fashion", rating: 4.3, stock: true, badge: "", emoji: "👖", description: "Slim-fit stretch denim jeans with 5-pocket design. Durable and comfortable." },
    { id: 13, name: "Handbag", price: 1799, category: "Fashion", rating: 4.5, stock: true, badge: "Hot", emoji: "👜", description: "Trendy PU leather handbag with multiple compartments and detachable strap." },
    { id: 14, name: "Sunglasses", price: 699, category: "Fashion", rating: 4.2, stock: true, badge: "", emoji: "🕶️", description: "UV400 protective polarized sunglasses with lightweight frame." },
    { id: 15, name: "Coffee Maker", price: 2999, category: "Home", rating: 4.6, stock: true, badge: "", emoji: "☕", description: "Drip coffee maker with 12-cup capacity, keep-warm plate, and programmable timer." },
    { id: 16, name: "Desk Lamp", price: 899, category: "Home", rating: 4.3, stock: true, badge: "", emoji: "💡", description: "LED desk lamp with 3 brightness modes, USB charging port, and flexible neck." },
    { id: 17, name: "Wall Clock", price: 699, category: "Home", rating: 4.2, stock: true, badge: "Sale", emoji: "🕐", description: "Silent sweep quartz wall clock with wooden frame and minimalist design." },
    { id: 18, name: "Bedsheet Set", price: 1199, category: "Home", rating: 4.4, stock: true, badge: "", emoji: "🛏️", description: "400TC cotton bedsheet set with 2 pillow covers. Soft and breathable fabric." },
    { id: 19, name: "Mixer Grinder", price: 3299, category: "Home", rating: 4.5, stock: true, badge: "", emoji: "🥤", description: "750W mixer grinder with 3 stainless steel jars for grinding, blending, and juicing." },
    { id: 20, name: "Cookware Set", price: 3499, category: "Home", rating: 4.6, stock: true, badge: "Hot", emoji: "🍳", description: "5-piece non-stick cookware set including fry pan, kadai, and saucepan with lids." },
    { id: 21, name: "Office Chair", price: 6999, category: "Furniture", rating: 4.5, stock: true, badge: "", emoji: "🪑", description: "Ergonomic mesh office chair with lumbar support, adjustable height, and armrests." },
    { id: 22, name: "Sofa Chair", price: 8999, category: "Furniture", rating: 4.4, stock: true, badge: "", emoji: "🛋️", description: "Velvet accent sofa chair with wooden legs. Perfect for living rooms and reading nooks." },
    { id: 23, name: "Wooden Table", price: 4999, category: "Furniture", rating: 4.3, stock: true, badge: "", emoji: "🪵", description: "Solid sheesham wood center table with smooth finish and sturdy build." },
    { id: 24, name: "Bookshelf", price: 3999, category: "Furniture", rating: 4.4, stock: false, badge: "", emoji: "📚", description: "5-tier wooden bookshelf with open shelves. Easy to assemble and maintain." },
    { id: 25, name: "Wallet", price: 899, category: "Accessories", rating: 4.2, stock: true, badge: "", emoji: "👛", description: "Slim genuine leather bifold wallet with RFID blocking and multiple card slots." },
    { id: 26, name: "Phone Cover", price: 199, category: "Accessories", rating: 4.0, stock: true, badge: "Sale", emoji: "📱", description: "Shockproof TPU case for various phone models with raised edges for screen protection." },
    { id: 27, name: "Watch Strap", price: 299, category: "Accessories", rating: 4.1, stock: true, badge: "", emoji: "⌚", description: "Genuine leather watch strap compatible with 22mm and 20mm lugs. Quick release." },
    { id: 28, name: "Cap", price: 399, category: "Accessories", rating: 4.2, stock: true, badge: "", emoji: "🧢", description: "Adjustable cotton baseball cap with embroidered logo. UV protection fabric." },
    { id: 30, name: "Toy Car", price: 399, category: "Kids", rating: 4.3, stock: true, badge: "", emoji: "🚗", description: "Remote-controlled toy car with rechargeable battery and 20m range. Age 3+." },
    { id: 31, name: "Kids Backpack", price: 699, category: "Kids", rating: 4.5, stock: true, badge: "Hot", emoji: "🎒", description: "Waterproof kids school backpack with fun prints, padded straps, and multiple pockets." },
    { id: 32, name: "Building Blocks", price: 799, category: "Kids", rating: 4.6, stock: true, badge: "", emoji: "🧱", description: "200-piece colorful building blocks set to boost creativity. BPA-free plastic. Age 3+." },
    { id: 33, name: "Snake and Ladder", price: 799, category: "Kids", rating: 4.4, stock: true, badge: "", emoji: "🎲", description: "Classic snake and ladder board game for 2–4 players. Great for family game nights." },
    { id: 34, name: "Story Book", price: 199, category: "Books", rating: 4.5, stock: true, badge: "", emoji: "📖", description: "Collection of illustrated moral stories for children (ages 5–10)." },
    { id: 35, name: "Notebook Set", price: 299, category: "Books", rating: 4.3, stock: true, badge: "", emoji: "📓", description: "Set of 3 A5 ruled notebooks with 200 pages each. Smooth paper, durable cover." },
    { id: 36, name: "Motivation Book", price: 249, category: "Books", rating: 4.7, stock: true, badge: "", emoji: "📗", description: "Bestselling motivational book with daily habit-building strategies." },
    { id: 37, name: "Dumbbells", price: 1299, category: "Sports", rating: 4.5, stock: true, badge: "", emoji: "🏋️", description: "Adjustable hex dumbbells (pair) with anti-slip grip. Available in 5kg and 10kg." },
    { id: 38, name: "Yoga Mat", price: 799, category: "Sports", rating: 4.6, stock: true, badge: "Sale", emoji: "🧘", description: "6mm non-slip TPE yoga mat with alignment lines, carry strap, and sweat resistance." },
    { id: 39, name: "Football", price: 599, category: "Sports", rating: 4.3, stock: true, badge: "", emoji: "⚽", description: "Size-5 FIFA-standard football with durable PU cover and latex bladder." },
    { id: 40, name: "Cricket Kit", price: 599, category: "Sports", rating: 4.2, stock: true, badge: "", emoji: "🏏", description: "Starter cricket kit including bat, ball, stumps, and bails. Ideal for beginners." },
    { id: 42, name: "Face Cream", price: 299, category: "Beauty", rating: 4.4, stock: true, badge: "", emoji: "🧴", description: "SPF 30 moisturising face cream with hyaluronic acid and vitamin C. All skin types." },
    { id: 43, name: "Perfume", price: 899, category: "Beauty", rating: 4.5, stock: true, badge: "Hot", emoji: "🌸", description: "Long-lasting floral-woody Eau de Parfum, 50ml. Suitable for all occasions." },
    { id: 44, name: "Garnier Face Wash", price: 199, category: "Beauty", rating: 4.3, stock: true, badge: "Sale", emoji: "🫧", description: "Garnier Bright Complete vitamin C face wash for glowing skin. Gentle daily cleanser." },
    { id: 45, name: "Lipstick", price: 599, category: "Beauty", rating: 4.4, stock: true, badge: "", emoji: "💄", description: "Long-wear matte lipstick in 12 shades. Hydrating formula with vitamin E." },
  ];

  const categories = [...new Set(products.map(p => p.category))];

  // ─── Cart Helper ─────────────────────────────────────────────────────────────
  function getCart() {
    try { return JSON.parse(localStorage.getItem('cartItems') || '[]'); }
    catch { return []; }
  }

  // ─── Styles ──────────────────────────────────────────────────────────────────
  const styles = `
    #shopbot-fab {
      position: fixed;
      bottom: 28px;
      right: 28px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      box-shadow: 0 8px 25px rgba(102,126,234,0.55);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
      z-index: 99999;
      transition: transform 0.25s, box-shadow 0.25s;
      animation: shopbot-pulse 2.5s infinite;
    }
    #shopbot-fab:hover {
      transform: scale(1.12);
      box-shadow: 0 12px 32px rgba(102,126,234,0.7);
    }
    @keyframes shopbot-pulse {
      0%,100% { box-shadow: 0 8px 25px rgba(102,126,234,0.55); }
      50%  { box-shadow: 0 8px 35px rgba(102,126,234,0.9); }
    }

    #shopbot-panel {
      position: fixed;
      bottom: 100px;
      right: 28px;
      width: 370px;
      height: 540px;
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.18), 0 0 0 1px rgba(102,126,234,0.15);
      display: flex;
      flex-direction: column;
      z-index: 99998;
      overflow: hidden;
      transform: scale(0.85) translateY(20px);
      opacity: 0;
      pointer-events: none;
      transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease;
    }
    #shopbot-panel.open {
      transform: scale(1) translateY(0);
      opacity: 1;
      pointer-events: all;
    }

    #shopbot-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 16px 18px;
      display: flex;
      align-items: center;
      gap: 12px;
      color: white;
      flex-shrink: 0;
    }
    #shopbot-avatar {
      width: 40px; height: 40px; border-radius: 50%;
      background: rgba(255,255,255,0.25);
      display: flex; align-items: center; justify-content: center;
      font-size: 22px; flex-shrink: 0;
    }
    #shopbot-title { font-weight: 700; font-size: 16px; line-height:1.2; }
    #shopbot-subtitle { font-size: 12px; opacity: 0.85; margin-top:2px; }
    #shopbot-online {
      width: 9px; height: 9px; border-radius: 50%;
      background: #4ade80; margin-left: auto; flex-shrink:0;
      box-shadow: 0 0 6px #4ade80;
      animation: blink 1.6s infinite;
    }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.4} }
    #shopbot-close {
      background: rgba(255,255,255,0.2);
      border: none; cursor: pointer; color: white;
      font-size: 18px; width:30px; height:30px;
      border-radius: 50%; display:flex; align-items:center; justify-content:center;
      transition: background 0.2s; flex-shrink:0;
    }
    #shopbot-close:hover { background: rgba(255,255,255,0.4); }

    #shopbot-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      scrollbar-width: thin;
      scrollbar-color: #e0e7ff transparent;
    }
    #shopbot-messages::-webkit-scrollbar { width: 4px; }
    #shopbot-messages::-webkit-scrollbar-thumb { background: #c7d2fe; border-radius: 4px; }

    .sb-msg {
      display: flex;
      gap: 8px;
      animation: sb-fadein 0.3s ease;
    }
    @keyframes sb-fadein { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

    .sb-msg.user { flex-direction: row-reverse; }
    .sb-bubble {
      max-width: 82%;
      padding: 10px 14px;
      border-radius: 16px;
      font-size: 13.5px;
      line-height: 1.55;
      word-break: break-word;
    }
    .sb-msg.bot .sb-bubble {
      background: #f1f5ff;
      border-bottom-left-radius: 4px;
      color: #1e293b;
    }
    .sb-msg.user .sb-bubble {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-bottom-right-radius: 4px;
    }
    .sb-icon {
      width: 30px; height: 30px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 16px; flex-shrink: 0; margin-top: auto;
    }
    .sb-msg.bot .sb-icon { background: #ede9fe; }
    .sb-msg.user .sb-icon { background: #667eea; }

    #shopbot-typing {
      display: flex; gap: 8px; align-items: center;
      padding: 2px 0;
    }
    #shopbot-typing .sb-bubble {
      display: flex; gap: 5px; align-items: center; padding: 10px 16px;
    }
    .dot {
      width:7px; height:7px; border-radius:50%;
      background: #9ca3af;
      animation: bounce 1.2s infinite;
    }
    .dot:nth-child(2){animation-delay:.2s}
    .dot:nth-child(3){animation-delay:.4s}
    @keyframes bounce {
      0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)}
    }

    /* ── Product Detail Card ── */
    .sb-product-card {
      background: white;
      border: 1.5px solid #e0e7ff;
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 4px 16px rgba(102,126,234,0.1);
      font-size: 13px;
    }
    .sb-card-header {
      background: linear-gradient(135deg,#667eea,#764ba2);
      color: white;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .sb-card-emoji { font-size: 28px; }
    .sb-card-name { font-weight: 700; font-size: 14px; }
    .sb-card-cat  { font-size: 11px; opacity: 0.85; }
    .sb-card-body { padding: 12px 14px; display: flex; flex-direction: column; gap: 7px; }
    .sb-card-price {
      font-size: 20px; font-weight: 800;
      color: #667eea;
    }
    .sb-card-stars { color: #f59e0b; letter-spacing: 1px; }
    .sb-card-desc { color: #475569; line-height: 1.5; }
    .sb-card-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .sb-badge-hot  { background:#fef2f2; color:#ef4444; border:1px solid #fca5a5; padding:2px 8px; border-radius:20px; font-size:11px; font-weight:700; }
    .sb-badge-sale { background:#f0fdf4; color:#16a34a; border:1px solid #86efac; padding:2px 8px; border-radius:20px; font-size:11px; font-weight:700; }
    .sb-stock-yes  { background:#f0fdf4; color:#16a34a; border:1px solid #86efac; padding:2px 8px; border-radius:20px; font-size:11px; font-weight:700; }
    .sb-stock-no   { background:#fef2f2; color:#ef4444; border:1px solid #fca5a5; padding:2px 8px; border-radius:20px; font-size:11px; font-weight:700; }
    .sb-card-link {
      display: block; text-align: center;
      background: linear-gradient(135deg,#667eea,#764ba2);
      color: white; text-decoration: none;
      padding: 8px; border-radius: 8px;
      font-weight: 600; font-size: 13px;
      margin-top: 4px;
      transition: opacity 0.2s;
    }
    .sb-card-link:hover { opacity: 0.88; }

    /* ── Cart Item Card ── */
    .sb-cart-card {
      background: white;
      border: 1.5px solid #d1fae5;
      border-radius: 14px;
      padding: 12px 14px;
      box-shadow: 0 4px 12px rgba(22,163,74,0.08);
      font-size: 13px;
    }
    .sb-cart-header {
      font-weight: 700; font-size: 14px; color: #16a34a;
      margin-bottom: 8px; display: flex; align-items: center; gap: 6px;
    }
    .sb-cart-row { border-bottom: 1px solid #f0fdf4; padding: 6px 0; display:flex; justify-content:space-between; align-items:center; }
    .sb-cart-row:last-of-type { border-bottom: none; }
    .sb-cart-name { font-weight: 600; color: #1e293b; }
    .sb-cart-meta { color: #64748b; font-size: 12px; }
    .sb-cart-total {
      background: linear-gradient(135deg,#667eea,#764ba2);
      color: white; border-radius: 8px; padding: 8px 12px;
      font-weight: 700; text-align: right; margin-top: 8px; font-size: 14px;
    }

    #shopbot-quick {
      padding: 8px 12px;
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      border-top: 1px solid #f0f0f0;
      background: #fafbff;
      flex-shrink: 0;
    }
    .sb-quick-btn {
      padding: 5px 11px;
      border: 1.5px solid #c7d2fe;
      background: white;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      color: #667eea;
      cursor: pointer;
      transition: all 0.2s;
      white-space: nowrap;
    }
    .sb-quick-btn:hover {
      background: #667eea; color: white; border-color: #667eea;
    }

    #shopbot-input-row {
      display: flex;
      gap: 8px;
      padding: 12px 14px;
      border-top: 1px solid #f0f0f0;
      background: white;
      flex-shrink: 0;
    }
    #shopbot-input {
      flex: 1;
      padding: 10px 14px;
      border: 2px solid #e6e9ff;
      border-radius: 12px;
      font-size: 13.5px;
      outline: none;
      transition: border-color 0.2s;
      font-family: inherit;
    }
    #shopbot-input:focus { border-color: #667eea; }
    #shopbot-send {
      width: 40px; height: 40px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-size: 18px;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: transform 0.2s, box-shadow 0.2s;
      flex-shrink:0;
    }
    #shopbot-send:hover { transform: scale(1.08); box-shadow: 0 4px 14px rgba(102,126,234,0.5); }

    /* ── External Search Card ── */
    .sb-ext-card {
      background: white;
      border: 1.5px solid #fde68a;
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 4px 16px rgba(245,158,11,0.1);
      font-size: 13px;
    }
    .sb-ext-header {
      background: linear-gradient(135deg,#f59e0b,#d97706);
      color: white;
      padding: 10px 14px;
      font-weight: 700;
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sb-ext-img {
      width: 100%;
      max-height: 110px;
      object-fit: cover;
    }
    .sb-ext-body { padding: 10px 14px; display:flex; flex-direction:column; gap:6px; }
    .sb-ext-title { font-weight: 700; font-size: 14px; color: #1e293b; }
    .sb-ext-desc  { color: #475569; line-height: 1.5; }
    .sb-ext-note  { font-size: 11px; color: #92400e; background:#fffbeb; border:1px solid #fde68a; border-radius:6px; padding:4px 8px; }
    .sb-ext-wiki  { color:#667eea; font-size:12px; font-weight:600; }

    @media (max-width: 480px) {
      #shopbot-panel { width: calc(100vw - 20px); right: 10px; bottom: 80px; }
      #shopbot-fab { bottom: 16px; right: 16px; }
    }
  `;

  // ─── Inject Styles ────────────────────────────────────────────────────────────
  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  document.head.appendChild(styleEl);

  // ─── Inject HTML ──────────────────────────────────────────────────────────────
  const html = `
    <button id="shopbot-fab" title="Chat with ShopBot">💬</button>

    <div id="shopbot-panel">
      <div id="shopbot-header">
        <div id="shopbot-avatar">🛍️</div>
        <div>
          <div id="shopbot-title">ShopBot</div>
          <div id="shopbot-subtitle">Your Shopping Assistant</div>
        </div>
        <div id="shopbot-online"></div>
        <button id="shopbot-close">✕</button>
      </div>

      <div id="shopbot-messages"></div>

      <div id="shopbot-quick">
        <button class="sb-quick-btn" data-q="Show Electronics">📱 Electronics</button>
        <button class="sb-quick-btn" data-q="Show Fashion">👗 Fashion</button>
        <button class="sb-quick-btn" data-q="My cart">🛒 My Cart</button>
        <button class="sb-quick-btn" data-q="Cheapest products">💰 Cheapest</button>
        <button class="sb-quick-btn" data-q="Shipping info">🚚 Shipping</button>
        <button class="sb-quick-btn" data-q="Return policy">↩️ Returns</button>
        <button class="sb-quick-btn" id="sb-search-hint">🔍 Search Item</button>
      </div>

      <div id="shopbot-input-row">
        <input id="shopbot-input" type="text" placeholder="Search items or ask anything…" autocomplete="off" />
        <button id="shopbot-send">➤</button>
      </div>
    </div>
  `;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;
  document.body.appendChild(wrapper);

  // ─── Elements ──────────────────────────────────────────────────────────────────
  const fab = document.getElementById('shopbot-fab');
  const panel = document.getElementById('shopbot-panel');
  const closeBtn = document.getElementById('shopbot-close');
  const messagesEl = document.getElementById('shopbot-messages');
  const input = document.getElementById('shopbot-input');
  const sendBtn = document.getElementById('shopbot-send');

  // ─── Toggle ───────────────────────────────────────────────────────────────────
  let isOpen = false;
  fab.addEventListener('click', () => {
    isOpen = !isOpen;
    panel.classList.toggle('open', isOpen);
    if (isOpen && messagesEl.children.length === 0) greet();
  });
  closeBtn.addEventListener('click', () => { isOpen = false; panel.classList.remove('open'); });

  // ─── Quick Buttons ─────────────────────────────────────────────────────────────
  document.querySelectorAll('.sb-quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.id === 'sb-search-hint') {
        botReply(`🔍 <b>Item Search</b><br><br>Type any product name to see its full details or check if it's in your cart!<br><br>Examples:<br>• "laptop"<br>• "search yoga mat"<br>• "is hoodie in my cart?"<br>• "find perfume"`);
        input.focus();
      } else {
        handleMessage(btn.dataset.q);
      }
    });
  });

  // ─── Send ─────────────────────────────────────────────────────────────────────
  sendBtn.addEventListener('click', () => send());
  input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
  function send() {
    const msg = input.value.trim();
    if (!msg) return;
    input.value = '';
    handleMessage(msg);
  }

  // ─── Messaging ────────────────────────────────────────────────────────────────
  function addMsg(text, from, isCard = false) {
    const msg = document.createElement('div');
    msg.className = `sb-msg ${from}`;
    const icon = from === 'bot' ? '🛍️' : '👤';
    if (isCard) {
      // Card messages: icon + raw HTML card (no bubble wrapper)
      msg.innerHTML = `<div class="sb-icon">${icon}</div><div style="flex:1">${text}</div>`;
    } else {
      msg.innerHTML = `<div class="sb-icon">${icon}</div><div class="sb-bubble">${text}</div>`;
    }
    messagesEl.appendChild(msg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTyping() {
    const t = document.createElement('div');
    t.className = 'sb-msg bot'; t.id = 'shopbot-typing';
    t.innerHTML = `<div class="sb-icon">🛍️</div><div class="sb-bubble"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`;
    messagesEl.appendChild(t);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }
  function hideTyping() { const t = document.getElementById('shopbot-typing'); if (t) t.remove(); }

  function botReply(text, delay = 800, isCard = false) {
    showTyping();
    setTimeout(() => { hideTyping(); addMsg(text, 'bot', isCard); }, delay);
  }

  function greet() {
    botReply(`👋 Hi there! I'm <b>ShopBot</b>, your personal shopping assistant at <b>ShopEasy</b>!<br><br>I can help you:<br>• 🔍 Search products & get full details<br>• 🛒 Check what's in your cart<br>• 🚚 Shipping & delivery info<br>• ↩️ Returns & refunds<br><br>What can I help you with today?`);
  }

  // ─── Star Rating Helper ────────────────────────────────────────────────────────
  function stars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty) + ` <span style="color:#64748b;font-size:11px">(${rating})</span>`;
  }

  // ─── Product Detail Card ───────────────────────────────────────────────────────
  function renderProductCard(p) {
    const badgeHtml = p.badge
      ? `<span class="sb-badge-${p.badge.toLowerCase()}">${p.badge === 'Hot' ? '🔥 Hot' : '🏷️ Sale'}</span>`
      : '';
    const stockHtml = p.stock
      ? `<span class="sb-stock-yes">✅ In Stock</span>`
      : `<span class="sb-stock-no">❌ Out of Stock</span>`;
    return `
      <div class="sb-product-card">
        <div class="sb-card-header">
          <span class="sb-card-emoji">${p.emoji}</span>
          <div>
            <div class="sb-card-name">${p.name}</div>
            <div class="sb-card-cat">${p.category}</div>
          </div>
        </div>
        <div class="sb-card-body">
          <div class="sb-card-price">₹${p.price.toLocaleString('en-IN')}</div>
          <div class="sb-card-stars">${stars(p.rating)}</div>
          <div class="sb-card-desc">${p.description}</div>
          <div class="sb-card-row">${stockHtml}${badgeHtml}</div>
          <a class="sb-card-link" href="Home.html">🛒 Shop on Home Page</a>
        </div>
      </div>`;
  }

  // ─── Cart Search Card ──────────────────────────────────────────────────────────
  function renderCartCard(cartItems) {
    if (!cartItems.length) {
      return `<div class="sb-cart-card">
        <div class="sb-cart-header">🛒 Your Cart</div>
        <div style="color:#64748b;font-size:13px;">Your cart is currently empty.<br><br><a href="Home.html" style="color:#667eea">👉 Shop Now</a></div>
      </div>`;
    }
    let total = 0;
    const rows = cartItems.map(it => {
      const qty = it.qty || 1;
      const subtotal = it.price * qty;
      total += subtotal;
      return `<div class="sb-cart-row">
        <div>
          <div class="sb-cart-name">${it.name || 'Item'}</div>
          <div class="sb-cart-meta">₹${it.price?.toLocaleString('en-IN') || 0} × ${qty}</div>
        </div>
        <div style="font-weight:700;color:#1e293b;">₹${subtotal.toLocaleString('en-IN')}</div>
      </div>`;
    }).join('');
    return `<div class="sb-cart-card">
      <div class="sb-cart-header">🛒 Your Cart (${cartItems.length} item${cartItems.length > 1 ? 's' : ''})</div>
      ${rows}
      <div class="sb-cart-total">Total: ₹${total.toLocaleString('en-IN')}</div>
      <a href="Cart.html" style="display:block;text-align:center;margin-top:8px;color:#667eea;font-size:13px;font-weight:600;">👉 Go to Cart Page</a>
    </div>`;
  }

  // ─── Cart Item Search Card ─────────────────────────────────────────────────────
  // Shows whether a searched item exists in cart, with its qty & price
  function renderCartItemResult(cartItem, productInfo) {
    const qty = cartItem.qty || 1;
    const subtotal = cartItem.price * qty;
    const emoji = productInfo ? productInfo.emoji : '📦';
    return `<div class="sb-cart-card">
      <div class="sb-cart-header">✅ Found in Your Cart</div>
      <div class="sb-cart-row">
        <div>
          <div class="sb-cart-name">${emoji} ${cartItem.name}</div>
          <div class="sb-cart-meta">Unit Price: ₹${cartItem.price?.toLocaleString('en-IN')}</div>
        </div>
        <div style="font-weight:700;color:#16a34a;font-size:15px;">×${qty}</div>
      </div>
      <div class="sb-cart-total">Subtotal: ₹${subtotal.toLocaleString('en-IN')}</div>
      <a href="Cart.html" style="display:block;text-align:center;margin-top:8px;color:#667eea;font-size:13px;font-weight:600;">👉 View Cart</a>
    </div>`;
  }

  // ─── Score Products by Query ────────────────────────────────────────────────────
  function scoreProduct(p, q) {
    const pn = p.name.toLowerCase();
    if (pn === q) return 3;
    if (pn.includes(q) || q.includes(pn)) return 2;
    const words = q.split(' ').filter(w => w.length > 2);
    if (!words.length) return 0;
    const hits = words.filter(w => pn.includes(w)).length;
    return hits > 0 ? hits / words.length : 0;
  }

  // ─── Response Engine ──────────────────────────────────────────────────────────
  function handleMessage(msg) {
    addMsg(msg, 'user');
    const lower = msg.toLowerCase();

    // Strip search-intent prefix to get the actual query
    const searchIntentRe = /^(search\s+(for\s+)?|find\s+|look\s+for\s+|tell\s+me\s+about\s+|details\s+of\s+|detail\s+of\s+|info\s+(on|about)\s+|show\s+me\s+|about\s+|what\s+is\s+(a\s+|the\s+)?|what\s+are\s+)/i;
    const cleanedQuery = lower.replace(searchIntentRe, '').replace(/\?$/, '').trim();

    // ── Greeting ──────────────────────────────────────────────────────────────
    if (/^(hi|hello|hey|hii|howdy|namaste|sup|yo)\b/.test(lower)) {
      return botReply(`👋 Hello! Welcome to <b>ShopEasy</b>! 😊<br>How can I assist you today?`);
    }

    // ── Thanks ────────────────────────────────────────────────────────────────
    if (/thank|thanks|ty|thx/.test(lower)) {
      return botReply(`🙏 You're welcome! Happy shopping at ShopEasy! 🛍️`);
    }

    // ── Goodbye ───────────────────────────────────────────────────────────────
    if (/bye|goodbye|cya|see you/.test(lower)) {
      return botReply(`👋 Goodbye! Have a great day and happy shopping! 🛍️✨`);
    }

    // ── Promo / Discount ──────────────────────────────────────────────────────
    if (/promo|discount|offer|coupon|code|deal/.test(lower)) {
      return botReply(`🎉 <b>Current Offers:</b><br><br>• Use code <b>WELCOME20</b> for 20% off on your first purchase!<br>• <b>Sale</b> items are marked with a badge on the home page.<br>• <b>Hot</b> deals are highlighted with 🔥`);
    }

    // ── Shipping ──────────────────────────────────────────────────────────────
    if (/ship|deliver|delivery|dispatch/.test(lower)) {
      return botReply(`🚚 <b>Shipping Info:</b><br><br>• Free delivery on orders above ₹999<br>• Standard delivery: 3–5 business days<br>• Express delivery: 1–2 business days (extra charges)<br>• Delivered across all major cities in India 🇮🇳`);
    }

    // ── Return / Refund ───────────────────────────────────────────────────────
    if (/return|refund|replace|exchange|cancel/.test(lower)) {
      return botReply(`↩️ <b>Return & Refund Policy:</b><br><br>• 7-day easy return policy<br>• Items must be unused & in original packaging<br>• Refunds processed within 3–5 business days<br>• Contact us at the <a href="contactus.html" style="color:#667eea">Contact Page</a> for returns`);
    }

    // ── Payment ───────────────────────────────────────────────────────────────
    if (/pay|payment|upi|card|cod|cash/.test(lower)) {
      return botReply(`💳 <b>Payment Options:</b><br><br>• UPI (GPay, PhonePe, Paytm)<br>• Credit / Debit Cards<br>• Net Banking<br>• Cash on Delivery (COD) available!`);
    }

    // ── Show full cart ─────────────────────────────────────────────────────────
    if (/^(my cart|view cart|show cart|what('s| is) in my cart|cart items|cart list)$/.test(lower.trim())) {
      const cart = getCart();
      showTyping();
      setTimeout(() => { hideTyping(); addMsg(renderCartCard(cart), 'bot', true); }, 800);
      return;
    }

    // ── Cart item search ───────────────────────────────────────────────────────
    // Detect queries like: "is laptop in my cart?" / "search cart for yoga mat" / "do I have hoodie in cart"
    const cartSearchRe = /(?:is\s+(.+?)\s+in\s+(my\s+)?cart|(?:search|find|look\s+for)\s+(.+?)\s+in\s+(my\s+)?cart|do\s+i\s+have\s+(.+?)\s+in\s+(my\s+)?cart|cart\s+(.+)|(.+?)\s+cart)/i;
    const cartSearchMatch = msg.match(cartSearchRe);

    if (/in\s+(my\s+)?cart|cart\s+search|search\s+cart|cart\s+item/.test(lower) || cartSearchMatch) {
      // Extract the item name from various patterns
      let searchTerm = '';
      if (cartSearchMatch) {
        searchTerm = (cartSearchMatch[1] || cartSearchMatch[3] || cartSearchMatch[5] || cartSearchMatch[7] || cartSearchMatch[8] || '').toLowerCase().trim();
      }
      // Clean up trailing/leading filler words
      searchTerm = searchTerm.replace(/^(the|a|an|my|some)\s+/i, '').replace(/\?$/, '').trim();

      if (!searchTerm || searchTerm === 'cart') {
        // Just show full cart
        const cart = getCart();
        showTyping();
        setTimeout(() => { hideTyping(); addMsg(renderCartCard(cart), 'bot', true); }, 800);
        return;
      }

      const cart = getCart();
      if (!cart.length) {
        return botReply(`🛒 Your cart is currently <b>empty</b>.<br><br><a href="Home.html" style="color:#667eea">👉 Shop Now</a>`);
      }

      // Try to match the search term against cart item names
      const cartMatch = cart.find(it => {
        const n = (it.name || '').toLowerCase();
        return n.includes(searchTerm) || searchTerm.includes(n) ||
          searchTerm.split(' ').some(w => w.length > 2 && n.includes(w));
      });

      if (cartMatch) {
        const productInfo = products.find(p => p.name.toLowerCase() === (cartMatch.name || '').toLowerCase());
        showTyping();
        setTimeout(() => { hideTyping(); addMsg(renderCartItemResult(cartMatch, productInfo), 'bot', true); }, 800);
      } else {
        botReply(`❌ <b>${searchTerm || 'That item'}</b> is <b>not found</b> in your cart.<br><br>Would you like to find it in our store? Try:<br>"search ${searchTerm || 'product name'}" 🔍`);
      }
      return;
    }

    // ── Generic cart mention ───────────────────────────────────────────────────
    if (/\bcart\b|\bbasket\b|\bbag\b/.test(lower)) {
      const cart = getCart();
      if (cart.length > 0) {
        showTyping();
        setTimeout(() => { hideTyping(); addMsg(renderCartCard(cart), 'bot', true); }, 800);
      } else {
        botReply(`🛒 Your cart is currently <b>empty</b>.<br><br>• Click <b>"Add Cart"</b> on any product to add items<br>• Use <b>"Buy Now"</b> to order directly<br><br><a href="Home.html" style="color:#667eea">👉 Browse Products</a>`);
      }
      return;
    }

    // ── Order / History ───────────────────────────────────────────────────────
    if (/order|history|past order|my order|track/.test(lower)) {
      return botReply(`📦 <b>Order Info:</b><br><br>• View past orders: <a href="History.html" style="color:#667eea">Order History</a><br>• After placing an order, you'll receive a confirmation<br>• For issues, contact us via the <a href="contactus.html" style="color:#667eea">Contact page</a>`);
    }

    // ── Contact / Support ─────────────────────────────────────────────────────
    if (/contact|support|help|email|phone/.test(lower)) {
      return botReply(`📞 <b>Contact & Support:</b><br><br>Visit our <a href="contactus.html" style="color:#667eea">Contact Us</a> page to:<br>• Send us a message<br>• Report an issue<br>• Get help with your order<br><br>We typically respond within 24 hours! ⏱️`);
    }

    // ── Cheapest / Budget ─────────────────────────────────────────────────────
    if (/cheap|budget|lowest|affordable|under (\d+)|less than/.test(lower)) {
      const match = lower.match(/under (\d+)|less than (\d+)/);
      let list;
      if (match) {
        const limit = parseInt(match[1] || match[2]);
        list = products.filter(p => p.price <= limit).sort((a, b) => a.price - b.price).slice(0, 5);
        if (!list.length) return botReply(`😕 No products found under ₹${limit}. Try a higher budget!`);
        const items = list.map(p => `• ${p.emoji} <b>${p.name}</b> — ₹${p.price} <span style="color:#6b7280;font-size:12px">(${p.category})</span>`).join('<br>');
        return botReply(`💰 <b>Products under ₹${limit}:</b><br><br>${items}`);
      } else {
        list = [...products].sort((a, b) => a.price - b.price).slice(0, 5);
        const items = list.map(p => `• ${p.emoji} <b>${p.name}</b> — ₹${p.price} <span style="color:#6b7280;font-size:12px">(${p.category})</span>`).join('<br>');
        return botReply(`💰 <b>Most Affordable Products:</b><br><br>${items}<br><br>Looking for something specific? Just ask!`);
      }
    }

    // ── Most expensive / premium ──────────────────────────────────────────────
    if (/expensive|premium|best|top|high end|luxury/.test(lower)) {
      const list = [...products].sort((a, b) => b.price - a.price).slice(0, 5);
      const items = list.map(p => `• ${p.emoji} <b>${p.name}</b> — ₹${p.price} <span style="color:#6b7280;font-size:12px">(${p.category})</span>`).join('<br>');
      return botReply(`⭐ <b>Premium Products:</b><br><br>${items}`);
    }

    // ── Category search ────────────────────────────────────────────────────────
    const catMatch = categories.find(c => lower.includes(c.toLowerCase()));
    if (catMatch) {
      const list = products.filter(p => p.category === catMatch).slice(0, 6);
      const items = list.map(p => `• ${p.emoji} <b>${p.name}</b> — ₹${p.price}`).join('<br>');
      return botReply(`🛍️ <b>${catMatch} Products:</b><br><br>${items}<br><br><a href="Home.html" style="color:#667eea">👉 Shop Now on Home Page</a>`);
    }

    // ── Categories list ────────────────────────────────────────────────────────
    if (/categor|what do you sell|what products|what sell/.test(lower)) {
      const cats = categories.map(c => `• ${c}`).join('<br>');
      return botReply(`🏪 <b>We sell in these categories:</b><br><br>${cats}<br><br>Ask me about any category for product listings!`);
    }

    // ── Price enquiry (no product name given) ─────────────────────────────────
    if (/^(price|cost|how much)\??$/.test(lower.trim())) {
      return botReply(`💰 <b>Price Enquiry:</b><br><br>Please tell me the <b>product name</b>, e.g.:<br>"How much is the Laptop?"<br>"Price of Yoga Mat"<br><br>Or browse all products on the <a href="Home.html" style="color:#667eea">Home Page</a>`);
    }

    // ── Count ─────────────────────────────────────────────────────────────────
    if (/how many|count|total product/.test(lower)) {
      return botReply(`📊 We currently have <b>${products.length}+ products</b> across <b>${categories.length} categories</b>!<br><br>Browse them all on the <a href="Home.html" style="color:#667eea">Home Page</a> 🛍️`);
    }

    // ── Login / Register ──────────────────────────────────────────────────────
    if (/login|sign in|account|register|sign up|signup/.test(lower)) {
      return botReply(`🔐 <b>Account Access:</b><br><br>• <a href="Login.html" style="color:#667eea">👉 Login to your account</a><br>• <a href="Register.html" style="color:#667eea">📝 Create a new account</a>`);
    }

    // ── Product search (smart, fuzzy) ─────────────────────────────────────────
    // Works for: "laptop", "search yoga mat", "tell me about hoodie", "price of keyboard"
    const queryToUse = cleanedQuery || lower;
    const scored = products
      .map(p => ({ p, s: Math.max(scoreProduct(p, queryToUse), scoreProduct(p, lower)) }))
      .filter(x => x.s > 0)
      .sort((a, b) => b.s - a.s);

    if (scored.length === 1) {
      // Single best match → rich detail card
      showTyping();
      setTimeout(() => { hideTyping(); addMsg(renderProductCard(scored[0].p), 'bot', true); }, 800);
      return;
    } else if (scored.length > 1) {
      // Multiple matches → compact list, invite user to narrow down
      const items = scored.slice(0, 5).map(x =>
        `• ${x.p.emoji} <b>${x.p.name}</b> — ₹${x.p.price} <span style="color:#6b7280;font-size:12px">(${x.p.category})</span>`
      ).join('<br>');
      return botReply(`🔍 <b>Found ${scored.length} result(s) for "${queryToUse}":</b><br><br>${items}<br><br>Type the exact product name for full details, or <a href="Home.html" style="color:#667eea">👉 browse on Home Page</a>`);
    }

    // ── External Search Fallback (Google / Amazon / Flipkart links) ───────────
    // When the item is not in our catalog, show live shopping search links
    if (queryToUse.length > 1) {
      externalSearch(queryToUse);
      return;
    }

    // ── Last-resort fallback ──────────────────────────────────────────────────
    botReply(`🤔 I'm not sure about that. Try:<br><br>• Type a product name like <b>"laptop"</b> or <b>"yoga mat"</b><br>• Say <b>"my cart"</b> to see your cart items<br><br>Visit our <a href="contactus.html" style="color:#667eea">Contact page</a> for more help!`);
  }

  // ─── External Search — Google / Amazon.in / Flipkart links ──────────────────
  // When item not found in catalog, show live search links on popular sites
  function externalSearch(query) {
    showTyping();
    setTimeout(() => {
      hideTyping();
      addMsg(renderExtCard(query), 'bot', true);
    }, 700);
  }

  // ─── External Result Card ──────────────────────────────────────────────────────
  function renderExtCard(query) {
    const q = encodeURIComponent(query);
    const cap = query.charAt(0).toUpperCase() + query.slice(1);

    const links = [
      {
        logo: '🔍',
        name: 'Google Shopping',
        color: '#4285f4',
        bg: '#eef3ff',
        href: `https://www.google.com/search?tbm=shop&q=${q}+buy+online`
      },
      {
        logo: '📦',
        name: 'Amazon.in',
        color: '#ff9900',
        bg: '#fff8ee',
        href: `https://www.amazon.in/s?k=${q}`
      },
      {
        logo: '🛍️',
        name: 'Flipkart',
        color: '#2874f0',
        bg: '#eef4ff',
        href: `https://www.flipkart.com/search?q=${q}`
      },
      {
        logo: '🛒',
        name: 'Meesho',
        color: '#f43397',
        bg: '#fff0f7',
        href: `https://www.meesho.com/search?q=${q}`
      }
    ];

    const linkRows = links.map(l => `
      <a href="${l.href}" target="_blank" rel="noopener"
         style="display:flex;align-items:center;gap:8px;padding:8px 10px;
                background:${l.bg};border-radius:8px;text-decoration:none;
                border:1px solid ${l.color}22;transition:opacity 0.2s;"
         onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">
        <span style="font-size:16px">${l.logo}</span>
        <span style="font-weight:600;font-size:13px;color:${l.color}">${l.name}</span>
        <span style="margin-left:auto;font-size:11px;color:#9ca3af">↗ Search</span>
      </a>`).join('');

    return `
      <div class="sb-ext-card">
        <div class="sb-ext-header">🌐 Web Search Results for "${cap}"</div>
        <div class="sb-ext-body">
          <div class="sb-ext-desc">"<b>${cap}</b>" isn't in our store yet. Find it online:</div>
          <div style="display:flex;flex-direction:column;gap:6px;">${linkRows}</div>
          <div class="sb-ext-note">⚠️ Not available on ShopEasy. Above links open external shopping sites.</div>
          <a href="Home.html" style="display:block;text-align:center;background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:7px;border-radius:8px;font-weight:600;font-size:13px;text-decoration:none;">🛒 Browse ShopEasy Catalog</a>
        </div>
      </div>`;
  }

})();
