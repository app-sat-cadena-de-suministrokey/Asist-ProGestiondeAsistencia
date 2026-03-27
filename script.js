// Funcionalidad básica para la navegación
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Simulación de datos dinámicos
    setInterval(() => {
        const ticketsElement = document.querySelector('.stat-card:first-child .stat-info h3');
        const clientsElement = document.querySelector('.stat-card:nth-child(2) .stat-info h3');
        
        if (ticketsElement && clientsElement) {
            let tickets = parseInt(ticketsElement.textContent);
            let clients = parseInt(clientsElement.textContent);
            
            ticketsElement.textContent = tickets + Math.floor(Math.random() * 3);
            clientsElement.textContent = clients + Math.floor(Math.random() * 2);
        }
    }, 5000);
});
