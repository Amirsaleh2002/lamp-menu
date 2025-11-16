const container = document.querySelector('.container');
const buttons = container.querySelectorAll('button');

buttons.forEach(btn => {
      btn.addEventListener('click', () => {
            // حذف افکت قبلی
            buttons.forEach(b => {
                  b.style.position = '';
                  b.style.zIndex = '';
                  const existingTopLight = b.querySelector('.top-light');
                  if (existingTopLight) b.removeChild(existingTopLight);
                  const existingLight = b.querySelector('.light');
                  if (existingLight) b.removeChild(existingLight);
                  const svg = b.querySelector('svg');
                  svg.setAttribute('fill', '#000');
            });

            // اعمال افکت روی دکمه کلیک شده
            btn.style.position = 'relative';
            btn.style.zIndex = '10';
            const svg = btn.querySelector('svg');
            svg.setAttribute('fill', '#ebebeb');

            // ایجاد اِلِمانی شبیه مهتابی
            const topLight = document.createElement('div');
            topLight.className = 'top-light';
            Object.assign(topLight.style, {
                  position: 'absolute',
                  top: '-10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '50px',
                  height: '6px',
                  background: 'linear-gradient(to bottom, rgba(255,255,255,0.8), rgba(255,255,255,0.1))',
                  borderRadius: '3px',
                  opacity: '0',
                  transition: 'all 0.3s ease'
            });

            const light = document.createElement('div');
            light.className = 'light';
            Object.assign(light.style, {
                  position: 'absolute',
                  top: '6px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '70px',
                  height: '52px',
                  background: 'white',
                  opacity: '0',
                  transition: 'all 0.3s ease',
                  clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'
            });

            btn.appendChild(topLight);
            btn.appendChild(light);

            // انیمیشن ظاهر شدن مهتابی و نور
            requestAnimationFrame(() => {
                  topLight.style.opacity = '1';
                  topLight.style.top = '0px';
                  light.style.opacity = '0.2';
            });
      });
});

// اجرای افکت روی دکمه خانه هنگام لود صفحه
window.addEventListener('DOMContentLoaded', () => {
      const homeBtn = document.querySelector('.home-btn');
      if (homeBtn) homeBtn.click();
});
