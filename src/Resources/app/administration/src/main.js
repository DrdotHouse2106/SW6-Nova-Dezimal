/*
 * Nova Dezimal – Administration
 * Zeigt in der Bestellung unter dem Positionsnamen die bestellte Menge (z. B. „= 6,00 m“),
 * denn die Shopware-Menge einer Dezimal-Position ist immer 1. Der Wert kommt aus dem
 * Positions-Payload `novaDezimal` und gilt damit auch für schon vorhandene Bestellungen.
 */
const fmt = (n, d = 2) => Number(n || 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });

Shopware.Component.override('sw-order-line-items-grid', {
    // Eigene Spalte im Flex-Container der Position → Name und Menge in einen Block untereinander packen
    template: `{% block sw_order_line_items_grid_column_payload_options %}<div style="display:flex;flex-direction:column;min-width:0">{% parent %}<div v-if="novaDezimalText(item)" class="nova-dezimal-admin-amount" style="font-size:12px;font-weight:600;color:#1a7a3c;margin-top:2px;white-space:nowrap">{{ novaDezimalText(item) }}</div></div>{% endblock %}`,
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
