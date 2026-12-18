/*
 * Nova Dezimal – Administration
 * Zeigt in der Bestellung unter dem Positionsnamen die bestellte Menge (z. B. „= 6,00 m“),
 * denn die Shopware-Menge einer Dezimal-Position ist immer 1. Der Wert kommt aus dem
 * Positions-Payload `novaDezimal` und gilt damit auch für schon vorhandene Bestellungen.
 */
const fmt = (n, d = 2) => Number(n || 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });

Shopware.Component.override('sw-order-line-items-grid', {
    template: `{% block sw_order_line_items_grid_column_payload_options %}{% parent %}<div v-if="novaDezimalText(item)" class="nova-dezimal-admin-amount" style="font-size:12px;font-weight:600;color:#1a7a3c;margin-top:2px">{{ novaDezimalText(item) }}</div>{% endblock %}`,
    methods: {
        novaDezimalText(item) {
            const d = item && item.payload && item.payload.novaDezimal;
            if (!d || typeof d !== 'object') {
                return '';
            }
            const unit = d.einheit || '';
            const price = d.preisJeEinheit ? ` (${fmt(d.preisJeEinheit)} €/${unit})` : '';
            if (d.modus === 'stueck' && d.stueck) {
                return `= ${d.stueck} × ${fmt(d.stueckmass)} ${unit} = ${fmt(d.gesamtmenge)} ${unit}${price}`;
            }
            return `= ${fmt(d.gesamtmenge ?? d.wert)} ${unit}${price}`;
        },
    },
});
