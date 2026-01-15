// Expand/collapse sections and policy items
document.addEventListener('DOMContentLoaded', function() {
    // Expand/collapse sections (first level accordion)
    const sectionHeaders = document.querySelectorAll('.section-header');
    
    sectionHeaders.forEach(header => {
        header.addEventListener('click', function(e) {
            // Don't trigger if clicking on the toggle icon directly (it's handled by the header click)
            const policyItems = this.nextElementSibling;
            if (policyItems && policyItems.classList.contains('policy-items')) {
                const isExpanded = this.classList.contains('expanded');
                
                if (isExpanded) {
                    this.classList.remove('expanded');
                    policyItems.classList.remove('expanded');
                } else {
                    this.classList.add('expanded');
                    policyItems.classList.add('expanded');
                }
            }
        });
    });
    
    // Expand/collapse policy details (second level accordion)
    const expandButtons = document.querySelectorAll('.expand-btn');
    
    expandButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent section header click from firing
            const policyItem = this.closest('.policy-item');
            const isExpanded = this.classList.contains('expanded');
            
            if (isExpanded) {
                this.classList.remove('expanded');
                // Remove expanded content if it exists
                const expandedContent = policyItem.querySelector('.policy-details');
                if (expandedContent) {
                    expandedContent.remove();
                }
            } else {
                this.classList.add('expanded');
                // Add expanded content placeholder
                // You can customize this to show actual policy details
                const details = document.createElement('div');
                details.className = 'policy-details';
                details.textContent = 'Policy details coming soon...';
                policyItem.appendChild(details);
            }
        });
    });
});

