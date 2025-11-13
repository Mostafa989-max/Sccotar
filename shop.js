// ===== بيانات المنتجات =====
const products = [
    { id: 0, name: "Glide G2S Electric Scooter", price: 50000 },
    { id: 1, name: "EEC 6000w بطارية ليثيوم 100 كيلومتر / الساعة سكوتر كهربائي", price: 75000 },
    { id: 2, name: "JIEDA ADAMS 200CC", price: 60000 },
    { id: 3, name: "بيتش كار cf moto 1000cc", price: 750000 },
    { id: 4, name: "دباب الريس الكهربائي 72 فولت", price: 600000 },
    { id: 5, name: "Glide G2S Electric Scooter", price: 550000 },
    { id: 6, name: "GW150T-T7", price: 520000 },
    { id: 7, name: "Cp900", price: 50000 }
  ];
  
  // ===== عربة التسوق =====
  let cart = [];
  
  // ===== وظيفة Buy Now =====
  function buyNow(productId) {
      const product = products.find(p => p.id === productId);
      if (product) {
          cart.push(product);
          alert(تم إضافة المنتج "${product.name}" إلى السلة.\nالسعر: ${product.price} ج);
          updateCartDisplay();
      }
  }
  
  // ===== تحديث عرض Cart =====
  function updateCartDisplay() {
      // إنشاء Div Cart إذا لم يكن موجود
      let cartDiv = document.querySelector('.cart-summary');
      if (!cartDiv) {
          cartDiv = document.createElement('div');
          cartDiv.classList.add('cart-summary');
          cartDiv.style.position = 'fixed';
          cartDiv.style.bottom = '20px';
          cartDiv.style.left = '20px';
          cartDiv.style.background = '#fff';
          cartDiv.style.border = '2px solid #00b894';
          cartDiv.style.padding = '16px';
          cartDiv.style.borderRadius = '12px';
          cartDiv.style.boxShadow = '0 6px 18px rgba(0,0,0,0.2)';
          cartDiv.style.zIndex = '1000';
          document.body.appendChild(cartDiv);
      }
  
      // محتوى Cart
      let total = 0;
      let html = '<h4>سلة التسوق</h4><ul style="padding-left:0; list-style:none;">';
      cart.forEach(item => {
          html += <li>${item.name} - ${item.price} ج</li>;
          total += item.price;
      });
      html += </ul><strong>الإجمالي: ${total} ج</strong>;
      cartDiv.innerHTML = html;
  }
  
  
  document.addEventListener('DOMContentLoaded', () => {
      const buyButtons = document.querySelectorAll('.buy-now');
      buyButtons.forEach((btn, index) => {
          btn.addEventListener('click', () => {
              console.log(تم الضغط على Buy Now للمنتج رقم ${index});
          });
      });
  });