$(function () {
    const $id = $('#warehouseId');
    const $load = $('#loadBtn');
    const $cityFilter = $('#filterCity');
    const $productFilter = $('#filterProduct');
    const $apply = $('#applyFilters');
    const $clear = $('#clearFilters');
    const $info = $('#warehouseInfo');
    const $tbody = $('#productsTable tbody');

    let currentData = null;

    function renderWarehouse(data) {
        currentData = data;
        $info.html(
            `<strong>${escapeHtml(data.warehouseName || '')}</strong> — ` +
            `ID: ${escapeHtml(data.warehouseID || '')} — ` +
            `City: ${escapeHtml(data.warehouseCity || '')} — ` +
            `Timestamp: ${escapeHtml(data.timestamp || '')}`
        );
        renderProducts(data.productData || []);
    }

    function renderProducts(products) {
        const cityQ = ($cityFilter.val() || '').trim().toLowerCase();
        const prodQ = ($productFilter.val() || '').trim().toLowerCase();

        const filtered = products.filter(p => {
            const matchCity = cityQ === '' || (currentData.warehouseCity || '').toLowerCase().includes(cityQ);
            const matchProd = prodQ === '' || (p.productName || '').toLowerCase().includes(prodQ);
            return matchCity && matchProd;
        });

        $tbody.empty();
        if (filtered.length === 0) {
            $tbody.append('<tr><td colspan="5">Keine Produkte gefunden.</td></tr>');
            return;
        }

        filtered.forEach(p => {
            const row = `<tr>
        <td>${escapeHtml(p.productID)}</td>
        <td>${escapeHtml(p.productName)}</td>
        <td>${escapeHtml(p.productCategory)}</td>
        <td>${escapeHtml(String(p.productQuantity))}</td>
        <td>${escapeHtml(p.productUnit)}</td>
      </tr>`;
            $tbody.append(row);
        });
    }

    function loadWarehouse(id) {
        $.ajax({
            url: `/warehouse/${encodeURIComponent(id)}/json`,
            method: 'GET',
            dataType: 'json',
            success: function (data) {
                renderWarehouse(data);
            },
            error: function (xhr) {
                $info.html(`<span style="color:red">Fehler beim Laden: ${xhr.status} ${xhr.statusText}</span>`);
                $tbody.empty();
            }
        });
    }

    $load.on('click', () => loadWarehouse($id.val().trim() || '001'));
    $apply.on('click', () => { if (currentData) renderProducts(currentData.productData || []); });
    $clear.on('click', () => {
        $cityFilter.val('');
        $productFilter.val('');
        if (currentData) renderProducts(currentData.productData || []);
    });

    // auto-load default
    loadWarehouse($id.val().trim() || '001');

    // simple HTML escape
    function escapeHtml(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
});
