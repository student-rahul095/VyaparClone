$(document).ready(function () {
    // Toggle sidebar
    $('.toggle-btn').click(function () {
        $('.sidebar').toggleClass('collapsed');
        $('.main-content').toggleClass('expanded');
        $(this).find('i').toggleClass('fa-chevron-right fa-chevron-left');
    });

    // Submenu toggle
    $('.has-submenu > a').click(function (e) {
        e.preventDefault();
        $(this).find('.fa-chevron-down').toggleClass('rotate');
        $(this).parent().toggleClass('active');
        $(this).next('.submenu').slideToggle();
    });

    // Party item selection
    $('.party-item').click(function () {
        $('.party-item').removeClass('selected');
        $(this).addClass('selected');
    });

    // Transaction row context menu
    $('.transaction-row .col-actions').click(function (e) {
        e.stopPropagation();
        $('.context-menu').css({
            top: $(this).offset().top,
            left: $(this).offset().left - 120
        }).toggle();
    });

    // Close context menu when clicking elsewhere
    $(document).click(function () {
        $('.context-menu').hide();
    });

    // Add Party button dropdown
    $('.btn-add-party').click(function () {
        alert('Add Party clicked');
    });

    // Set Credit Limit link
    $('.set-limit').click(function (e) {
        e.preventDefault();
        alert('Set Credit Limit clicked');
    });

    // Window controls
    $('.minimize').click(function () {
        alert('Minimize window clicked');
    });

    $('.maximize').click(function () {
        $('body').toggleClass('fullscreen');
    });

    $('.close').click(function () {
        alert('Close window clicked');
    });

    // Close TeamViewer popup
    $('.close-teamviewer').click(function () {
        $('.teamviewer-popup').hide();
    });

    // Add Sale button
    $('.btn-add-sale').click(function () {
        alert('Add Sale clicked');
    });

    // Add Purchase button
    $('.btn-add-purchase').click(function () {
        alert('Add Purchase clicked');
    });

    // Search functionality
    $('.search-input input').on('keyup', function () {
        const searchTerm = $(this).val().toLowerCase();

        if (searchTerm.length > 0) {
            $('.party-item').each(function () {
                const partyName = $(this).find('.party-name').text().toLowerCase();
                if (partyName.includes(searchTerm)) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            });
        } else {
            $('.party-item').show();
        }
    });

    // Transaction search functionality
    $('.search-transactions input').on('keyup', function () {
        const searchTerm = $(this).val().toLowerCase();

        if (searchTerm.length > 0) {
            $('.transaction-row').each(function () {
                const type = $(this).find('.col-type').text().toLowerCase();
                const date = $(this).find('.col-date').text().toLowerCase();
                const amount = $(this).find('.col-total').text().toLowerCase();

                if (type.includes(searchTerm) || date.includes(searchTerm) || amount.includes(searchTerm)) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            });
        } else {
            $('.transaction-row').show();
        }
    });

    // Sort functionality
    $('.table-header .col-type, .table-header .col-date, .table-header .col-total, .table-header .col-status').click(function () {
        alert('Sort by ' + $(this).text().trim() + ' clicked');
    });

    // Filter functionality
    $('.table-header .fa-filter').click(function (e) {
        e.stopPropagation();
        alert('Filter clicked');
    });

    // Create placeholder images for demo
    function createPlaceholderImages() {
        // Create logo if not present
        if (!$('.logo-small img').attr('src') || $('.logo-small img').attr('src') === 'logo-small.png') {
            const logoCanvas = document.createElement('canvas');
            logoCanvas.width = 30;
            logoCanvas.height = 30;
            const logoCtx = logoCanvas.getContext('2d');

            // Draw circle
            logoCtx.beginPath();
            logoCtx.arc(15, 15, 14, 0, Math.PI * 2);
            logoCtx.fillStyle = '#4CAF50';
            logoCtx.fill();

            // Draw text
            logoCtx.font = 'bold 16px Arial';
            logoCtx.fillStyle = 'white';
            logoCtx.textAlign = 'center';
            logoCtx.textBaseline = 'middle';
            logoCtx.fillText('P', 15, 15);

            $('.logo-small img').attr('src', logoCanvas.toDataURL());
        }

        // Create TeamViewer logo if not present
        if (!$('.teamviewer-logo').attr('src') || $('.teamviewer-logo').attr('src') === 'teamviewer-logo.png') {
            const tvCanvas = document.createElement('canvas');
            tvCanvas.width = 100;
            tvCanvas.height = 20;
            const tvCtx = tvCanvas.getContext('2d');

            tvCtx.font = 'bold 14px Arial';
            tvCtx.fillStyle = 'white';
            tvCtx.textBaseline = 'middle';
            tvCtx.fillText('TeamViewer', 0, 10);

            $('.teamviewer-logo').attr('src', tvCanvas.toDataURL());
        }

        // Create user avatar if not present
        if (!$('.user-avatar').attr('src') || $('.user-avatar').attr('src') === 'user-avatar.png') {
            const avatarCanvas = document.createElement('canvas');
            avatarCanvas.width = 20;
            avatarCanvas.height = 20;
            const avatarCtx = avatarCanvas.getContext('2d');

            // Draw circle
            avatarCtx.beginPath();
            avatarCtx.arc(10, 10, 10, 0, Math.PI * 2);
            avatarCtx.fillStyle = '#ddd';
            avatarCtx.fill();

            // Draw user icon
            avatarCtx.beginPath();
            avatarCtx.arc(10, 8, 4, 0, Math.PI * 2);
            avatarCtx.fillStyle = '#999';
            avatarCtx.fill();

            avatarCtx.beginPath();
            avatarCtx.arc(10, 18, 6, Math.PI, Math.PI * 2);
            avatarCtx.fillStyle = '#999';
            avatarCtx.fill();

            $('.user-avatar').attr('src', avatarCanvas.toDataURL());
        }
    }

    createPlaceholderImages();
});