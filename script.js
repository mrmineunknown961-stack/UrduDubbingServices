document.addEventListener('DOMContentLoaded', async () => {
    
    let contentData;
    try {
        const response = await fetch('./data/content.json');
        contentData = await response.json();
    } catch (error) {
        console.error("Content loading failed:", error);
        return;
    }

    lucide.createIcons();

    const mapContent = () => {
        document.getElementById('site-title').innerText = contentData.settings.site_title;
        document.getElementById('hero-badge').innerText = contentData.hero.badge;
        
        const heading = document.getElementById('hero-heading');
        const highlighted = contentData.hero.highlight_text;
        

        heading.innerHTML = contentData.hero.heading.replace(
            highlighted, 
            `<span class="text-[#D4AF37] font-semibold italic">${highlighted}</span>`
        );
        
        document.getElementById('hero-desc').innerText = contentData.hero.description;
        document.getElementById('hero-cta-1').childNodes[0].textContent = contentData.hero.cta_primary;
        document.getElementById('hero-cta-2').innerText = contentData.hero.cta_secondary;

        const servicesGrid = document.getElementById('services-grid');
        contentData.services.forEach((service) => {
            const card = document.createElement('div');
            card.className = 'service-card bg-white p-12 rounded-[2rem] border border-black/[0.03] flex flex-col items-start gap-8';
            card.innerHTML = `
                <div class="icon-wrapper w-14 h-14 bg-[#FAFAFA] rounded-full flex items-center justify-center text-[#D4AF37]">
                    <i data-lucide="${service.icon}" class="w-6 h-6"></i>
                </div>
                <div>
                    <h4 class="text-2xl font-light mb-3 tracking-tight">${service.title}</h4>
                    <p class="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] mb-5">${service.tagline}</p>
                    <p class="text-[#1A1A1A]/50 leading-relaxed mb-8 font-light">${service.description}</p>
                    <div class="text-[9px] uppercase tracking-[0.1em] text-[#1A1A1A]/30 border-t border-black/[0.03] pt-6">
                        <span class="text-[#D4AF37] font-bold">Ideal For:</span> ${service.idealFor}
                    </div>
                </div>
            `;
            servicesGrid.appendChild(card);
        });

        const protocolNav = document.getElementById('protocol-nav');
        const protocolContent = document.getElementById('protocol-content');

        contentData.protocol.forEach((step, index) => {
            const navItem = document.createElement('div');
            navItem.className = 'flex items-center gap-6 cursor-pointer group py-2';
            navItem.innerHTML = `
                <div class="protocol-dot ${index === 0 ? 'active' : ''}" data-index="${index}"></div>
                <span class="text-[11px] font-bold uppercase tracking-[0.2em] ${index === 0 ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/20'} group-hover:text-[#D4AF37] transition-colors">${step.shortTitle}</span>
            `;
            navItem.onclick = () => switchProtocolStep(index);
            protocolNav.appendChild(navItem);

            const contentItem = document.createElement('div');
            contentItem.id = `protocol-step-${index}`;
            contentItem.className = `protocol-step ${index === 0 ? 'block' : 'hidden'} animate-fade-in`;
            contentItem.innerHTML = `
                <div class="flex flex-col md:flex-row items-start gap-10">
                    <div class="text-7xl font-bold text-black/[0.03] tabular-nums leading-none">0${index + 1}</div>
                    <div class="flex-1">
                        <h4 class="text-3xl font-light mb-6 tracking-tight">${step.title}</h4>
                        <p class="text-xl text-[#1A1A1A]/60 leading-relaxed mb-10 font-light">${step.description}</p>
                        <div class="p-8 bg-[#FAFAFA] border-l border-[#D4AF37] rounded-r-2xl">
                            <p class="text-[#1A1A1A]/70 font-medium italic leading-relaxed text-lg">"${step.insight}"</p>
                        </div>
                    </div>
                </div>
            `;
            protocolContent.appendChild(contentItem);
        });

        lucide.createIcons();
    };

    function switchProtocolStep(index) {
        document.querySelectorAll('.protocol-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
            const textSpan = dot.nextElementSibling;
            textSpan.classList.toggle('text-[#1A1A1A]', i === index);
            textSpan.classList.toggle('text-[#1A1A1A]/20', i !== index);
        });
        document.querySelectorAll('.protocol-step').forEach((step, i) => {
            step.classList.toggle('hidden', i !== index);
        });
    }

    gsap.registerPlugin(ScrollTrigger);

    const initAnimations = () => {
        gsap.from(".service-card", {
            scrollTrigger: { trigger: "#services-grid", start: "top 85%" },
            y: 50, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power3.out"
        });

        gsap.from("#order-form", {
            scrollTrigger: { trigger: "#order-portal", start: "top 75%" },
            y: 40, opacity: 0, duration: 1.2, ease: "power2.out"
        });
    };

    document.getElementById('order-form').onsubmit = (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const btnText = btn.querySelector('span');
        const originalText = btnText.innerHTML;
        
        btn.disabled = true;
        btnText.innerText = 'PROCESSING...';
        
        setTimeout(() => {
            btnText.innerText = 'REQUEST SUBMITTED SUCCESSFULLY';
            btn.classList.add('bg-[#10b981]'); // Soft green for success
            btn.classList.remove('bg-[#1A1A1A]');
            e.target.reset();
            setTimeout(() => {
                btnText.innerHTML = originalText;
                btn.disabled = false;
                btn.classList.remove('bg-[#10b981]');
                btn.classList.add('bg-[#1A1A1A]');
            }, 4000);
        }, 1200);
    };

    mapContent();
    initAnimations();
});
