document.addEventListener("DOMContentLoaded", () => {
    
    const modalCreate = document.getElementById('modalCreateTenant');
    const modalDelete = document.getElementById('modalDeleteTenant');
    const modalEdit = document.getElementById('modalEditMeter');
    const modalView = document.getElementById('modalViewMeter');

    const closeAll = () => {
        if(modalCreate) modalCreate.style.display = 'none';
        if(modalDelete) modalDelete.style.display = 'none';
        if(modalEdit) modalEdit.style.display = 'none';
        if(modalView) modalView.style.display = 'none';
    };

    const groups = document.querySelectorAll('.menu-group');
    groups.forEach(group => {
        const menu = group.querySelector('.menu-item');
        if (menu) {
            menu.addEventListener('click', (e) => {
                if (menu.getAttribute('href') === "#") {
                    e.preventDefault();
                    groups.forEach(g => { if (g !== group) g.classList.remove('active'); });
                    group.classList.toggle('active');
                }
            });
        }
    });

    const btnCreate = document.getElementById('btnCreate');
    if(btnCreate) btnCreate.onclick = () => { modalCreate.style.display = 'flex'; };

    document.querySelectorAll('.light-brown-btn').forEach(btn => {
        btn.onclick = () => { modalEdit.style.display = 'flex'; };
    });

    document.querySelectorAll('.view-green-btn').forEach(btn => {
        btn.onclick = () => { modalView.style.display = 'flex'; };
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.onclick = () => { modalDelete.style.display = 'flex'; };
    });

    document.querySelectorAll('.close-modal, .btn-no').forEach(btn => {
        btn.onclick = closeAll;
    });

    window.onclick = (e) => {
        if (e.target.classList.contains('modal-overlay')) closeAll();
    };

    handleDropdown('tariffDropdown');
    
    handleDropdown('tariffDropdownEdit');

    function handleDropdown(id) {
        const dropdown = document.getElementById(id);
        if (dropdown) {
            const trigger = dropdown.querySelector('.select-trigger');
            const options = dropdown.querySelectorAll('.option');
            const triggerText = trigger.querySelector('span');

            trigger.onclick = (e) => {
                e.stopPropagation();
                dropdown.classList.toggle('open');
            };

            options.forEach(opt => {
                opt.onclick = () => {
                    triggerText.innerText = opt.innerText;
                    dropdown.classList.remove('open');
                };
            });
        }
    }

    window.addEventListener('click', () => {
        document.querySelectorAll('.custom-select-wrapper').forEach(d => d.classList.remove('open'));
    });

    lucide.createIcons();
});

function unlockMultiplier() {
    const pin = prompt("Enter PIN to edit multiplier:");
    if (pin === "1234") { 
        const input = document.getElementById('multiplierInput');
        input.disabled = false;
        input.style.background = "#E5D2CA"; 
        input.focus();
        document.querySelector('.multiplier-group .lock-btn i').className = "fa-solid fa-lock-open";
    } else { alert("Incorrect PIN!"); }
}

function unlockMultiplierEdit() {
    const pin = prompt("Enter PIN to edit multiplier:");
    if (pin === "1234") {
        const input = document.getElementById('multiplierInputEdit');
        input.disabled = false;
        input.style.background = "#E5D2CA"; 
        input.focus();
        document.querySelector('#modalEditMeter .lock-btn i').className = "fa-solid fa-lock-open";
    } else { alert("Incorrect PIN!"); }
}